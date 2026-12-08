import { Link } from 'react-router-dom';
import { benefits, steps } from '../content';
import CustomerFaq from '../CustomerFaq';

function HomePage({ motors }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Rental motor pilihan di Jogja</span>
          <h1>Mulai petualanganmu dari sini.</h1>
          <p>
            Pilih motor yang pas untuk menjelajahi Yogyakarta. Booking mudah, harga jelas, dan pilihan antar
            jemput untuk perjalanan yang lebih praktis.
          </p>

          <div className="hero-actions">
            <Link to="/catalog" className="primary-btn">Temukan motor</Link>
            <Link to="/booking" className="secondary-btn">Cara booking</Link>
          </div>

          <div className="hero-highlights">
            <span><i aria-hidden="true">✓</i> Motor terawat</span>
            <span><i aria-hidden="true">✓</i> Harga transparan</span>
            <span><i aria-hidden="true">✓</i> Booking praktis</span>
          </div>
        </div>

        <div className="hero-media">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKvwAxEHuzk5KxkF0V1R1pfKdcpAn9YK8jTtIRm2J-kQ&s=10"
            alt="Motor SAFA Rental"
          />
          <div className="hero-image-label">
            <span>Perjalananmu, pilihanmu</span>
            <strong>Jelajahi Jogja bersama SAFA</strong>
          </div>
        </div>
      </section>

      <section className="quick-search" aria-label="Pencarian motor">
        <div className="quick-search-item">
          <span>LOKASI</span>
          <strong>Yogyakarta</strong>
        </div>
        <div className="quick-search-item">
          <span>PILIHAN MOTOR</span>
          <strong>{motors.length} pilihan motor</strong>
        </div>
        <Link to="/catalog" className="quick-search-button">
          Cari motor <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="feature-section">
        <div className="section-heading center">
          <span className="eyebrow orange">Kenapa kami?</span>
          <h2>Pelayanan yang bikin nyaman</h2>
        </div>

        <div className="feature-grid">
          {benefits.map((benefit, index) => (
            <article key={benefit.title} className="feature-card">
              <div className="feature-number">0{index + 1}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section">
        <div className="section-heading center">
          <span className="eyebrow orange">Alur Reservasi</span>
          <h2>Proses booking yang mudah</h2>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <div key={step} className="process-step">
              <span>{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <CustomerFaq />
    </>
  );
}

export default HomePage;
