const express = require("express");
const db = require("../config/db");
const router = express.Router();

// Data ini digunakan sebagai pilihan tingkat pendidikan pada form registrasi.
router.get("/tingkat-pendidikan", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM tingkat_pendidikan");
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
  }
});

module.exports = router;
