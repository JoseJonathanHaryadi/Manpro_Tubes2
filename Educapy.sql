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
