CREATE DATABASE IF NOT EXISTS educapy;
USE educapy;

CREATE TABLE IF NOT EXISTS `user` (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    role ENUM('admin', 'guru', 'murid') NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    alamat TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS guru (
    id_guru INT PRIMARY KEY,
    pendidikan TEXT,
    FOREIGN KEY (id_guru) REFERENCES `user`(id_user) ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS tingkat_pendidikan (
    id_pendidikan INT AUTO_INCREMENT PRIMARY KEY,
    jenjang VARCHAR(50) NOT NULL,
    tingkat INT NOT NULL,
    UNIQUE KEY uq_pendidikan (jenjang, tingkat)
);

CREATE TABLE IF NOT EXISTS murid (
    id_murid INT PRIMARY KEY,
    id_pendidikan INT,
    FOREIGN KEY (id_murid) REFERENCES `user`(id_user) ON DELETE CASCADE,
    FOREIGN KEY (id_pendidikan) REFERENCES tingkat_pendidikan(id_pendidikan)
);

CREATE TABLE IF NOT EXISTS mata_pelajaran (
    id_mapel INT AUTO_INCREMENT PRIMARY KEY,
    id_pendidikan INT,
    nama VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tingkat_pendidikan (
    id_pendidikan INT AUTO_INCREMENT PRIMARY KEY,
    jenjang VARCHAR(50) NOT NULL,
    tingkat INT NOT NULL,
    UNIQUE KEY uq_pendidikan (jenjang, tingkat)
);

SET @fk_exists = (
    SELECT COUNT(*)
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'mata_pelajaran'
      AND COLUMN_NAME = 'id_pendidikan'
      AND REFERENCED_TABLE_NAME = 'tingkat_pendidikan'
      AND REFERENCED_COLUMN_NAME = 'id_pendidikan'
);

SET @fk_sql = IF(
    @fk_exists = 0,
    'ALTER TABLE mata_pelajaran
       ADD CONSTRAINT fk_mata_pelajaran_tingkat_pendidikan
       FOREIGN KEY (id_pendidikan)
       REFERENCES tingkat_pendidikan(id_pendidikan)',
    'SELECT ''Relasi mata_pelajaran ke tingkat_pendidikan sudah ada'' AS info'
);
CREATE TABLE IF NOT EXISTS keahlian (
    id_guru INT,
    id_mapel INT,
    PRIMARY KEY (id_guru, id_mapel),
    FOREIGN KEY (id_guru) REFERENCES guru(id_guru) ON DELETE CASCADE,
    FOREIGN KEY (id_mapel) REFERENCES mata_pelajaran(id_mapel) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS jadwal_kesediaan (
    id_kesediaan INT AUTO_INCREMENT PRIMARY KEY,
    id_guru INT,
    id_mapel INT,
    tanggal_awal_bersedia DATE,
    tanggal_akhir_bersedia DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_guru) REFERENCES guru(id_guru),
    CONSTRAINT chk_tanggal_kesediaan CHECK (tanggal_akhir_bersedia >= tanggal_awal_bersedia)
);

CREATE TABLE IF NOT EXISTS jadwal (
    id_jadwal INT AUTO_INCREMENT PRIMARY KEY,
    id_kesediaan INT NOT NULL,
    hari_mengajar ENUM('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu') NOT NULL,
    jam_mulai TIME NOT NULL,
    jam_selesai TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_kesediaan) REFERENCES jadwal_kesediaan(id_kesediaan) ON DELETE CASCADE,
    CONSTRAINT chk_jam_mengajar CHECK (jam_selesai > jam_mulai)
);
