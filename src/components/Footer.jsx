function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content scroll-animate">
          <div className="footer-col">
            <h4>AJPRO AFRIQUE FIRE</h4>
            <p>Notre mission est de concevoir et maintenir des environnements sûrs grâce à des systèmes de sécurité et fluides de pointe. L'excellence à chaque étape de votre projet.</p>
          </div>

          <div className="footer-col">
            <h4>Siège Social</h4>
            <p>📍 Av Moulay Youssef, Imm Alfath</p>
            <p>Bloc A, Etage 5, N° 17, Tanger, Maroc</p>
            <br/>
            <p>🕒 Lundi - Vendredi : 8h00 - 19h00</p>
          </div>

          <div className="footer-col">
            <h4>Contactez-nous</h4>
            <p>
              <a href="tel:+212676249428" className="footer-link">
                📞 +212-676-249428
              </a>
            </p>
            <p>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=ajproafriquefire@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
                title="Ouvrir dans Gmail"
              >
                ✉️ ajproafriquefire@gmail.com
              </a>
            </p>
            <br/>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href="https://wa.me/212676249428"
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{padding: '0.65rem 1.25rem', fontSize: '0.95rem'}}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.974.531 1.774.819 2.802.819l.004-.002c3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.588-5.764-5.778-5.764zm3.365 8.163c-.144.405-.837.774-1.17.824-.311.045-.698.077-2.227-.552-1.782-.734-2.92-2.548-3.008-2.668-.088-.12-1.408-1.874-1.408-3.57 0-1.696.883-2.532 1.196-2.881.314-.35.686-.437.915-.437.228 0 .458.002.658.012.211.01.493-.08.77.585.289.696.984 2.404 1.07 2.58.086.176.144.382.029.61-.115.228-.173.371-.344.571-.172.2-.361.447-.516.6-.171.171-.35.358-.15.702.2.344.89 1.464 1.91 2.373 1.312 1.169 2.417 1.53 2.76 1.702.344.172.544.143.744-.086.2-.23 1.002-1.17 1.269-1.57.267-.401.534-.334.896-.2.362.134 2.298 1.085 2.693 1.282.395.197.658.295.753.458.095.163.095.945-.049 1.35z"/>
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.176L2 22l4.982-1.309A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.614 0-3.118-.46-4.394-1.258l-.315-.195-2.955.775.789-2.88-.205-.327A7.954 7.954 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/>
                </svg>
                WhatsApp
              </a>
              <a
                href="https://www.linkedin.com/company/ajpro-afrique-fire-ma/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-linkedin"
                style={{padding: '0.65rem 1.25rem', fontSize: '0.95rem'}}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AJPRO Afrique Fire. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
