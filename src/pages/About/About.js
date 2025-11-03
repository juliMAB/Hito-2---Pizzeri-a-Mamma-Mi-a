import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-header">
        <h1>Sobre Nosotros</h1>
        <p>La historia de Pizzería Mamma Mía</p>
      </div>
      
      <div className="about-content">
        <div className="about-section">
          <h2>Nuestra Historia</h2>
          <p>
            Pizzería Mamma Mía nació en 2020 con el sueño de traer los auténticos sabores 
            de Italia a Chile. Fundada por la familia Rossi, quienes emigraron desde Nápoles 
            con recetas familiares transmitidas de generación en generación.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Nuestra Misión</h2>
          <p>
            Ofrecer pizzas artesanales de la más alta calidad, utilizando ingredientes 
            frescos y técnicas tradicionales italianas. Cada pizza es preparada con amor 
            y dedicación para brindar una experiencia gastronómica única.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Nuestros Valores</h2>
          <ul>
            <li>🍕 <strong>Autenticidad:</strong> Recetas tradicionales italianas</li>
            <li>🌱 <strong>Calidad:</strong> Ingredientes frescos y premium</li>
            <li>❤️ <strong>Pasión:</strong> Amor por la gastronomía italiana</li>
            <li>👨‍👩‍👧‍👦 <strong>Familia:</strong> Ambiente acogedor y familiar</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;