const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const createAdminRouter = require('./routes/admin');
const createCustomerRouter = require('./routes/customer');

const app = express();
const PORT = process.env.PORT || 5001;
const uploadDir = path.join(__dirname, 'uploads', 'ktp');

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const safeName = `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`;
    cb(null, safeName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
      return;
    }

    cb(new Error('Format file KTP harus berupa gambar'));
  },
});

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'safa123';
const ADMIN_TOKEN_SECRET = process.env.ADMIN_TOKEN_SECRET || 'safa-rental-admin-secret';
const requireAdmin = require('./middleware/requireAdmin')(ADMIN_USERNAME, ADMIN_TOKEN_SECRET);

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'safa_rental',
  waitForConnections: true,
  connectionLimit: 10,
};

const pool = mysql.createPool(dbConfig);

function normalizeBooking(row) {
  return {
    id: row.id,
    customer_name: row.customer_name,
    phone: row.phone,
    ktp_path: row.ktp_path,
    motor_id: row.motor_id,
    motor_name: row.motor_name,
    rental_start: row.rental_start,
    rental_end: row.rental_end,
    pickup_location: row.pickup_location,
    dropoff_location: row.dropoff_location,
    total_price: Number(row.total_price),
    status: row.status,
    created_at: row.created_at,
  };
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', async (_, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok', app: 'SAFA Rental API', database: 'connected' });
  } catch (error) {
    console.error('MySQL health check failed:', error.message);
    return res.status(503).json({ status: 'error', app: 'SAFA Rental API', database: 'disconnected' });
  }
});

app.use('/api', createCustomerRouter({ pool, upload }));
app.use('/api/admin', createAdminRouter({
  pool,
  normalizeBooking,
  requireAdmin,
  adminUsername: ADMIN_USERNAME,
  adminPassword: ADMIN_PASSWORD,
  adminTokenSecret: ADMIN_TOKEN_SECRET,
}));

app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({ message: error.message });
  }

  if (error && error.message) {
    return res.status(400).json({ message: error.message });
  }

  return next();
});

async function startServer() {
  try {
    await pool.query('SELECT 1');
    app.listen(PORT, () => {
      console.log(`SAFA Rental API connected to MySQL and running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Gagal terhubung ke MySQL. Backend tidak dijalankan:', error.message);
    await pool.end();
    process.exitCode = 1;
  }
}

startServer();
