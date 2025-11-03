import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>¡Bienvenidos a Pizzería Mamma Mía!</h1>
          <p>Las mejores pizzas artesanales con ingredientes frescos y auténticos sabores italianos</p>
          <button className="cta-button">Ver Menú</button>
        </div>
      </section>
      
      <section className="features">
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🍕</div>
            <h3>Pizzas Artesanales</h3>
            <p>Hechas con masa fresca y los mejores ingredientes</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Delivery Rápido</h3>
            <p>Entrega en 30 minutos o menos</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Calidad Premium</h3>
            <p>Ingredientes importados directamente de Italia</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;