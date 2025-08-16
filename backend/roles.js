const express = require('express');
const db = require('./db');
const router = express.Router();
/**
 * CREATE - Add a new role
 */
router.post('/', (req, res) => {
  const { name, permissions } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  db.run('INSERT INTO roles (name) VALUES (?)', [name], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    const roleId = this.lastID;

    if (permissions && permissions.length > 0) {
      const stmt = db.prepare(`
        INSERT INTO role_permissions (role_id, module_id, can_create, can_read, can_update, can_delete)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      permissions.forEach(p => {
        stmt.run(roleId, p.module_id, p.can_create ? 1 : 0, p.can_read ? 1 : 0, p.can_update ? 1 : 0, p.can_delete ? 1 : 0);
      });

      stmt.finalize();
    }

    res.status(201).json({ id: roleId, name, permissions: permissions || [] });
  });
});


/**
 * READ - Get all roles
 */
router.get('/', (req, res) => {
  db.all('SELECT * FROM roles', [], (err, roles) => {
    if (err) return res.status(500).json({ error: err.message });
    const promises = roles.map(role => {
      return new Promise((resolve, reject) => {
        db.all(
          `SELECT rp.*, m.name AS module_name
           FROM role_permissions rp
           JOIN modules m ON rp.module_id = m.id
           WHERE rp.role_id = ?`,
          [role.id],
          (err, permissions) => {
            if (err) return reject(err);
            resolve({ ...role, permissions });
          }
        );
      });
    });

    Promise.all(promises)
      .then(results => res.json(results))
      .catch(err => res.status(500).json({ error: err.message }));
  });
});

/**
 * READ - Get role by ID
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM roles WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'role not found' });
    }
    res.json(row);
  });
});

/**
 * UPDATE - Update a role
 */
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const query = 'UPDATE roles SET name = ? WHERE id = ?';
  db.run(query, [name, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'role not found' });
    }
    res.json({ id, name });
  });
});

/**
 * DELETE - Remove a role
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM roles WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'role not found' });
    }
    res.json({ message: 'role deleted successfully' });
  });
});

module.exports = router; 
