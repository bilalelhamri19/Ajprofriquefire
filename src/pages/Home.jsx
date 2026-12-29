import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import About from '../components/About';
import Certifications from '../components/Certifications';
import Gallery from '../components/Gallery';
import CTA from '../components/CTA';

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <About />
      <Certifications />
      <Gallery />
      <CTA />
    </>
  );
}

export default Home;
