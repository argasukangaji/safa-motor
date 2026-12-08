import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../../shared/api';
import Swal from 'sweetalert2';

const initialMotorForm = {
  name: '',
  brand: '',
  type: 'Skuter',
  price_per_day: '',
  transmission: 'Automatic',
  fuel: 'Premium',
  seats: '2',
  image_url: '',
};

const emptyLoginForm = { username: '', password: '' };

function useAdminFeatures({ setBookings, setNotice, refreshMotors }) {
  const navigate = useNavigate();
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminToken, setAdminToken] = useState('');
  const [adminForm, setAdminForm] = useState(emptyLoginForm);
  const [adminError, setAdminError] = useState('');
  const [motorForm, setMotorForm] = useState(initialMotorForm);
  const [editingMotorId, setEditingMotorId] = useState(null);
  const [motorError, setMotorError] = useState('');

  const fetchAdminBookings = async () => {
    if (!adminToken) return;

    try {
      const response = await fetch(`${API_BASE}/api/admin/bookings`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!response.ok) throw new Error('Akses admin tidak valid');

      const data = await response.json();
      setBookings(Array.isArray(data) ? data : data.value || []);
    } catch (error) {
      console.error('Failed fetch admin bookings:', error);
      setAdminError(error.message || 'Gagal mengambil data admin.');
    }
  };

  useEffect(() => {
    if (adminLoggedIn && adminToken) {
      fetchAdminBookings();
      return;
    }

    setBookings([]);
  }, [adminLoggedIn, adminToken]);

  const resetMotorForm = () => {
    setMotorForm(initialMotorForm);
    setEditingMotorId(null);
    setMotorError('');
  };

  const handleMotorSubmit = async (event) => {
    event.preventDefault();
    setMotorError('');

    if (!adminToken) {
      setMotorError('Login admin diperlukan untuk mengelola motor.');
      return;
    }

    const payload = {
      ...motorForm,
      price_per_day: Number(motorForm.price_per_day),
      seats: Number(motorForm.seats),
    };

    try {
      const method = editingMotorId ? 'PUT' : 'POST';
      const url = editingMotorId
        ? `${API_BASE}/api/admin/motors/${editingMotorId}`
        : `${API_BASE}/api/admin/motors`;
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Gagal menyimpan motor');

      resetMotorForm();
      refreshMotors();
      setNotice(editingMotorId ? 'Motor berhasil diperbarui.' : 'Motor baru berhasil ditambahkan.');
    } catch (error) {
      setMotorError(error.message || 'Gagal menyimpan motor.');
    }
  };

  const handleEditMotor = (motor) => {
    setEditingMotorId(motor.id);
    setMotorForm({
      name: motor.name,
      brand: motor.brand,
      type: motor.type,
      price_per_day: String(motor.price_per_day),
      transmission: motor.transmission,
      fuel: motor.fuel,
      seats: String(motor.seats),
      image_url: motor.image_url || '',
    });
    setMotorError('');
  };

  const handleDeleteMotor = async (motorId) => {
    if (!window.confirm('Hapus motor ini dari katalog?')) return;

    try {
      const response = await fetch(`${API_BASE}/api/admin/motors/${motorId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Gagal menghapus motor');

      setNotice('Motor berhasil dihapus.');
      refreshMotors();
    } catch (error) {
      setNotice(error.message || 'Gagal menghapus motor.');
    }
  };

  const handleAdminLogin = async (event) => {
    event.preventDefault();
    setAdminError('');

    try {
      const response = await fetch(`${API_BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adminForm),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login admin gagal');

      setAdminToken(data.token);
      setAdminLoggedIn(true);
      setAdminForm(emptyLoginForm);
      navigate('/admin');
      setNotice('Login admin berhasil.');
    } catch (error) {
      setAdminError(error.message || 'Login admin gagal.');
    }
  };

  const handleStatusChange = async (bookingId, status) => {
    try {
      const response = await fetch(`${API_BASE}/api/admin/bookings/${bookingId}/verify`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Gagal update status');

      if (status === 'approved') {
        await Swal.fire({
          title: 'Good job!',
          text: 'You clicked the button!',
          icon: 'success',
        });
      }
      setNotice(`Booking ${bookingId} diubah menjadi ${data.booking.status}.`);
      fetchAdminBookings();
    } catch (error) {
      setNotice(error.message || 'Gagal update status booking.');
    }
  };

  const handleAdminLogout = () => {
    setAdminLoggedIn(false);
    setAdminToken('');
    setAdminForm(emptyLoginForm);
    setAdminError('');
    navigate('/');
    setNotice('');
  };

  return {
    adminLoggedIn,
    adminToken,
    adminForm,
    setAdminForm,
    adminError,
    motorForm,
    setMotorForm,
    editingMotorId,
    resetMotorForm,
    motorError,
    handleMotorSubmit,
    handleEditMotor,
    handleDeleteMotor,
    handleAdminLogin,
    handleStatusChange,
    handleAdminLogout,
    fetchAdminBookings,
  };
}

export default useAdminFeatures;
