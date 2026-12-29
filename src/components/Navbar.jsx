import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // Add scrolled class for navbar background change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <nav className={`navbar ${(scrolled || !isHome) ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-logo">
        <Link to="/">
          <img src="/logo.jpeg" alt="AJPRO Afrique Fire Logo" />
        </Link>
      </div>

      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-label="Ouvrir le menu"
        aria-expanded={menuOpen}
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      {menuOpen && <div className="nav-overlay" onClick={closeMenu}></div>}

      <ul className={`nav-links ${menuOpen ? 'nav-active' : ''}`}>
        <li><Link to="/" onClick={closeMenu}>Accueil</Link></li>
        {isHome ? (
          <>
            <li><a href="#services" onClick={closeMenu}>Expertises</a></li>
            <li><a href="#realisations" onClick={closeMenu}>Réalisations</a></li>
            <li><a href="#apropos" onClick={closeMenu}>À Propos</a></li>
            <li><a href="#galerie" onClick={closeMenu}>Galerie</a></li>
          </>
        ) : (
          <>
            <li><Link to="/#services" onClick={closeMenu}>Expertises</Link></li>
            <li><Link to="/#realisations" onClick={closeMenu}>Réalisations</Link></li>
            <li><Link to="/#apropos" onClick={closeMenu}>À Propos</Link></li>
            <li><Link to="/#galerie" onClick={closeMenu}>Galerie</Link></li>
          </>
        )}
        <li>
          <Link
            to="/contact"
            onClick={closeMenu}
            className="navbar-cta-btn"
          >
            Contact / Devis
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
