CREATE DATABASE IF NOT EXISTS safa_rental;
USE safa_rental;

CREATE TABLE IF NOT EXISTS motors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  brand VARCHAR(80) NOT NULL,
  price_per_day INT NOT NULL,
  transmission VARCHAR(30) NOT NULL,
  fuel VARCHAR(20) NOT NULL,
  seats INT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'available',
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  ktp_path VARCHAR(255),
  motor_id INT NOT NULL,
  motor_name VARCHAR(100) NOT NULL,
  rental_start DATE NOT NULL,
  rental_end DATE NOT NULL,
  pickup_location VARCHAR(255) NOT NULL,
  dropoff_location VARCHAR(255) NOT NULL,
  total_price INT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (motor_id) REFERENCES motors(id)
);

INSERT INTO motors (name, type, brand, price_per_day, transmission, fuel, seats, status, image_url)
VALUES
  ('NMAX', 'Skuter', 'Yamaha', 130000, 'Automatic', 'Premium', 2, 'available', 'https://images.unsplash.com/photo-1558980664-10e7170b5df9?auto=format&fit=crop&w=900&q=80'),
  ('Vario 125', 'Skuter', 'Honda', 120000, 'Automatic', 'Premium', 2, 'available', 'https://images.unsplash.com/photo-1571068316344-75bcf1a6d9b8?auto=format&fit=crop&w=900&q=80'),
  ('CBR 150R', 'Sport', 'Honda', 220000, 'Manual', 'Pertamax', 2, 'available', 'https://images.unsplash.com/photo-1568772585407-9361f9bf1ccd?auto=format&fit=crop&w=900&q=80'),
  ('KLX 150', 'Offroad', 'Kawasaki', 260000, 'Manual', 'Pertamax', 2, 'available', 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=900&q=80')
ON DUPLICATE KEY UPDATE name = VALUES(name);
