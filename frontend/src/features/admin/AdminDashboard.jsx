import { formatCurrency } from '../../shared/formatters';

function AdminDashboard(props) {
  const { summary, bookings, handleStatusChange, motorForm, setMotorForm, motorError, handleMotorSubmit, editingMotorId, resetMotorForm, motors, handleEditMotor, handleDeleteMotor } = props;

  return (
            <>
              <section id="admin" className="admin-section">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow orange">Dashboard Admin</span>
                    <h2>Verifikasi satu pintu</h2>
                  </div>
                  <p>Semua pesanan masuk terpantau real-time</p>
                </div>

                <div className="admin-summary">
                  <div className="mini-card">
                    <span>Pending</span>
                    <strong>{summary.pending}</strong>
                  </div>
                  <div className="mini-card">
                    <span>Approved</span>
                    <strong>{summary.approved}</strong>
                  </div>
                  <div className="mini-card">
                    <span>Total Tagihan</span>
                    <strong>{formatCurrency(summary.totalRevenue)}</strong>
                  </div>
                </div>

                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Motor</th>
                        <th>Rentang</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Verifikasi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.length ? (
                        bookings.map((booking) => (
                          <tr key={booking.id}>
                            <td>
                              <div className="customer-cell">
                                <strong>{booking.customer_name}</strong>
                                <span>{booking.phone}</span>
                              </div>
                            </td>
                            <td>{booking.motor_name}</td>
                            <td>
                              {booking.rental_start} <br />
                              sampai {booking.rental_end}
                            </td>
                            <td>{formatCurrency(booking.total_price)}</td>
                            <td>
                              <span className={`status-pill ${booking.status}`}>{booking.status}</span>
                            </td>
                            <td>
                              <div className="action-group">
                                <button type="button" className="approve-btn" onClick={() => handleStatusChange(booking.id, 'approved')}>
                                  Approve
                                </button>
                                <button type="button" className="reject-btn" onClick={() => handleStatusChange(booking.id, 'rejected')}>
                                  Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="empty-state">
                            Belum ada pesanan masuk.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="admin-section inventory-section">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow orange">Manajemen Armada</span>
                    <h2>Kelola motor</h2>
                  </div>
                  <button type="button" className="primary-btn" onClick={resetMotorForm}>Tambah Motor</button>
                </div>

                <div className="admin-grid">
                  <form className="booking-form admin-form" onSubmit={handleMotorSubmit}>
                    <div className="field-grid">
                      <label>
                        Nama motor
                        <input
                          type="text"
                          value={motorForm.name}
                          onChange={(event) => setMotorForm({ ...motorForm, name: event.target.value })}
                          required
                        />
                      </label>

                      <label>
                        Brand
                        <input
                          type="text"
                          value={motorForm.brand}
                          onChange={(event) => setMotorForm({ ...motorForm, brand: event.target.value })}
                          required
                        />
                      </label>

                      <label>
                        Tipe
                        <input
                          type="text"
                          value={motorForm.type}
                          onChange={(event) => setMotorForm({ ...motorForm, type: event.target.value })}
                          required
                        />
                      </label>

                      <label>
                        Harga / hari
                        <input
                          type="number"
                          min="0"
                          value={motorForm.price_per_day}
                          onChange={(event) => setMotorForm({ ...motorForm, price_per_day: event.target.value })}
                          required
                        />
                      </label>

                      <label>
                        Transmisi
                        <input
                          type="text"
                          value={motorForm.transmission}
                          onChange={(event) => setMotorForm({ ...motorForm, transmission: event.target.value })}
                          required
                        />
                      </label>

                      <label>
                        Bahan bakar
                        <input
                          type="text"
                          value={motorForm.fuel}
                          onChange={(event) => setMotorForm({ ...motorForm, fuel: event.target.value })}
                          required
                        />
                      </label>

                      <label>
                        Kursi
                        <input
                          type="number"
                          min="1"
                          value={motorForm.seats}
                          onChange={(event) => setMotorForm({ ...motorForm, seats: event.target.value })}
                          required
                        />
                      </label>

                      <label className="field-full">
                        URL gambar
                        <input
                          type="url"
                          value={motorForm.image_url}
                          onChange={(event) => setMotorForm({ ...motorForm, image_url: event.target.value })}
                          placeholder="https://..."
                        />
                      </label>
                    </div>

                    {motorError && <div className="admin-error">{motorError}</div>}

                    <button type="submit" className="primary-btn submit-btn">
                      {editingMotorId ? 'Simpan Perubahan' : 'Tambah Motor'}
                    </button>
                  </form>

                  <div className="inventory-list">
                    {motors.map((motor) => (
                      <div key={motor.id} className="inventory-item">
                        <img src={motor.image_url || 'https://images.unsplash.com/photo-1558980664-10e7170b5df9?auto=format&fit=crop&w=900&q=80'} alt={motor.name} />
                        <div className="inventory-copy">
                          <div className="inventory-head">
                            <strong>{motor.name}</strong>
                            <span>{motor.brand}</span>
                          </div>
                          <p>{motor.type} • {motor.transmission} • {motor.fuel}</p>
                          <div className="inventory-meta">
                            <span>{formatCurrency(motor.price_per_day)}</span>
                            <span>{motor.seats} kursi</span>
                          </div>
                          <div className="action-group">
                            <button type="button" className="approve-btn" onClick={() => handleEditMotor(motor)}>Edit</button>
                            <button type="button" className="reject-btn" onClick={() => handleDeleteMotor(motor.id)}>Delete</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </>
  );
}

export default AdminDashboard;
