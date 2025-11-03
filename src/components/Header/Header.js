import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h1>🍕 Mamma Mía</h1>
        </div>
        <nav className="nav">
          <ul className="nav-list">
            <li>
              <Link to="/home" className="nav-link">Inicio</Link>
            </li>
            <li>
              <Link to="/menu" className="nav-link">Menú</Link>
            </li>
            <li>
              <Link to="/about" className="nav-link">Nosotros</Link>
            </li>
            <li>
              <Link to="/login" className="nav-link">Login</Link>
            </li>
            <li>
              <Link to="/register" className="nav-link">Registro</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;