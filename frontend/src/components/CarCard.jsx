import React from 'react';
import { Link } from 'react-router-dom';

const CarCard = ({ car, isSelected, onToggleCompare }) => {
  return (
    <div className="car-card">
      <div className="car-card-image">
        <img src={car.image_url || 'https://via.placeholder.com/300x200?text=No+Image'} alt={car.model} />
      </div>
      <div className="car-card-content">
        <h3>{car.brand} {car.model}</h3>
        <p className="price">${car.price.toLocaleString()}</p>
        <div className="specs">
          <span>{car.fuel_type}</span>
          <span>•</span>
          <span>{car.transmission}</span>
        </div>
        <div className="card-actions">
          <Link to={`/car/${car.id}`} className="btn-secondary">View Details</Link>
          <button 
            className={`btn ${isSelected ? 'btn-selected' : 'btn-outline'}`}
            onClick={() => onToggleCompare(car)}
          >
            {isSelected ? 'Remove' : 'Compare'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
