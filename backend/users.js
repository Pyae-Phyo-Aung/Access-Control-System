const express = require('express');
const db = require('./db');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const SECRET_KEY = '123456789';

/**
 * CREATE - Add a new user
 */
//
router.post('/', async (req, res) => {
  const { name, email, password, groupIds = [] } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';

    db.run(query, [name, email, hashedPassword], function (err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Email already exists' });
        }
        console.error('Database Error:', err);
        return res.status(500).json({ error: err.message });
      }

      const userId = this.lastID;
      if (groupIds.length > 0) {
        const insertQuery = 'INSERT INTO user_groups (user_id, group_id) VALUES (?, ?)';
        const stmt = db.prepare(insertQuery);

        groupIds.forEach(groupId => {
          stmt.run([userId, groupId], (err) => {
            if (err) console.error("Error assigning group:", err.message);
          });
        });

        stmt.finalize();
      }

      const token = jwt.sign({ id: userId, email }, SECRET_KEY, { expiresIn: '1h' });

      res.status(201).json({
        token,
        user: { id: userId, name, email, groups: groupIds }
      });
    });

  } catch (err) {
    console.error('Hashing Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



/**
 * READ - Get all users
 */
router.get('/', (req, res) => {
  const query = `
    SELECT u.id, u.name, u.email,
           g.id AS group_id, g.name AS group_name
    FROM users u
    LEFT JOIN user_groups ug ON u.id = ug.user_id
    LEFT JOIN groups g ON ug.group_id = g.id
  `;

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const usersMap = {};
    rows.forEach(row => {
      if (!usersMap[row.id]) {
        usersMap[row.id] = {
          id: row.id,
          name: row.name,
          email: row.email,
          groups: []
        };
      }
      if (row.group_id && row.group_name) {
        usersMap[row.id].groups.push({ id: row.group_id, name: row.group_name });
      }
    });

    const users = Object.values(usersMap);
    res.json(users);
  });
});


//my code 
/**
 * READ - Get user by ID
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(row);
  });
});

/**
 * UPDATE - Update a user
 */
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  const query = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
  db.run(query, [name, email, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ id, name, email });
  });
});

/**
 * DELETE - Remove a user
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM users WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  });
});

module.exports = router; 