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

// Pertahankan proteksi role untuk route guru yang akan ditambahkan pada sprint berikutnya.
router.use(verifyToken);
router.use(isGuru);

module.exports = router;
