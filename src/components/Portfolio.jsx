const projects = [
  {
    image: '/IMG-20260925-WA0104.jpg',
    alt: "Salle de Pompage - Réseau Incendie",
    tag: 'Sécurité Incendie',
    title: "Aménagement de Local Pompes Incendie",
    description: "Installation complète d'une salle de pompage avec collecteurs, tuyauterie haute pression, vannes de sectionnement, et armoire de commande électrique. Une infrastructure conçue pour garantir une alimentation en eau fiable et continue du réseau sprinkler et RIA en cas d'incendie.",
  },
  {
    image: '/IMG-20260925-WA0092.jpg',
    alt: 'Installation RIA - Réseau Incendie Armé',
    tag: 'Sécurité Incendie',
    title: "Réseau d'Incendie Armé (RIA)",
    description: "Mise en place de coffrets RIA (Robinets d'Incendie Armés) encastrés ou fixés sur charpente métallique en milieu industriel. Ce réseau permet une première intervention rapide et efficace contre les départs de feu, avec un approvisionnement en eau sous pression permanent.",
  },
  {
    image: '/IMG-20260925-WA0093.jpg',
    alt: "Poteau d'Incendie Extérieur",
    tag: 'Sécurité Incendie',
    title: "Installation de Poteaux d'Incendie",
    description: "Implantation de poteaux d'incendie extérieurs conformes aux normes en vigueur pour la défense extérieure contre l'incendie (DECI). Ces équipements robustes assurent une ressource en eau immédiatement accessible aux services de secours.",
  },
  {
    image: '/IMG-20260925-WA0224.jpg',
    alt: "Centrale de Traitement d'Air — Toiture Industrielle",
    tag: 'Climatisation & CVC',
    title: "Installation des Centrales de Traitement d'Air (Toiture)",
    description: "Mise en place minutieuse d'unités de refroidissement évaporatif MET MANN sur la toiture d'un vaste complexe industriel. Ces équipements de pointe garantissent une régulation thermique optimale pour de très grandes superficies, assurant ainsi le confort des occupants et la préservation du matériel de production.",
  },
  {
    image: '/IMG-20260925-WA0227.jpg',
    alt: 'Réseau de Désenfumage — Extraction SODECA',
    tag: 'Désenfumage',
    title: "Réseaux d'Extraction et Désenfumage Extérieurs",
    description: "Conception et installation complète de conduits aérauliques rigides couplés à des caissons d'extraction SODECA motorisés. Ce système critique est conçu pour assurer l'évacuation rapide et sécurisée des fumées toxiques en cas de départ d'incendie, répondant aux normes de sécurité les plus strictes.",
  },
  {
    image: '/IMG-20260925-WA0247.jpg',
    alt: 'Coordination Multi-Réseaux en Plafond Technique',
    tag: 'Installation Intégrée',
    title: 'Coordination Multi-Réseaux en Plafond Technique',
    description: "Une démonstration de notre capacité à intégrer de multiples réseaux : coordination parfaite entre les gaines de climatisation isolées, les réseaux d'extinction incendie (tuyauterie rouge pour sprinklers) et les chemins de câbles électriques, garantissant une esthétique finale parfaite et une maintenance facilitée.",
  },
  {
    image: '/IMG-20260925-WA0253.jpg',
    alt: 'Armoire Électrique — Variateurs de Fréquence CAISSON',
    tag: 'Électricité & Automatisation',
    title: 'Armoires Électriques de Commande et Variateurs',
    description: "Montage et câblage d'une armoire de puissance complexe équipée de variateurs de fréquence (VFD) dédiés au contrôle individuel des caissons de ventilation. Cette installation permet un contrôle précis des débits d'air et une optimisation significative de la consommation énergétique globale.",
  },
  {
    image: '/IMG-20260925-WA0109.jpg',
    alt: 'Éclairage Extérieur de Façade Industrielle',
    tag: 'Électricité Industrielle',
    title: 'Mise en Lumière de Façades Industrielles',
    description: "Étude et réalisation de l'éclairage extérieur architectural et de sécurité pour grands bâtiments industriels. Utilisation de projecteurs LED haute puissance pour assurer la visibilité nocturne tout en valorisant la structure du bâtiment et en garantissant la sécurité périmétrique.",
  },
  {
    image: '/IMG-20260925-WA0065.jpg',
    alt: 'Réservoir de la Salle de Pompage',
    tag: 'Sécurité Incendie',
    title: 'Raccordement de la Cuve Réserve Incendie',
    description: "Raccordement de la réserve d'eau incendie au système de pompage. Nos équipes s'assurent que la cuve est correctement interconnectée avec des vannes papillon et une tuyauterie résistante pour garantir un débit parfait vers le réseau RIA et Sprinkler.",
  },
  {
    image: '/IMG-20260925-WA0015.jpg',
    alt: 'Coffret RIA mural',
    tag: 'Défense Incendie',
    title: 'Pose de Coffrets RIA',
    description: "Installation soignée de coffrets RIA (Robinet d'Incendie Armé) avec dévidoir tournant, montés en applique. Essentiel pour une protection de premier secours accessible à tout moment dans les locaux professionnels et d'habitation.",
  },
  {
    image: '/IMG-20260925-WA0096.jpg',
    alt: 'Installation RIA - Finition',
    tag: 'Protection Incendie',
    title: 'Intégration Architecturale des RIA',
    description: "Installation de points d'eau incendie parfaitement intégrés aux revêtements muraux (faïence, carrelage). Nous garantissons une finition esthétique sans compromettre la sécurité et l'accessibilité de l'équipement de lutte contre le feu.",
  },
  {
    image: '/IMG-20260925-WA0068.jpg',
    alt: 'Charpente et structure métallique',
    tag: 'Infrastructure Industrielle',
    title: 'Travaux en Grande Hauteur',
    description: "Intervention sécurisée sous charpente métallique pour l'installation des réseaux d'éclairage, d'extraction des fumées et des canalisations d'incendie dans des hangars logistiques et de production complexes.",
  }
];

function Portfolio() {
  return (
    <section id="realisations" className="section-padding bg-alt">
      <div className="container">
        <div className="section-title center scroll-animate">
          <h2>Nos <span>Réalisations</span> Sur Le Terrain</h2>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={index} className="portfolio-item scroll-animate">
              <div className="portfolio-image">
                <img src={project.image} alt={project.alt} loading="lazy" />
              </div>
              <div className="portfolio-text">
                <span className="tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
