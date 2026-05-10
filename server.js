const express = require('express');
const multer = require('multer');
const { createClient } = require('@libsql/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'persona-secret-key-change-in-production';

const db = createClient({
  url: process.env.TURSO_DATABASE_URL || 'file:persona.db',
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function initDB() {
  await db.batch([
    `CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS responses (
      id TEXT PRIMARY KEY,
      respondent_name TEXT,
      respondent_email TEXT,
      started_at TEXT DEFAULT (datetime('now')),
      completed_at TEXT,
      progress INTEGER DEFAULT 0,
      status TEXT DEFAULT 'em_andamento'
    )`,
    `CREATE TABLE IF NOT EXISTS answers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      response_id TEXT NOT NULL,
      question_id TEXT NOT NULL,
      section TEXT NOT NULL,
      answer_text TEXT,
      image_data TEXT,
      answered_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (response_id) REFERENCES responses(id)
    )`
  ]);

  const { rows } = await db.execute('SELECT COUNT(*) as count FROM admins');
  if (rows[0].count === 0) {
    const hash = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10);
    await db.execute({
      sql: 'INSERT INTO admins (username, password) VALUES (?, ?)',
      args: [process.env.ADMIN_USER || 'admin', hash]
    });
  }
}

initDB().catch(console.error);

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Acesso negado' });
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.adminId = user.id;
    next();
  });
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'questionnaire.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'admin.html'));
});

app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const { rows } = await db.execute({ sql: 'SELECT * FROM admins WHERE username = ?', args: [username] });
    const admin = rows[0];
    if (!admin || !bcrypt.compareSync(password, admin.password)) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }
    const token = jwt.sign({ id: admin.id, username: admin.username }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ success: true, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/check', (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.json({ isAdmin: false });
  jwt.verify(token, JWT_SECRET, (err) => {
    res.json({ isAdmin: !err });
  });
});

app.post('/api/admin/change-password', authenticateToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const { rows } = await db.execute({ sql: 'SELECT * FROM admins WHERE id = ?', args: [req.adminId] });
    const admin = rows[0];
    if (!bcrypt.compareSync(currentPassword, admin.password)) {
      return res.status(400).json({ error: 'Senha atual incorreta' });
    }
    const hash = bcrypt.hashSync(newPassword, 10);
    await db.execute({ sql: 'UPDATE admins SET password = ? WHERE id = ?', args: [hash, admin.id] });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/responses', async (req, res) => {
  try {
    const { name, email } = req.body;
    const id = uuidv4();
    await db.execute({
      sql: 'INSERT INTO responses (id, respondent_name, respondent_email) VALUES (?, ?, ?)',
      args: [id, name, email]
    });
    res.json({ id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/responses/:id/answer', upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { question_id, section, answer_text } = req.body;
    let imageData = null;
    if (req.file) {
      const base64 = req.file.buffer.toString('base64');
      imageData = `data:${req.file.mimetype};base64,${base64}`;
    }

    const { rows } = await db.execute({
      sql: 'SELECT id FROM answers WHERE response_id = ? AND question_id = ?',
      args: [id, question_id]
    });

    if (rows.length > 0) {
      await db.execute({
        sql: `UPDATE answers SET answer_text = ?, image_data = COALESCE(?, image_data), answered_at = datetime('now') WHERE response_id = ? AND question_id = ?`,
        args: [answer_text, imageData, id, question_id]
      });
    } else {
      await db.execute({
        sql: 'INSERT INTO answers (response_id, question_id, section, answer_text, image_data) VALUES (?, ?, ?, ?, ?)',
        args: [id, question_id, section, answer_text, imageData]
      });
    }

    const countResult = await db.execute({
      sql: 'SELECT COUNT(*) as count FROM answers WHERE response_id = ?',
      args: [id]
    });
    const progress = Math.round((countResult.rows[0].count / 48) * 100);
    await db.execute({ sql: 'UPDATE responses SET progress = ? WHERE id = ?', args: [progress, id] });

    res.json({ success: true, progress });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/responses/:id/complete', async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute({
      sql: `UPDATE responses SET status = 'completo', completed_at = datetime('now'), progress = 100 WHERE id = ?`,
      args: [id]
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/responses', authenticateToken, async (req, res) => {
  try {
    const { rows } = await db.execute('SELECT * FROM responses ORDER BY started_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/responses/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const respResult = await db.execute({ sql: 'SELECT * FROM responses WHERE id = ?', args: [id] });
    const ansResult = await db.execute({ sql: 'SELECT * FROM answers WHERE response_id = ? ORDER BY question_id', args: [id] });
    res.json({ response: respResult.rows[0], answers: ansResult.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/responses/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute({ sql: 'DELETE FROM answers WHERE response_id = ?', args: [id] });
    await db.execute({ sql: 'DELETE FROM responses WHERE id = ?', args: [id] });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/stats', authenticateToken, async (req, res) => {
  try {
    const total = await db.execute('SELECT COUNT(*) as count FROM responses');
    const completed = await db.execute(`SELECT COUNT(*) as count FROM responses WHERE status = 'completo'`);
    const inProgress = await db.execute(`SELECT COUNT(*) as count FROM responses WHERE status = 'em_andamento'`);
    res.json({
      total: total.rows[0].count,
      completed: completed.rows[0].count,
      inProgress: inProgress.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: err.message });
});

if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Servidor: http://localhost:${PORT}`);
    console.log(`Admin: http://localhost:${PORT}/admin`);
  });
}

module.exports = app;
