const db = require('../database');
const jwt = require('jsonwebtoken');

const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username dan password wajib diisi.' });
  }

  const sql = 'SELECT * FROM users WHERE username = ? AND password = ?';
  db.query(sql, [username, password], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });

    if (results.length === 0) {
      return res.status(401).json({ message: 'Username atau password salah.' });
    }

    const user = results[0];
    const token = jwt.sign(
      { id: user.id, username: user.username },
      'rahasia_jwt',
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login berhasil!',
      token,
      user: { id: user.id, username: user.username }
    });
  });
};

module.exports = { login };