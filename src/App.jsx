import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';

function ScrollToTopAndAnimate() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.querySelectorAll('.scroll-animate').forEach(el => {
      el.classList.add('is-visible');
    });
  }, [pathname]); // Show all content immediately without waiting for scroll

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTopAndAnimate />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
