import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { benefits, steps } from '../content';
import CustomerFaq from '../CustomerFaq';
import { API_BASE } from '../../../shared/api';
import { formatCurrency } from '../../../shared/formatters';

function HomePage({ motors }) {
  const [activity, setActivity] = useState({ recentBookings: [], popularMotors: [] });
  const [activityIndex, setActivityIndex] = useState(0);
  const [activityPopupVisible, setActivityPopupVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchActivity = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/activity`);
        if (!response.ok) throw new Error('Gagal mengambil aktivitas booking.');
        const data = await response.json();
        if (!cancelled) {
          setActivity(data);
          setActivityPopupVisible(true);
        }
      } catch (error) {
        console.error('Failed to fetch booking activity:', error);
      }
    };

    fetchActivity();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!activity.recentBookings.length) return undefined;

    const rotation = window.setInterval(() => {
      setActivityIndex((previous) => (previous + 1) % activity.recentBookings.length);
      setActivityPopupVisible(true);
    }, 9000);

    return () => {
      window.clearInterval(rotation);
    };
  }, [activity.recentBookings.length]);

  useEffect(() => {
    const revealElements = document.querySelectorAll('.home-page [data-reveal]');
    if (!revealElements.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      }
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [motors.length, activity.popularMotors.length]);

  const popularMotorCards = activity.popularMotors
    .map((popular) => {
      const motor = motors.find((item) => Number(item.id) === Number(popular.motor_id));
      return motor ? { ...motor, rental_count: popular.rental_count } : null;
    })
    .filter(Boolean)
    .slice(0, 4);

  if (!popularMotorCards.length) {
    popularMotorCards.push(...motors.slice(0, 4).map((motor) => ({ ...motor, rental_count: 0 })));
  }

  const currentBooking = activity.recentBookings[activityIndex];

  return (
    <div className="home-page">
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

      <section className="popular-section">
        <div className="section-heading" data-reveal="up">
          <div>
            <span className="eyebrow orange">Paling sering disewa</span>
            <h2>Motor favorit pelanggan</h2>
          </div>
          <Link className="text-link" to="/catalog">Lihat semua motor <span aria-hidden="true">→</span></Link>
        </div>

        <div className="popular-grid">
          {popularMotorCards.map((motor, index) => (
            <article
              key={motor.id}
              className="popular-card"
              data-reveal="up"
              style={{ '--reveal-delay': `${index * 90}ms` }}
            >
              <div className="popular-rank">#{index + 1}</div>
              <img src={motor.image_url} alt={motor.name} />
              <div className="popular-card-copy">
                <span>{motor.brand} · {motor.type}</span>
                <h3>{motor.name}</h3>
                <div className="popular-card-footer">
                  <strong>{formatCurrency(motor.price_per_day)}<small>/hari</small></strong>
                  <span>{motor.rental_count ? `${motor.rental_count}x disewa` : 'Pilihan populer'}</span>
                </div>
                <Link to="/catalog" className="popular-book-link">Cek ketersediaan</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="quick-search" aria-label="Pencarian motor" data-reveal="zoom">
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
        <div className="section-heading center" data-reveal="up">
          <span className="eyebrow orange">Kenapa kami?</span>
          <h2>Pelayanan yang bikin nyaman</h2>
        </div>

        <div className="feature-grid">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className="feature-card"
              data-reveal={index % 2 === 0 ? 'left' : 'right'}
              style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}
            >
              <div className="feature-number">0{index + 1}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section">
        <div className="section-heading center" data-reveal="up">
          <span className="eyebrow orange">Alur Reservasi</span>
          <h2>Proses booking yang mudah</h2>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <div
              key={step}
              className="process-step"
              data-reveal="up"
              style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}
            >
              <span>{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <CustomerFaq />

      {currentBooking && activityPopupVisible && (
        <div
          key={currentBooking.id}
          className="booking-toast"
          role="status"
          aria-live="polite"
        >
          <button
            type="button"
            className="booking-toast-close"
            aria-label="Tutup notifikasi"
            onClick={() => setActivityPopupVisible(false)}
          >
            ×
          </button>
          <div className="booking-toast-icon" aria-hidden="true">✓</div>
          <div>
            <span>
              {currentBooking.status === 'approved' ? 'Booking terkonfirmasi' : 'Booking diproses'}
            </span>
            <strong>{currentBooking.customer_name}</strong>
            <p>telah memesan <b>{currentBooking.motor_name}</b></p>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
