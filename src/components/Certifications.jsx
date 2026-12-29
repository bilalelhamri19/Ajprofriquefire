function Certifications() {
  const certs = [
    {
      code: 'NFPA',
      title: 'National Fire Protection Association',
      description: 'Conformité stricte aux standards américains et internationaux de prévention et protection incendie.',
      badge: 'Norme Mondiale'
    },
    {
      code: 'FM GLOBAL',
      title: 'Factory Mutual Approved',
      description: 'Ingénierie de réduction des risques et équipements homologués pour la protection des biens industriels.',
      badge: 'Assurance & Risques'
    },
    {
      code: 'UL CERTIFIED',
      title: 'Underwriters Laboratories',
      description: 'Sécurité et performance certifiées pour les composants de détection, sprinklers et matériels de pompage.',
      badge: 'Homologation Matériel'
    },
    {
      code: 'ISO 9001:2015',
      title: 'Management de la Qualité',
      description: 'Rigueur opérationnelle de la conception des plans jusqu’au montage et maintenance sur site.',
      badge: 'Système Qualité'
    },
    {
      code: 'NM / PC',
      title: 'Normes Marocaines & Protection Civile',
      description: 'Validation réglementaire continue auprès des services compétents de sécurité et protection civile au Maroc.',
      badge: 'Conformité Nationale'
    }
  ];

  return (
    <section className="certifications-section">
      <div className="container scroll-animate">
        <div className="certifications-header">
          <span className="subtitle">Excellence & Réglementation</span>
          <h2>Conformité aux plus <span>Hauts Standards</span> Internationaux</h2>
          <p>
            Chaque installation réalisée par AJPRO Afrique Fire obéit aux exigences normatives les plus strictes pour garantir l'homologation de vos sites auprès des assurances et autorités de contrôle.
          </p>
        </div>

        <div className="certifications-grid">
          {certs.map((cert) => (
            <div key={cert.code} className="cert-card">
              <div className="cert-card-top">
                <span className="cert-code">{cert.code}</span>
                <span className="cert-badge">{cert.badge}</span>
              </div>
              <h4>{cert.title}</h4>
              <p>{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
