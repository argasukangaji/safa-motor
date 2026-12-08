import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import { API_BASE } from './shared/api';
import SiteFooter from './shared/SiteFooter';
import SiteHeader from './shared/SiteHeader';
import AboutPage from './features/customer/pages/AboutPage';
import BookingPage from './features/customer/pages/BookingPage';
import CatalogPage from './features/customer/pages/CatalogPage';
import HomePage from './features/customer/pages/HomePage';
import AdminDashboard from './features/admin/AdminDashboard';
import AdminLoginPage from './features/admin/AdminLoginPage';
import useAdminFeatures from './features/admin/useAdminFeatures';
import useCustomerFeatures from './features/customer/useCustomerFeatures';

function App() {
  const [motors, setMotors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [notice, setNotice] = useState('');
  const [selectedMotorId, setSelectedMotorId] = useState('1');
  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    motor_id: '1',
    motor_name: 'NMAX',
    rental_start: '',
    rental_end: '',
    pickup_location: 'Yogyakarta',
    dropoff_location: 'Yogyakarta',
  });

  const summary = useMemo(() => {
    const approved = bookings.filter((booking) => booking.status === 'approved').length;
    const pending = bookings.filter((booking) => booking.status === 'pending').length;
    const totalRevenue = bookings
      .filter((booking) => booking.status === 'approved')
      .reduce((sum, booking) => sum + Number(booking.total_price || 0), 0);

    return { approved, pending, totalRevenue };
  }, [bookings]);

  const fetchMotors = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/motors`);
      if (!response.ok) throw new Error('Gagal mengambil katalog motor.');

      const data = await response.json();
      setMotors(data);
      if (data.length) {
        const firstMotor = data[0];
        setSelectedMotorId(String(firstMotor.id));
        setForm((previous) => ({
          ...previous,
          motor_id: String(firstMotor.id),
          motor_name: firstMotor.name,
        }));
      }
    } catch (error) {
      console.error('Failed fetch motors:', error);
    }
  };

  const admin = useAdminFeatures({
    setBookings,
    setNotice,
    refreshMotors: fetchMotors,
  });
  const customer = useCustomerFeatures({
    motors,
    setNotice,
    adminLoggedIn: admin.adminLoggedIn,
    fetchAdminBookings: admin.fetchAdminBookings,
    selectedMotorId,
    setSelectedMotorId,
    form,
    setForm,
  });

  useEffect(() => {
    fetchMotors();
  }, []);

  return (
    <div className="app-shell">
      <ScrollToTop />
      <SiteHeader
        adminLoggedIn={admin.adminLoggedIn}
        onLogout={admin.handleAdminLogout}
      />

      <main>
        <Routes>
          <Route path="/" element={<HomePage motors={motors} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/catalog"
            element={
              <CatalogPage
                motors={motors}
                selectedMotorId={selectedMotorId}
                setSelectedMotorId={setSelectedMotorId}
              />
            }
          />
          <Route
            path="/booking"
            element={
              <BookingPage
                customer={customer}
                form={form}
                setForm={setForm}
                setKtpFile={customer.setKtpFile}
                loading={customer.loading}
                notice={notice}
              />
            }
          />
          <Route
            path="/admin/login"
            element={
              admin.adminLoggedIn
                ? <Navigate to="/admin" replace />
                : (
                  <AdminLoginPage
                    onSubmit={admin.handleAdminLogin}
                    adminForm={admin.adminForm}
                    setAdminForm={admin.setAdminForm}
                    adminError={admin.adminError}
                  />
                )
            }
          />
          <Route
            path="/admin"
            element={
              admin.adminLoggedIn
                ? (
                  <AdminDashboard
                    summary={summary}
                    bookings={bookings}
                    handleStatusChange={admin.handleStatusChange}
                    motorForm={admin.motorForm}
                    setMotorForm={admin.setMotorForm}
                    motorError={admin.motorError}
                    handleMotorSubmit={admin.handleMotorSubmit}
                    editingMotorId={admin.editingMotorId}
                    resetMotorForm={admin.resetMotorForm}
                    motors={motors}
                    handleEditMotor={admin.handleEditMotor}
                    handleDeleteMotor={admin.handleDeleteMotor}
                  />
                )
                : <Navigate to="/admin/login" replace />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <SiteFooter />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="admin-gate">
      <div className="admin-gate-box">
        <span className="eyebrow orange">404</span>
        <h2>Halaman tidak ditemukan</h2>
        <p>Alamat yang kamu buka tidak tersedia.</p>
        <Link className="primary-btn" to="/">Kembali ke Beranda</Link>
      </div>
    </section>
  );
}

export default App;
