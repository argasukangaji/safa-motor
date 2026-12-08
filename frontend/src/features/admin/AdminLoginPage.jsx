function AdminLoginPage({ onSubmit, adminForm, setAdminForm, adminError }) {
  return (
    <section className="admin-login-page">
      <div className="admin-login-card">
        <span className="eyebrow orange">Area khusus admin</span>
        <h1>Login Admin</h1>
        <p>Masuk untuk mengelola motor dan memverifikasi pesanan pelanggan.</p>

        <form className="admin-login-form" onSubmit={onSubmit} autoComplete="off">
          <label>
            Username
            <input
              type="text"
              value={adminForm.username}
              autoComplete="username"
              onChange={(event) => setAdminForm({ ...adminForm, username: event.target.value })}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={adminForm.password}
              autoComplete="current-password"
              onChange={(event) => setAdminForm({ ...adminForm, password: event.target.value })}
              required
            />
          </label>

          {adminError && <div className="admin-error">{adminError}</div>}

          <button type="submit" className="primary-btn submit-btn">Masuk Dashboard</button>
        </form>
      </div>
    </section>
  );
}

export default AdminLoginPage;
