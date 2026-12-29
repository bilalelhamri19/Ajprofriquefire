import { useState, useEffect } from 'react';

const allImages = [
  "IMG-20260925-WA0104.jpg",
  "IMG-20260925-WA0092.jpg",
  "IMG-20260925-WA0093.jpg",
  "IMG-20260925-WA0224.jpg",
  "IMG-20260925-WA0227.jpg",
  "IMG-20260925-WA0247.jpg",
  "IMG-20260925-WA0253.jpg",
  "IMG-20260925-WA0238.jpg",
  "IMG-20260925-WA0221.jpg",
  "IMG-20260925-WA0220.jpg",
  "IMG-20260925-WA0095.jpg",
  "IMG-20260925-WA0096.jpg",
  "IMG-20260925-WA0015.jpg",
  "IMG-20260925-WA0065.jpg",
  "IMG-20260925-WA0068.jpg",
  "IMG-20260925-WA0071.jpg",
  "IMG-20260925-WA0097.jpg",
  "IMG-20260925-WA0109.jpg",
  "IMG-20260925-WA0110.jpg",
  "IMG-20260925-WA0116.jpg",
  "IMG-20260925-WA0118.jpg",
  "IMG-20260925-WA0119.jpg",
  "IMG-20260925-WA0120.jpg",
  "IMG-20260925-WA0121.jpg",
  "IMG-20260925-WA0122.jpg",
  "IMG-20260925-WA0123.jpg",
  "IMG-20260925-WA0124.jpg",
  "IMG-20260925-WA0125.jpg",
  "IMG-20260925-WA0126.jpg",
  "IMG-20260925-WA0127.jpg",
  "IMG-20260925-WA0128.jpg",
  "IMG-20260925-WA0131.jpg",
  "IMG-20260925-WA0132.jpg",
  "IMG-20260925-WA0133.jpg",
  "IMG-20260925-WA0134.jpg",
  "IMG-20260925-WA0136.jpg",
  "IMG-20260925-WA0138.jpg",
  "IMG-20260925-WA0141.jpg",
  "IMG-20260925-WA0142.jpg",
  "IMG-20260925-WA0144.jpg",
  "IMG-20260925-WA0145.jpg",
  "IMG-20260925-WA0147.jpg",
  "IMG-20260925-WA0153.jpg",
  "IMG-20260925-WA0155.jpg",
  "IMG-20260925-WA0156.jpg",
  "IMG-20260925-WA0159.jpg",
  "IMG-20260925-WA0161.jpg",
  "IMG-20260925-WA0162.jpg",
  "IMG-20260925-WA0163.jpg",
  "IMG-20260925-WA0164.jpg",
  "IMG-20260925-WA0165.jpg",
  "IMG-20260925-WA0166.jpg",
  "IMG-20260925-WA0168.jpg",
  "IMG-20260925-WA0169.jpg",
  "IMG-20260925-WA0170.jpg",
  "IMG-20260925-WA0171.jpg",
  "IMG-20260925-WA0172.jpg",
  "IMG-20260925-WA0173.jpg",
  "IMG-20260925-WA0174.jpg",
  "IMG-20260925-WA0175.jpg",
  "IMG-20260925-WA0176.jpg",
  "IMG-20260925-WA0177.jpg",
  "IMG-20260925-WA0178.jpg",
  "IMG-20260925-WA0179.jpg",
  "IMG-20260925-WA0180.jpg",
  "IMG-20260925-WA0183.jpg",
  "IMG-20260925-WA0184.jpg",
  "IMG-20260925-WA0185.jpg",
  "IMG-20260925-WA0186.jpg",
  "IMG-20260925-WA0189.jpg",
  "IMG-20260925-WA0190.jpg",
  "IMG-20260925-WA0192.jpg",
  "IMG-20260925-WA0193.jpg",
  "IMG-20260925-WA0194.jpg",
  "IMG-20260925-WA0195.jpg",
  "IMG-20260925-WA0211.jpg",
  "IMG-20260925-WA0231.jpg",
  "IMG-20260925-WA0242.jpg",
  "IMG-20260925-WA0244.jpg",
  "IMG-20260925-WA0250.jpg",
  "IMG-20260925-WA0251.jpg",
  "IMG-20260925-WA0254.jpg",
  "IMG-20260925-WA0256.jpg",
  "IMG-20260925-WA0259.jpg",
  "IMG-20260925-WA0260.jpg",
  "IMG-20260925-WA0262.jpg",
  "IMG-20260925-WA0263.jpg",
  "IMG-20260925-WA0265.jpg",
  "IMG-20260925-WA0266.jpg",
  "IMG-20260925-WA0268.jpg",
  "IMG-20260925-WA0269.jpg",
  "IMG-20260925-WA0271.jpg",
  "IMG-20260925-WA0272.jpg",
  "IMG-20260925-WA0274.jpg",
  "IMG-20260925-WA0275.jpg",
  "IMG-20260925-WA0276.jpg",
  "IMG-20260925-WA0278.jpg",
  "IMG-20260925-WA0279.jpg",
  "IMG-20260925-WA0280.jpg",
  "IMG-20260925-WA0282.jpg",
  "IMG-20260925-WA0284.jpg",
  "IMG-20260925-WA0286.jpg",
  "IMG-20260925-WA0287.jpg",
  "IMG-20260925-WA0289.jpg",
  "IMG-20260925-WA0290.jpg",
  "IMG-20260925-WA0291.jpg",
  "IMG-20260925-WA0292.jpg",
  "IMG-20260926-WA0000.jpg",
  "IMG-20260926-WA0001.jpg",
  "IMG-20260926-WA0002.jpg",
  "IMG-20260926-WA0004.jpg",
  "IMG-20260926-WA0005.jpg",
  "IMG-20260926-WA0010.jpg",
  "IMG-20260926-WA0012.jpg",
  "IMG-20260926-WA0014.jpg"
];

const ITEMS_PER_PAGE = 12;

function Gallery() {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const displayedImages = allImages.slice(0, visibleCount);
  const hasMore = visibleCount < allImages.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + ITEMS_PER_PAGE, allImages.length));
  };

  const openLightbox = (index) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const showNext = (e) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % allImages.length);
    }
  };

  const showPrev = (e) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + allImages.length) % allImages.length);
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (activeImageIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setActiveImageIndex(prev => (prev + 1) % allImages.length);
      if (e.key === 'ArrowLeft') setActiveImageIndex(prev => (prev - 1 + allImages.length) % allImages.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex]);

  return (
    <section id="galerie" className="section-padding gallery-section">
      <div className="container">
        <div className="section-title center scroll-animate">
          <span className="subtitle">Immersion Chantiers</span>
          <h2>Notre <span>Galerie</span> Réalisations</h2>
          <p style={{ maxWidth: '650px', margin: '0.8rem auto 0', color: 'var(--text-muted)' }}>
            Découvrez un aperçu visuel direct de nos interventions sur le terrain : tuyauteries industrielles, locaux techniques, unités de traitement d'air et réseaux d'extinction.
          </p>
        </div>

        <div className="gallery-grid">
          {displayedImages.map((img, index) => (
            <div
              key={img}
              className="gallery-item scroll-animate"
              onClick={() => openLightbox(index)}
            >
              <img
                src={`/${img}`}
                alt={`Réalisation chantier AJPRO ${index + 1}`}
                loading="lazy"
              />
              <div className="gallery-overlay">
                <span className="gallery-zoom-icon">🔍</span>
                <span className="gallery-view-text">Agrandir la photo</span>
              </div>
            </div>
          ))}
        </div>

        {hasMore && (
          <div className="gallery-load-more" style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <button
              onClick={handleLoadMore}
              className="btn btn-outline"
              style={{ padding: '0.9rem 2.5rem', fontWeight: '600' }}
            >
              Charger plus de photos ({allImages.length - visibleCount} restantes)
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && (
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
              src={`/${allImages[activeImageIndex]}`}
              alt={`Photo chantier ${activeImageIndex + 1}`}
            />
            <div className="lightbox-counter">
              Photo {activeImageIndex + 1} / {allImages.length}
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
