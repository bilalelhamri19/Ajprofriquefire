import { useState, useEffect, useRef } from 'react';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const numericTarget = parseInt(target);
          const duration = 2000;
          const steps = 60;
          const increment = numericTarget / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numericTarget) {
              setCount(numericTarget);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function Stats() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid scroll-animate">
          <div className="stat-item">
            <h3><AnimatedCounter target={10} suffix="+" /></h3>
            <p>Années d'Expertise</p>
          </div>
          <div className="stat-item">
            <h3><AnimatedCounter target={150} suffix="+" /></h3>
            <p>Projets Réalisés</p>
          </div>
          <div className="stat-item">
            <h3><AnimatedCounter target={100} suffix="%" /></h3>
            <p>Conformité Normes</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Support Technique</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
