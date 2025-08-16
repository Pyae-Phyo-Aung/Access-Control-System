const express = require('express');
const db = require('./db');
const router = express.Router();

/**
 * CREATE - Add a new group
 */
router.post('/', (req, res) => {
  const { name, roles } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  db.run('INSERT INTO groups (name) VALUES (?)', [name], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    const groupId = this.lastID;

    if (Array.isArray(roles) && roles.length > 0) {
      const placeholders = roles.map(() => '(?, ?)').join(', ');
      const values = roles.flatMap(roleId => [groupId, roleId]);
      db.run(`INSERT INTO group_roles (group_id, role_id) VALUES ${placeholders}`, values, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: groupId, name, roles });
      });
    } else {
      res.status(201).json({ id: groupId, name, roles: [] });
    }
  });
});

/**
 * READ - Get all groups
 */
router.get('/', (req, res) => {
  const query = `
    SELECT g.id, g.name, GROUP_CONCAT(r.name) AS roles
    FROM groups g
    LEFT JOIN group_roles gr ON g.id = gr.group_id
    LEFT JOIN roles r ON gr.role_id = r.id
    GROUP BY g.id
  `;

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const result = rows.map(row => ({
      id: row.id,
      name: row.name,
      roles: row.roles ? row.roles.split(",") : []
    }));

    res.json(result);
  });
});


/**
 * READ - Get group by ID
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM groups WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Group not found' });
    }
    res.json(row);
  });
});

/**
 * UPDATE - Update a group
 */
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, roles } = req.body;

  db.run('UPDATE groups SET name = ? WHERE id = ?', [name, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'group not found' });

    if (Array.isArray(roles)) {
      db.run('DELETE FROM group_roles WHERE group_id = ?', [id], function (err) {
        if (err) return res.status(500).json({ error: err.message });

        if (roles.length === 0) {
          return res.json({ id, name, roles: [] });
        }

        const placeholders = roles.map(() => '(?, ?)').join(', ');
        const values = roles.flatMap(roleId => [id, roleId]);
        db.run(`INSERT INTO group_roles (group_id, role_id) VALUES ${placeholders}`, values, (err) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ id, name, roles });
        });
      });
    } else {
      res.json({ id, name });
    }
  });
});

/**
 * DELETE - Remove a group
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM groups WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'group not found' });
    }
    res.json({ message: 'group deleted successfully' });
  });
});

module.exports = router; 
