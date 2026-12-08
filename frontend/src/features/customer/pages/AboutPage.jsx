function AboutPage() {
  return (
    <section className="about-section page-section">
      <div className="section-heading center">
        <span className="eyebrow orange">Tentang kami</span>
        <h2>Terbaik di Yogyakarta</h2>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <p>
            <strong>CV. SAFA Rental</strong> adalah perusahaan profesional penyedia jasa sewa motor yang
            siap membantu kebutuhan mobilitas Anda di Jogja. Kami menawarkan unit terbaru, kondisi motor
            yang terawat, dan proses rental yang cepat dan aman.
          </p>
          <ul>
            <li>Motor terbaru dan bersih</li>
            <li>Proses booking cepat &amp; aman</li>
            <li>Helm, jas hujan, dan aksesoris tersedia</li>
          </ul>
        </div>

        <div className="stats-grid">
          <div className="stat-box">
            <strong>40+</strong>
            <span>My Team</span>
          </div>
          <div className="stat-box">
            <strong>100+</strong>
            <span>Customers</span>
          </div>
          <div className="stat-box">
            <strong>20+</strong>
            <span>Motor</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
