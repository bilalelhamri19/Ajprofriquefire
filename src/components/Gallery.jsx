import { useState, useEffect } from 'react';

const galleryItems = [
  {
    src: 'IMG-20260925-WA0104.jpg',
    category: 'Pompes & Réseaux',
    title: 'Station de Pompage Incendie',
    description: 'Installation complète de groupes de pompage, vannes d’arrêt et collecteurs acier.'
  },
  {
    src: 'IMG-20260925-WA0220.jpg',
    category: 'CVC & Technique',
    title: 'Local Technique & Armoires',
    description: 'Intégration d’armoires de régulation, réseaux hydrauliques et détection incendie.'
  },
  {
    src: 'IMG-20260925-WA0092.jpg',
    category: 'Pompes & Réseaux',
    title: 'Réseau Sprinkler & Colonnes',
    description: 'Pose et raccordement de tuyauterie industrielle certifiée pour protection incendie.'
  },
  {
    src: 'IMG-20260925-WA0093.jpg',
    category: 'Sécurité Incendie',
    title: 'Poste de Contrôle & Vanne',
    description: 'Montage de vannes de barrage et manomètres de contrôle sur réseau incendie.'
  },
  {
    src: 'IMG-20260925-WA0224.jpg',
    category: 'CVC & Technique',
    title: 'Traitement d’Air Industriel',
    description: 'Mise en place d’unités de ventilation et gaines de désenfumage.'
  },
  {
    src: 'IMG-20260925-WA0227.jpg',
    category: 'Sécurité Incendie',
    title: 'Protection & Équipements',
    description: 'Déploiement de systèmes de sécurité conformes aux normes en vigueur.'
  },
  {
    src: 'IMG-20260925-WA0247.jpg',
    category: 'Pompes & Réseaux',
    title: 'Collecteur Haute Pression',
    description: 'Assemblage de brides, clapets anti-retour et raccordements hydrauliques.'
  },
  {
    src: 'IMG-20260925-WA0253.jpg',
    category: 'CVC & Technique',
    title: 'Centrale de Régulation',
    description: 'Câblage électrique et automatisation des équipements techniques.'
  },
  {
    src: 'IMG-20260925-WA0238.jpg',
    category: 'Sécurité Incendie',
    title: 'Système de Désenfumage',
    description: 'Installation de conduits et volets de désenfumage pour bâtiments tertiaires.'
  },
  {
    src: 'IMG-20260925-WA0221.jpg',
    category: 'CVC & Technique',
    title: 'Salle des Machines',
    description: 'Aménagement complet de local technique avec isolation et repérage.'
  },
  {
    src: 'IMG-20260925-WA0095.jpg',
    category: 'Pompes & Réseaux',
    title: 'Réserve d’Eau & Pomperie',
    description: 'Raccordement de bâche à eau incendie et groupe motopompe.'
  },
  {
    src: 'IMG-20260925-WA0096.jpg',
    category: 'Sécurité Incendie',
    title: 'Contrôle & Mise en Service',
    description: 'Tests de pression, vérification d’étanchéité et validation chantier.'
  }
];

const categories = ['Tous', 'Pompes & Réseaux', 'Sécurité Incendie', 'CVC & Technique'];

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const filteredItems =
    selectedCategory === 'Tous'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const openLightbox = (index) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const showNext = (e) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % filteredItems.length);
    }
  };

  const showPrev = (e) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  useEffect(() => {
    if (activeImageIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setActiveImageIndex((prev) => (prev + 1) % filteredItems.length);
      if (e.key === 'ArrowLeft') setActiveImageIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex, filteredItems.length]);

  return (
    <section id="galerie" className="section-padding gallery-section">
      <div className="container">
        <div className="section-title center">
          <span className="subtitle">Immersion Chantiers</span>
          <h2>Notre <span>Galerie</span> Réalisations</h2>
          <p style={{ maxWidth: '650px', margin: '0.8rem auto 0', color: 'var(--text-muted)' }}>
            Découvrez une sélection organisée de nos interventions sur le terrain, avec le détail de chaque installation technique.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveImageIndex(null);
              }}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '0.55rem 1.25rem', fontSize: '0.9rem' }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <div
              key={item.src}
              className="gallery-item"
              onClick={() => openLightbox(index)}
              style={{ display: 'flex', flexDirection: 'column', background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}
            >
              <div style={{ position: 'relative', overflow: 'hidden', height: '230px' }}>
                <img
                  src={`/${item.src}`}
                  alt={item.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div className="gallery-overlay">
                  <span className="gallery-zoom-icon">🔍</span>
                  <span className="gallery-view-text">Agrandir</span>
                </div>
              </div>
              <div style={{ padding: '1rem 1.15rem', textAlign: 'left' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--secondary-hover)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {item.category}
                </span>
                <h3 style={{ fontSize: '1.05rem', margin: '0.25rem 0 0.4rem', color: 'var(--heading-color)' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && filteredItems[activeImageIndex] && (
        <div className="lightbox-modal" onClick={closeLightbox}>
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Fermer"
          >
            ✕
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            onClick={showPrev}
            aria-label="Photo précédente"
          >
            ‹
          </button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={`/${filteredItems[activeImageIndex].src}`}
              alt={filteredItems[activeImageIndex].title}
            />
            <div className="lightbox-counter" style={{ padding: '0.75rem 1.25rem', textAlign: 'center' }}>
              <div style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '0.2rem' }}>
                {filteredItems[activeImageIndex].title}
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>
                {filteredItems[activeImageIndex].description} ({activeImageIndex + 1} / {filteredItems.length})
              </div>
            </div>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            onClick={showNext}
            aria-label="Photo suivante"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;
