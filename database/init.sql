-- Crée la base de données si elle n'existe pas
CREATE DATABASE IF NOT EXISTS contactsdb;

-- Utilise la base de données
USE contactsdb;

-- Crée la table contacts si elle n'existe pas
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL
);

-- Change le mode d'authentification de l'utilisateur root pour compatibilité
ALTER USER 'root'@'%' IDENTIFIED WITH mysql_native_password BY 'rootpass';

-- Recharge les privilèges
FLUSH PRIVILEGES;
