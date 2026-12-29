import { useState, useEffect } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Bonjour AJPRO Afrique Fire,\n\nNom: ${formData.nom}\nTéléphone: ${formData.telephone}\nEmail: ${formData.email}\nSujet: ${formData.sujet}\n\nMessage:\n${formData.message}`
  );

  return (
    <section className="contact-page section-padding" style={{ paddingTop: '140px', paddingBottom: '6rem' }}>
      <div className="container">
        <div className="section-title center scroll-animate" style={{ marginBottom: '3rem' }}>
          <span className="subtitle">Contact & Devis</span>
          <h2>Parlons de Votre <span>Projet</span></h2>
          <p style={{ maxWidth: '600px', margin: '0.5rem auto 0', color: 'var(--text-muted)' }}>
            Une étude technique, un devis d'installation ou une mise en conformité de vos installations ? Notre équipe d'ingénieurs vous répond rapidement.
          </p>
        </div>

        <div className="contact-layout">
          {/* Info Column */}
          <div className="contact-info-card scroll-animate">
            <h3>Nos Coordonnées</h3>
            <p className="contact-info-desc">
              Nous intervenons sur l'ensemble du territoire marocain et dans toute l'Afrique du Nord et de l'Ouest pour les chantiers d'envergure.
            </p>

            <div className="contact-detail-items">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <strong>Siège Social</strong>
                  <p>Av. Moulay Youssef, Imm. Alfath, Bloc A, Étage 5, N° 17, Tanger, Maroc</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <strong>Téléphone & Assistance</strong>
                  <p>
                    <a href="tel:+212676249428" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>
                      +212 676 24 94 28
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <strong>Email Professionnel</strong>
                  <p>
                    <a href="mailto:ajproafriquefire@gmail.com" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>
                      ajproafriquefire@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">🕒</div>
                <div>
                  <strong>Horaires d'Ouverture</strong>
                  <p>Lundi – Vendredi : 08h00 – 19h00</p>
                  <p style={{ fontSize: '0.85rem', color: '#64748B' }}>Astreinte urgence chantiers 24h/7j</p>
                </div>
              </div>
            </div>

            <div className="contact-quick-actions" style={{ marginTop: '2rem' }}>
              <a
                href="https://wa.me/212676249428"
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Discuter directement sur WhatsApp
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-container scroll-animate">
            {submitted ? (
              <div className="form-success-box" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>✅</div>
                <h3 style={{ fontSize: '1.8rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
                  Demande bien reçue !
                </h3>
                <p style={{ color: 'var(--text-main)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
                  Merci <strong>{formData.nom}</strong>. Nos équipes techniques prendront contact avec vous dans les plus brefs délais.
                </p>
                <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0', marginBottom: '1.5rem' }}>
                  <p style={{ fontSize: '0.95rem', color: '#64748B', marginBottom: '1rem' }}>
                    Besoin d'une réponse immédiate ? Transmettez directement votre message sur WhatsApp en un clic :
                  </p>
                  <a
                    href={`https://wa.me/212676249428?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Ouvrir WhatsApp avec mon message
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ nom: '', email: '', telephone: '', sujet: '', message: '' });
                  }}
                  style={{ width: '100%' }}
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Formulaire de contact</h3>

                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div className="form-group">
                    <label>Nom complet *</label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      placeholder="Ex: Mohammed Alami"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Téléphone *</label>
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      placeholder="Ex: +212 6XX XX XX XX"
                      required
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label>Email professionnel *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="contact@societe.com"
                    required
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label>Domaine ou Sujet d'intervention *</label>
                  <select
                    name="sujet"
                    value={formData.sujet}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      borderRadius: '12px',
                      border: '1px solid #CBD5E1',
                      background: '#F8FAFC',
                      fontFamily: 'inherit',
                      fontSize: '1rem',
                      color: 'var(--heading-color)'
                    }}
                  >
                    <option value="">-- Sélectionnez un domaine --</option>
                    <option value="Sécurité Incendie & RIA / Sprinklers">Sécurité Incendie & RIA / Sprinklers</option>
                    <option value="Salle de Pompage & Réseaux Haute Pression">Salle de Pompage & Réseaux Haute Pression</option>
                    <option value="Climatisation & CVC (Centrales d'air)">Climatisation & CVC (Centrales d'air)</option>
                    <option value="Désenfumage & Extraction mécanique">Désenfumage & Extraction mécanique</option>
                    <option value="Électricité Industrielle & Automatisation">Électricité Industrielle & Automatisation</option>
                    <option value="Audit & Mise en conformité normative">Audit & Mise en conformité normative</option>
                    <option value="Autre demande">Autre demande</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: '1.75rem' }}>
                  <label>Détails de votre besoin ou projet *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Précisez votre type de bâtiment (usine, entrepôt, bureau), superficie approximative, délais..."
                    rows="4"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '1.05rem', padding: '1rem' }}
                >
                  Envoyer la demande de devis
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
