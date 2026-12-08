const express = require('express');

function createAdminRouter({ pool, normalizeBooking, requireAdmin, adminUsername, adminPassword, adminTokenSecret }) {
  const router = express.Router();

  router.post('/login', (req, res) => {
    const { username, password } = req.body || {};

    if (!username || !password) {
      return res.status(400).json({ message: 'Username dan password wajib diisi.' });
    }

    if (username !== adminUsername || password !== adminPassword) {
      return res.status(401).json({ message: 'Username atau password admin salah.' });
    }

    const token = Buffer.from(`${adminUsername}:${adminTokenSecret}`).toString('base64');
    return res.json({ token, username: adminUsername, message: 'Login admin berhasil.' });
  });

  router.get('/bookings', requireAdmin, async (_, res) => {
    try {
      const [rows] = await pool.query('SELECT * FROM bookings ORDER BY created_at DESC');
      return res.json(rows.map(normalizeBooking));
    } catch (error) {
      console.error('MySQL admin booking query error:', error.message);
      return res.status(500).json({ message: 'Gagal mengambil data booking admin.' });
    }
  });

  router.get('/motors', requireAdmin, async (_, res) => {
    try {
      const [rows] = await pool.query('SELECT * FROM motors ORDER BY id ASC');
      return res.json(rows);
    } catch (error) {
      console.error('MySQL admin motor query error:', error.message);
      return res.status(500).json({ message: 'Gagal mengambil data motor admin.' });
    }
  });

  router.post('/motors', requireAdmin, async (req, res) => {
    const { name, brand, type, price_per_day, transmission, fuel, seats, image_url } = req.body || {};

    if (!name || !brand || !type || !price_per_day || !transmission || !fuel || !seats) {
      return res.status(400).json({ message: 'Semua field motor wajib diisi.' });
    }

    const newMotor = {
      name,
      brand,
      type,
      price_per_day: Number(price_per_day),
      transmission,
      fuel,
      seats: Number(seats),
      status: 'available',
      image_url: image_url || 'https://images.unsplash.com/photo-1558980664-10e7170b5df9?auto=format&fit=crop&w=900&q=80',
    };

    try {
      const [result] = await pool.query(
        `INSERT INTO motors (name, type, brand, price_per_day, transmission, fuel, seats, status, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, 'available', ?)`,
        [newMotor.name, newMotor.type, newMotor.brand, newMotor.price_per_day, newMotor.transmission, newMotor.fuel, newMotor.seats, newMotor.image_url]
      );
      return res.status(201).json({ message: 'Motor berhasil ditambahkan', motor: { ...newMotor, id: result.insertId } });
    } catch (error) {
      console.error('MySQL add motor error:', error.message);
      return res.status(500).json({ message: 'Gagal menambahkan motor.' });
    }
  });

  router.put('/motors/:id', requireAdmin, async (req, res) => {
    const { id } = req.params;
    const { name, brand, type, price_per_day, transmission, fuel, seats, image_url } = req.body || {};

    try {
      await pool.query(
        'UPDATE motors SET name = ?, brand = ?, type = ?, price_per_day = ?, transmission = ?, fuel = ?, seats = ?, image_url = ? WHERE id = ?',
        [name, brand, type, Number(price_per_day), transmission, fuel, Number(seats), image_url || null, Number(id)]
      );
      const [rows] = await pool.query('SELECT * FROM motors WHERE id = ?', [Number(id)]);
      if (!rows.length) {
        return res.status(404).json({ message: 'Motor tidak ditemukan.' });
      }
      return res.json({ message: 'Motor berhasil diperbarui', motor: rows[0] });
    } catch (error) {
      console.error('MySQL update motor error:', error.message);
      return res.status(500).json({ message: 'Gagal memperbarui motor.' });
    }
  });

  router.delete('/motors/:id', requireAdmin, async (req, res) => {
    const { id } = req.params;
    try {
      const [result] = await pool.query('DELETE FROM motors WHERE id = ?', [Number(id)]);
      if (!result.affectedRows) {
        return res.status(404).json({ message: 'Motor tidak ditemukan.' });
      }
      return res.json({ message: 'Motor berhasil dihapus' });
    } catch (error) {
      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return res.status(409).json({ message: 'Motor tidak bisa dihapus karena sudah memiliki booking.' });
      }
      console.error('MySQL delete motor error:', error.message);
      return res.status(500).json({ message: 'Gagal menghapus motor.' });
    }
  });

  router.put('/bookings/:id/verify', requireAdmin, async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const nextStatus = status === 'rejected' ? 'rejected' : 'approved';

    try {
      const [rowsBeforeUpdate] = await pool.query('SELECT id FROM bookings WHERE id = ? LIMIT 1', [Number(id)]);
      if (!rowsBeforeUpdate.length) {
        return res.status(404).json({ message: 'Booking tidak ditemukan.' });
      }

      await pool.query('UPDATE bookings SET status = ? WHERE id = ?', [nextStatus, Number(id)]);
      const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [Number(id)]);
      return res.json({ message: 'Status booking diperbarui', booking: normalizeBooking(rows[0]) });
    } catch (error) {
      console.error('MySQL verification error:', error.message);
      return res.status(500).json({ message: 'Gagal mengubah status booking.' });
    }
  });


  return router;
}

module.exports = createAdminRouter;
