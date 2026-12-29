const services = [
  {
    icon: '🧯',
    image: '/IMG-20260925-WA0192.jpg',
    title: 'Sécurité Incendie & Fluides',
    description: "Installation de systèmes Sprinklers, RIA, salles de pompage et réseaux haute pression. Audit, fourniture et mise en place de systèmes de détection et d'alarme pour une alerte rapide et fiable.",
    delay: '0s',
  },
  {
    icon: '❄️',
    image: '/IMG-20260925-WA0238.jpg',
    title: 'Climatisation & CVC',
    description: "Solutions complètes pour le confort thermique, l'optimisation de la qualité de l'air et la haute performance énergétique de vos complexes industriels et commerciaux.",
    delay: '0.1s',
  },
  {
    icon: '💨',
    image: '/IMG-20260925-WA0221.jpg',
    title: 'Désenfumage',
    description: "Sécurité et conformité absolues face à la propagation des fumées. Installation de systèmes d'extraction mécaniques et naturels conformes aux réglementations strictes.",
    delay: '0.2s',
  },
  {
    icon: '⚡',
    image: '/IMG-20260925-WA0220.jpg',
    title: 'Électricité & Courants Faibles',
    description: "Alimentation, distribution haute et basse tension, systèmes de communication avancés, vidéo-surveillance et contrôle d'accès pour des infrastructures intelligentes.",
    delay: '0.3s',
  },
];

function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="container">
        <div className="section-title center scroll-animate">
          <h2>Nos <span>Expertises</span> Techniques</h2>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card scroll-animate"
              style={{ transitionDelay: service.delay }}
            >
              {service.image ? (
                <div className="service-card-img">
                  <img src={service.image} alt={service.title} loading="lazy" />
                </div>
              ) : (
                <div className="service-icon">{service.icon}</div>
              )}
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
