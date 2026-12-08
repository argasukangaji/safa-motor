import { Link, NavLink } from 'react-router-dom';

function SiteHeader({ adminLoggedIn, onLogout }) {
  return (
    <header className="topbar">
      <Link to="/" className="brand-wrap" aria-label="SAFA Rental, beranda">
        <div className="brand-logo">
          <img src="/safa-rental-logo.png" alt="" />
        </div>
        <div>
          <p className="brand-name">SAFA Rental</p>
          <small>Rental motor cepat &amp; aman</small>
        </div>
      </Link>

      <nav aria-label="Navigasi utama">
        <NavLink to="/catalog">Katalog</NavLink>
        <NavLink to="/about">Tentang</NavLink>
        <NavLink to="/booking">Booking</NavLink>
        <Link className="nav-admin-button" to={adminLoggedIn ? '/admin' : '/admin/login'}>
          {adminLoggedIn ? 'Admin Panel' : 'Admin'}
        </Link>
      </nav>

      {adminLoggedIn ? (
        <button type="button" className="phone-pill warn" onClick={onLogout}>
          Logout Admin
        </button>
      ) : (
        <a className="phone-pill" href="tel:+628559000794">Contact</a>
      )}
    </header>
  );
}

export default SiteHeader;
