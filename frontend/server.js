const express = require('express');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true })); // <-- ajouté
app.use(express.static('public'));

const DB_HOST = process.env.DB_HOST || 'db-local';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || 'rootpass';
const DB_NAME = process.env.DB_NAME || 'contactsdb';
const DB_PORT = process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306;

let pool;
async function initPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      port: DB_PORT,
      waitForConnections: true,
      connectionLimit: 10
    });
  }
  return pool;
}

app.get('/api/contacts', async (req, res) => {
  try {
    const p = await initPool();
    const [rows] = await p.query('SELECT id, name, email FROM contacts ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error('GET /api/contacts error:', err);
    res.status(500).json({ error: 'Erreur DB' });
  }
});

app.post('/api/contacts', async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Nom et email requis' });
  try {
    const p = await initPool();
    const [result] = await p.query('INSERT INTO contacts (name, email) VALUES (?, ?)', [name, email]);
    res.json({ id: result.insertId, name, email });
  } catch (err) {
    console.error('POST /api/contacts error:', err);
    res.status(500).json({ error: 'Erreur insertion' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Frontend running on port', PORT);
});
