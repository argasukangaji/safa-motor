const express = require('express');

function createCustomerRouter({ pool, upload }) {
  const router = express.Router();

  router.get('/motors', async (_, res) => {
    try {
      const [rows] = await pool.query('SELECT * FROM motors ORDER BY id ASC');
      return res.json(rows);
    } catch (error) {
      console.error('MySQL query error:', error.message);
      return res.status(500).json({ message: 'Gagal mengambil katalog motor dari database.' });
    }
  });

  router.get('/bookings/:id/status', async (req, res) => {
    const bookingId = Number(req.params.id);
    const phone = String(req.query.phone || '').trim();

    if (!Number.isInteger(bookingId) || bookingId < 1 || !phone) {
      return res.status(400).json({ message: 'ID booking dan nomor HP wajib diisi.' });
    }

    try {
      const [rows] = await pool.query(
        'SELECT status FROM bookings WHERE id = ? AND phone = ? LIMIT 1',
        [bookingId, phone]
      );
      if (!rows.length) {
        return res.status(404).json({ message: 'Booking tidak ditemukan.' });
      }
      return res.json({ status: rows[0].status });
    } catch (error) {
      console.error('MySQL booking status query error:', error.message);
      return res.status(500).json({ message: 'Gagal memeriksa status booking.' });
    }
  });

  router.post('/bookings', upload.single('ktp'), async (req, res) => {
    try {
      const {
        customer_name,
        phone,
        motor_id,
        motor_name,
        rental_start,
        rental_end,
        pickup_location,
        dropoff_location,
        total_price,
      } = req.body;

      const ktpPath = req.file ? `/uploads/ktp/${req.file.filename}` : null;

      if (!customer_name || !phone || !motor_id || !rental_start || !rental_end || !pickup_location || !dropoff_location || !ktpPath) {
        return res.status(400).json({ message: 'Semua data wajib diisi, termasuk foto KTP' });
      }

      const booking = {
        customer_name,
        phone,
        ktp_path: ktpPath,
        motor_id: Number(motor_id),
        motor_name,
        rental_start,
        rental_end,
        pickup_location,
        dropoff_location,
        total_price: Number(total_price),
        status: 'pending',
        created_at: new Date().toISOString(),
      };

      const [result] = await pool.query(
        `INSERT INTO bookings (customer_name, phone, ktp_path, motor_id, motor_name, rental_start, rental_end, pickup_location, dropoff_location, total_price, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
        [
          booking.customer_name,
          booking.phone,
          booking.ktp_path,
          booking.motor_id,
          booking.motor_name,
          booking.rental_start,
          booking.rental_end,
          booking.pickup_location,
          booking.dropoff_location,
          booking.total_price,
        ]
      );

      booking.id = result.insertId;
      return res.status(201).json({ message: 'Booking berhasil dikirim untuk verifikasi', booking });
    } catch (error) {
      console.error('Post booking error:', error);
      return res.status(500).json({ message: error.message || 'Gagal membuat booking' });
    }
  });


  return router;
}

module.exports = createCustomerRouter;
