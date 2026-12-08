function SiteFooter() {
  return (
<footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="brand-wrap footer-brand">
              <div className="brand-logo">
                <img src="/safa-rental-logo.png" alt="Logo SAFA Rental" />
              </div>
              <div>
                <p className="brand-name">SAFA Rental</p>
              </div>
            </div>
            <p className="footer-copy">Rental motor Jogja dengan pelayanan cepat, unit terawat, dan transparansi biaya.</p>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>CSO - 0855 9000 794</li>
              <li>CSO - 0855 9000 791</li>
              <li>Sup - 0881 0112 43060</li>
            </ul>
          </div>

          <div>
            <h4>Alamat</h4>
            <p>Jl. Gambir Anom No.11D, Pandeyan, Umbulharjo, Kota Yogyakarta 55161</p>
          </div>
        </div>
      </footer>
  );
}

export default SiteFooter;
