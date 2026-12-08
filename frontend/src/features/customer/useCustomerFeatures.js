import { useEffect, useMemo, useState } from 'react';
import { API_BASE } from '../../shared/api';
import { dateDifference } from '../../shared/formatters';
import Swal from 'sweetalert2';

const initialBookingForm = {
  customer_name: '',
  phone: '',
  motor_id: '1',
  motor_name: 'NMAX',
  rental_start: '',
  rental_end: '',
  pickup_location: 'Yogyakarta',
  dropoff_location: 'Yogyakarta',
};

function useCustomerFeatures({
  motors,
  setNotice,
  adminLoggedIn,
  fetchAdminBookings,
  selectedMotorId,
  setSelectedMotorId,
  form,
  setForm,
}) {
  const [ktpFile, setKtpFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [trackedBooking, setTrackedBooking] = useState(null);

  const selectedMotor = useMemo(
    () => motors.find((motor) => Number(motor.id) === Number(form.motor_id)) || motors[0],
    [motors, form.motor_id]
  );
  const daysCount = dateDifference(form.rental_start, form.rental_end);
  const estimatedTotal = selectedMotor ? selectedMotor.price_per_day * Math.max(daysCount, 1) : 0;

  useEffect(() => {
    setForm((previous) => ({
      ...previous,
      motor_id: String(selectedMotorId),
      motor_name: selectedMotor ? selectedMotor.name : previous.motor_name,
    }));
  }, [selectedMotorId, selectedMotor]);

  useEffect(() => {
    if (!trackedBooking) return undefined;

    let timeoutId;
    let cancelled = false;
    const checkBookingStatus = async () => {
      try {
        const query = new URLSearchParams({ phone: trackedBooking.phone });
        const response = await fetch(
          `${API_BASE}/api/bookings/${trackedBooking.id}/status?${query.toString()}`
        );
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Gagal memeriksa status pesanan.');

        if (cancelled) return;
        if (data.status === 'approved') {
          setTrackedBooking(null);
          await Swal.fire({
            title: 'Pesanan siap, Terima Kasih',
            icon: 'success',
            draggable: true,
          });
          return;
        }
        if (data.status === 'rejected') {
          setTrackedBooking(null);
          await Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'maaf, motor sedang tidak bisa dibooking',
            footer: '<a href="#">Apakah ada motor lain yang ingin kamu sewa?</a>',
          });
          return;
        }
      } catch (error) {
        console.error('Failed to check customer booking status:', error);
      }

      if (!cancelled) {
        timeoutId = window.setTimeout(checkBookingStatus, 5000);
      }
    };

    timeoutId = window.setTimeout(checkBookingStatus, 5000);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [trackedBooking]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setNotice('');

    if (!ktpFile) {
      setNotice('Foto KTP wajib diunggah sebelum booking dikirim.');
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('customer_name', form.customer_name);
    formData.append('phone', form.phone);
    formData.append('motor_id', form.motor_id);
    formData.append('motor_name', form.motor_name);
    formData.append('rental_start', form.rental_start);
    formData.append('rental_end', form.rental_end);
    formData.append('pickup_location', form.pickup_location);
    formData.append('dropoff_location', form.dropoff_location);
    formData.append('total_price', String(estimatedTotal));
    formData.append('ktp', ktpFile);

    try {
      const response = await fetch(`${API_BASE}/api/bookings`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Booking gagal dibuat');

      setTrackedBooking({ id: data.booking.id, phone: form.phone });
      await Swal.fire({
        title: 'Pesanan sedang diproses',
        icon: 'success',
        draggable: true,
      });
      setForm({
        ...initialBookingForm,
        motor_id: String(motors[0]?.id || 1),
        motor_name: motors[0]?.name || 'NMAX',
      });
      setSelectedMotorId(String(motors[0]?.id || 1));
      setKtpFile(null);
      if (adminLoggedIn) fetchAdminBookings();
    } catch (error) {
      setNotice(error.message || 'Terjadi kesalahan saat booking.');
    } finally {
      setLoading(false);
    }
  };

  return {
    selectedMotorId,
    setSelectedMotorId,
    form,
    setForm,
    ktpFile,
    setKtpFile,
    loading,
    selectedMotor,
    daysCount,
    estimatedTotal,
    handleSubmit,
  };
}

export default useCustomerFeatures;
