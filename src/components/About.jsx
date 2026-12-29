function About() {
  return (
    <section id="apropos" className="section-padding bg-alt">
      <div className="container">
        <div className="about-grid">
          <div className="about-content scroll-animate">
            <span className="hero-tag" style={{ color: '#0F172A' }}>QUI SOMMES NOUS</span>
            <div className="section-title">
              <h2>Quatre expertises,<br />une seule équipe.</h2>
            </div>
            <p>
              Chez AJPRO Afrique Fire, nous adoptons une approche multidisciplinaire pour couvrir tous les besoins de votre bâtiment, de la conception architecturale à la maintenance continue.
            </p>
            <p>
              Nous nous engageons à fournir des installations qui respectent strictement les normes internationales (NFPA, FM Global) pour garantir la sécurité absolue de vos sites industriels, commerciaux et résidentiels.
            </p>
            <ul className="about-list">
              <li>Équipements certifiés UL/FM et matériaux de qualité supérieure</li>
              <li>Accompagnement complet de la conception à la maintenance</li>
              <li>Réactivité, performance et garantie qualité</li>
              <li>Équipe technique expérimentée sur le terrain</li>
            </ul>
          </div>
          <div className="about-image scroll-animate" style={{ transitionDelay: '0.2s' }}>
            <img
              src="/IMG-20260925-WA0104.jpg"
              alt="Installations AJPRO sur le terrain"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
