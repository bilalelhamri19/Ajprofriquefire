function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="container hero-content">
        <span className="hero-tag animate-fade-in">INGÉNIERIE &amp; SÉCURITÉ INCENDIE</span>
        <h1 className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Protéger aujourd'hui,<br />pour un <span>avenir sûr.</span>
        </h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
          AJPRO Afrique Fire est le leader dans la conception, l'installation et la maintenance de solutions intégrées de sécurité incendie, CVC, désenfumage et électricité pour vos grandes infrastructures à travers l'Afrique.
        </p>
        <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <a href="#realisations" className="btn btn-primary">Voir nos chantiers</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
