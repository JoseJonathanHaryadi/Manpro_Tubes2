const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../config/db");
const { verifyToken, isAdmin } = require("../middlewares/authMiddleware");
const router = express.Router();

router.use(verifyToken);
router.use(isAdmin);

// Registrasi akun guru oleh admin.
router.post("/guru", async (req, res) => {
  const { nama, email, password, alamat, pendidikan, keahlian } = req.body;

  if (!nama || !email || !password || !alamat || !pendidikan) {
    return res.status(400).json({ message: "Lengkapi data yang diperlukan!" });
  }

  const connection = await db.getConnection();

  try {
    const [existingUser] = await connection.query(
      "SELECT id_user FROM user WHERE email = ?",
      [email],
    );

    if (existingUser.length > 0) {
      return res
        .status(409)
        .json({ message: "Email sudah terdaftar di sistem!" });
    }

    await connection.beginTransaction();

    const [userResult] = await connection.query(
      "INSERT INTO user (nama, role, email, password, alamat) VALUES (?, ?, ?, ?, ?)",
      [nama, "guru", email, await bcrypt.hash(password, 10), alamat],
    );
    const newUserId = userResult.insertId;

    await connection.query(
      "INSERT INTO guru (id_guru, pendidikan) VALUES (?, ?)",
      [newUserId, pendidikan],
    );

    if (Array.isArray(keahlian) && keahlian.length > 0) {
      const keahlianData = keahlian.map((id_mapel) => [newUserId, id_mapel]);
      await connection.query(
        "INSERT INTO keahlian (id_guru, id_mapel) VALUES ?",
        [keahlianData],
      );
    }

    await connection.commit();

    const [userData] = await connection.query(
      `SELECT u.id_user, u.nama, u.email, u.alamat, g.pendidikan
       FROM user u
       JOIN guru g ON u.id_user = g.id_guru
       WHERE u.id_user = ?`,
      [newUserId],
    );

    return res.status(201).json({
      message: "Registrasi guru berhasil",
      data: userData[0],
    });
  } catch (err) {
    await connection.rollback();
    console.error("Transaction error: ", err);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
  } finally {
    connection.release();
  }
});

module.exports = router;
