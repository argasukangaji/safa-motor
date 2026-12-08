import { formatCurrency } from '../../../shared/formatters';

function BookingPage({ customer, form, setForm, setKtpFile, loading, notice }) {
  const { selectedMotor, daysCount, estimatedTotal, handleSubmit } = customer;

  return (
    <section className="booking-section page-section">
      <div className="booking-copy">
        <span className="eyebrow orange">Reservasi</span>
        <h2>Form Booking Motor</h2>
        <p>
          Pilih motor favorit Anda, tentukan tanggal sewa, dan kirim data serta foto KTP untuk verifikasi.
        </p>

        <div className="summary-box">
          <p>Motor terpilih</p>
          <strong>{selectedMotor ? selectedMotor.name : '-'}</strong>
          <p>{daysCount > 0 ? `${daysCount} hari` : 'Pilih tanggal sewa'}</p>
          <h3>{formatCurrency(estimatedTotal)}</h3>
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="field-grid">
          <label>
            Nama lengkap
            <input
              type="text"
              value={form.customer_name}
              onChange={(event) => setForm({ ...form, customer_name: event.target.value })}
              placeholder="Masukkan nama Anda"
              required
            />
          </label>

          <label>
            Nomor HP
            <input
              type="tel"
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              placeholder="08xxxxxxxxxx"
              required
            />
          </label>

          <label>
            Tanggal sewa
            <input
              type="date"
              value={form.rental_start}
              onChange={(event) => setForm({ ...form, rental_start: event.target.value })}
              required
            />
          </label>

          <label>
            Tanggal kembali
            <input
              type="date"
              value={form.rental_end}
              onChange={(event) => setForm({ ...form, rental_end: event.target.value })}
              required
            />
          </label>

          <label>
            Antar / Jemput di
            <input
              type="text"
              value={form.pickup_location}
              onChange={(event) => setForm({ ...form, pickup_location: event.target.value })}
              placeholder="Contoh: Yogyakarta"
              required
            />
          </label>

          <label>
            Kembali di
            <input
              type="text"
              value={form.dropoff_location}
              onChange={(event) => setForm({ ...form, dropoff_location: event.target.value })}
              placeholder="Contoh: Yogyakarta"
              required
            />
          </label>

          <label className="field-full">
            Upload KTP (wajib)
            <input
              type="file"
              accept="image/*"
              onChange={(event) => setKtpFile(event.target.files?.[0] || null)}
              required
            />
          </label>
        </div>

        {notice && <div className="notice-box">{notice}</div>}

        <button type="submit" className="primary-btn submit-btn" disabled={loading}>
          {loading ? 'Mengirim...' : 'Kirim Pesanan'}
        </button>
      </form>
    </section>
  );
}

export default BookingPage;
