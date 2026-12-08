import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../../shared/formatters';

function CatalogPage({ motors, selectedMotorId, setSelectedMotorId }) {
  const [activeBrand, setActiveBrand] = useState('Semua');
  const navigate = useNavigate();
  const brands = ['Semua', ...new Set(motors.map((motor) => motor.brand).filter(Boolean))];
  const visibleMotors = activeBrand === 'Semua'
    ? motors
    : motors.filter((motor) => motor.brand === activeBrand);

  const startBooking = (motorId) => {
    setSelectedMotorId(String(motorId));
    navigate('/booking');
  };

  return (
    <>
      <section className="brand-section" aria-label="Jelajahi berdasarkan merek">
        <p>Pilihan motor dari berbagai merek</p>
        <div className="brand-filter-list">
          {brands.map((brand) => (
            <button
              type="button"
              key={brand}
              className={`brand-filter ${activeBrand === brand ? 'active' : ''}`}
              onClick={() => setActiveBrand(brand)}
            >
              {brand}
            </button>
          ))}
        </div>
      </section>

      <section className="catalog-section page-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow orange">Temukan motor pilihan</span>
            <h2>Siap menemani perjalananmu</h2>
          </div>
          <p>{activeBrand === 'Semua' ? 'Pilih motor sesuai kebutuhan perjalananmu.' : `Menampilkan merek ${activeBrand}.`}</p>
        </div>

        <div className="motor-grid">
          {visibleMotors.map((motor) => (
            <article
              key={motor.id}
              className={`motor-card ${Number(selectedMotorId) === Number(motor.id) ? 'selected' : ''}`}
            >
              <img src={motor.image_url} alt={motor.name} />
              <div className="motor-body">
                <div className="motor-head">
                  <div>
                    <h3>{motor.name}</h3>
                    <span>{motor.brand}</span>
                  </div>
                  <span className="badge">{motor.type}</span>
                </div>
                <ul>
                  <li>{motor.transmission}</li>
                  <li>{motor.fuel}</li>
                  <li>{motor.seats} kursi</li>
                </ul>
                <div className="price-row">
                  <strong>{formatCurrency(motor.price_per_day)}</strong>
                  <span>/ hari</span>
                </div>
                <button type="button" onClick={() => startBooking(motor.id)}>Book</button>
              </div>
            </article>
          ))}
          {!visibleMotors.length && (
            <p className="empty-catalog">Belum ada motor dari merek ini.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default CatalogPage;
