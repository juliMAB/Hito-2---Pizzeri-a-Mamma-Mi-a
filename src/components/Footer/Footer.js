import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Pizzería Mamma Mía</h3>
            <p>Las mejores pizzas artesanales de la ciudad</p>
          </div>
          <div className="footer-section">
            <h4>Contacto</h4>
            <p>📞 +56 9 1234 5678</p>
            <p>📧 info@mammamia.cl</p>
          </div>
          <div className="footer-section">
            <h4>Dirección</h4>
            <p>🏠 Av. Providencia 123</p>
            <p>Santiago, Chile</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Pizzería Mamma Mía. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;