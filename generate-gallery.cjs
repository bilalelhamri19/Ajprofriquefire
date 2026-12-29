const fs = require('fs');
const path = require('path');
const publicDir = path.join(__dirname, 'public');
const files = fs.readdirSync(publicDir).filter(f => f.startsWith('IMG-') && f.endsWith('.jpg'));

const component = `import React from 'react';

const images = ${JSON.stringify(files)};

function Gallery() {
  return (
    <section id="galerie" className="section-padding bg-light">
      <div className="container">
        <div className="section-title center scroll-animate">
          <h2>Notre <span>Galerie</span> Photos</h2>
        </div>
        <div className="gallery-grid">
          {images.map((img, index) => (
            <div key={index} className="gallery-item scroll-animate">
              <img src={\`/\${img}\`} alt={\`Projet AJPRO Afrique Fire \${index}\`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
`;

fs.writeFileSync(path.join(__dirname, 'src', 'components', 'Gallery.jsx'), component);
console.log('Gallery.jsx created with ' + files.length + ' images');
