import React from 'react';
import './Menu.css';

const Menu = () => {
  const pizzas = [
    {
      id: 1,
      name: "Margherita",
      description: "Salsa de tomate, mozzarella fresca, albahaca",
      price: "$12.990"
    },
    {
      id: 2,
      name: "Pepperoni",
      description: "Salsa de tomate, mozzarella, pepperoni",
      price: "$14.990"
    },
    {
      id: 3,
      name: "Quattro Stagioni",
      description: "Salsa de tomate, mozzarella, jamón, champiñones, aceitunas, alcachofas",
      price: "$16.990"
    }
  ];

  return (
    <div className="menu">
      <h1>Nuestro Menú</h1>
      <div className="menu-grid">
        {pizzas.map(pizza => (
          <div key={pizza.id} className="pizza-card">
            <div className="pizza-image">🍕</div>
            <h3>{pizza.name}</h3>
            <p className="description">{pizza.description}</p>
            <div className="price">{pizza.price}</div>
            <button className="add-button">Agregar al Carrito</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;