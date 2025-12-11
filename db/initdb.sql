-- USE users;

-- CREATE TABLE IF NOT EXISTS users (
--   id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
--   name VARCHAR(255) NOT NULL UNIQUE,
--   password VARCHAR(255) NOT NULL,
--   role ENUM('admin', 'user') DEFAULT 'user'
-- );

CREATE DATABASE IF NOT EXISTS gestio_tasques_db;
USE gestio_tasques_db;

CREATE TABLE IF NOT EXISTS tasques (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titol VARCHAR(255) NOT NULL,
    descripcio TEXT,
    data_creacio DATE DEFAULT (CURRENT_DATE),
    data_limit DATE,
    estat ENUM('pendent', 'en curs', 'finalitzat') DEFAULT 'pendent'
);

INSERT INTO tasques (titol, descripcio, data_limit, estat) VALUES 
('Tasca 1', 'Exemple inicial', '2023-12-31', 'en curs');
