const express = require("express");
const { verifyToken } = require("../middlewares/authMiddleware");
const router = express.Router();

const isGuru = (req, res, next) => {
  if (req.user && req.user.role === "guru") {
    return next();
  }

  return res.status(403).json({
    status: "error",
    message: "Akses ditolak: Fitur ini hanya bisa digunakan oleh guru.",
  });
};

router.use(verifyToken);
router.use(isGuru);
// ----- Jdawal kesediaan Guru -----
router.post("/kesediaan", async (req, res) => {
  // extract payload dari frontend
  const { tanggal_awal, tanggal_akhir, jadwal_harian } = req.body;
  // ambil id guru dari database
  const id_guru = req.user.id_user;

  if (
    !tanggal_awal ||
    !tanggal_akhir ||
    !jadwal_harian ||
    !Array.isArray(jadwal_harian)
  ) {
    return res.status(400).json({ message: "Lengkapi data yang diperlukan!" });
  }
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // Ambil keahlian guru (id_mapel)
    const [keahlianRows] = await connection.query(
      "SELECT id_mapel FROM keahlian WHERE id_guru = ?",
      [id_guru],
    );

    if (keahlianRows.length === 0) {
      await connection.rollback();
      return res.status(400).json({
        message:
          "Anda belum mendaftarkan keahlian mengajar! Silahkan hubungi admin.",
      });
    }

    const mapelIds = keahlianRows.map((row) => row.id_mapel);

    // Loop untuk setiap keahlian yang dimiliki guru
    for (const id_mapel of mapelIds) {
      // insert ke table jadwal_kesediaan
      const insertKesediaan = `
            INSERT INTO jadwal_kesediaan (id_guru, id_mapel, tanggal_awal_bersedia, tanggal_akhir_bersedia) 
            VALUES (?, ?, ?, ?)
        `;
      // eksekusi query insert kesediaan mengajar dengan parameter
      const [kesediaanResult] = await connection.query(insertKesediaan, [
        id_guru,
        id_mapel,
        tanggal_awal,
        tanggal_akhir,
      ]);
      const id_kesediaan = kesediaanResult.insertId;

      // buat array jadwalData untuk handle masalah ketika dalam 1 hari terdapat 2 kesediaan yang dipisahkan waktu istirahat misalnya
      const jadwalData = [];
      for (const hariItem of jadwal_harian) {
        const { hari, slots } = hariItem;

        if (slots && Array.isArray(slots)) {
          for (const slot of slots) {
            // push tiap data ke array
            jadwalData.push([
              id_kesediaan,
              hari,
              slot.jam_mulai,
              slot.jam_selesai,
            ]);
          }
        }
      }

      // query insert ke table jadwal untuk jadwal kesediaan guru
      if (jadwalData.length > 0) {
        const insertJadwal = `INSERT INTO jadwal (id_kesediaan, hari_mengajar, jam_mulai, jam_selesai) VALUES ?`;
        await connection.query(insertJadwal, [jadwalData]);
      }
    }

    await connection.commit();

    res.status(201).json({
      status: "success",
      message: "Jadwal berhasil disimpan untuk semua keahlian Anda",
    });
  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ message: "Terjadi kesalahan pada server" });
  } finally {
    connection.release();
  }
});

// ----- Get Kalender -----

router.get("/kalender", async (req, res) => {
  const { start_date, end_date } = req.query;
  const id_guru = req.user.id_user;

  if (!start_date || !end_date) {
    return res.status(400).json({
      status: "error",
      message: "Parameter start_date dan end_date (YYYY-MM-DD) wajib diisi!",
    });
  }

  try {
    // query untuk mengambil data sesi yang aktif dan yang ada di dalam rentang
    const getKalender = `
            SELECT 
                pi.id_penditem,
                j.hari_mengajar,
                pi.jam_mulai_les,
                pi.jam_selesai_les,
                mp.nama AS nama_mapel,
                u.nama AS nama_murid,
                pi.status
            FROM pendaftaran_item pi
            JOIN jadwal j ON pi.id_jadwal = j.id_jadwal
            JOIN jadwal_kesediaan jk ON j.id_kesediaan = jk.id_kesediaan
            JOIN mata_pelajaran mp ON pi.id_mapel = mp.id_mapel
            JOIN pendaftaran p ON pi.id_daftar = p.id_daftar
            JOIN user u ON p.id_murid = u.id_user
            WHERE jk.id_guru = ?
              AND pi.tanggal_mulai <= ? 
              AND pi.tanggal_selesai >= ?
            ORDER BY FIELD(j.hari_mengajar, 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'), 
                     pi.jam_mulai_les ASC
    `;

    const [jadwalAktif] = await db.query(getKalender, [
      id_guru,
      end_date, // urutan dituker agar start <= end dan end >= start
      start_date,
    ]);

    // kelompokkan berdasarkan hari
    const formattedData = jadwalAktif.reduce((acc, curr) => {
      const hari = curr.hari_mengajar;
      if (!acc[hari]) {
        acc[hari] = [];
      }
      acc[hari].push({
        id_penditem: curr.id_penditem,
        mapel: curr.nama_mapel,
        murid: curr.nama_murid,
        jam_mulai: curr.jam_mulai_les.substring(0, 5), // HH:MM
        jam_selesai: curr.jam_selesai_les.substring(0, 5), // HH:MM
        status: curr.status,
      });
      return acc;
    }, {});

    res.status(200).json({
      status: "success",
      message: "Data kalender berhasil diambil",
      data: formattedData,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Terjadi kesalahan pada server" });
  }
});
module.exports = router;
