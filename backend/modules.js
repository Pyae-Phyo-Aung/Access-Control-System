const express = require('express');
const db = require('./db');
const router = express.Router();

/**
 * CREATE - Add a new module
 */
router.post('/', (req, res) => {
  const { name, roles } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Module name is required' });
  }

  const insertModule = 'INSERT INTO modules (name) VALUES (?)';
  db.run(insertModule, [name], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    const moduleId = this.lastID;

    if (roles && roles.length > 0) {
      const placeholders = roles.map(() => '(?, ?)').join(', ');
      const values = roles.flatMap(roleId => [roleId, moduleId]);

      const insertRoles = `INSERT INTO role_permissions (role_id, module_id) VALUES ${placeholders}`;
      db.run(insertRoles, values, (err2) => {
        if (err2) console.error('Error inserting roles:', err2.message);
        const roleQuery = `SELECT id, name FROM roles WHERE id IN (${roles.join(',')})`;
        db.all(roleQuery, [], (err3, roleRows) => {
          if (err3) return res.status(500).json({ error: err3.message });

          res.status(201).json({
            id: moduleId,
            name,
            roles: roleRows
          });
        });
      });
    } else {
      res.status(201).json({ id: moduleId, name, roles: [] });
    }
  });
});

/**
 * READ - Get all modules
 */
router.get('/', (req, res) => {
  const query = `
    SELECT 
      m.id AS module_id, 
      m.name AS module_name, 
      r.id AS role_id, 
      r.name AS role_name
    FROM modules m
    LEFT JOIN role_permissions rp ON rp.module_id = m.id
    LEFT JOIN roles r ON r.id = rp.role_id
  `;

  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const modulesMap = {};
    rows.forEach(row => {
      if (!modulesMap[row.module_id]) {
        modulesMap[row.module_id] = {
          id: row.module_id,
          name: row.module_name,
          roles: []
        };
      }
      if (row.role_id) {
        modulesMap[row.module_id].roles.push({
          id: row.role_id,
          name: row.role_name
        });
      }
    });

    res.json(Object.values(modulesMap));
  });
});

/**
 * READ - Get module by ID
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM modules WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'module not found' });
    }
    res.json(row);
  });
});

/**
 * UPDATE - Update a module
 */
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const query = 'UPDATE modules SET name = ? WHERE id = ?';
  db.run(query, [name, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'module not found' });
    }
    res.json({ id, name });
  });
});

/**
 * DELETE - Remove a module
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM modules WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'module not found' });
    }
    res.json({ message: 'module deleted successfully' });
  });
});

module.exports = router; 
