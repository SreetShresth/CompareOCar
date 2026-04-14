import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import EMICalculator from '../components/EMICalculator';

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:8000/car/${id}`)
      .then(res => {
        setCar(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="loader">Loading car details...</div>;
  if (!car) return <div className="error">Car not found. <Link to="/">Go back</Link></div>;

  return (
    <div className="car-details-page">
      <Link to="/" className="back-link">← Back to Listings</Link>
      
      <div className="car-header">
        <div className="car-main-info">
          <h1>{car.brand} {car.model}</h1>
          <p className="price-tag">${car.price.toLocaleString()}</p>
          <div className="tags">
            <span className="tag">{car.body_type}</span>
            <span className="tag">{car.fuel_type}</span>
            <span className="tag">{car.transmission}</span>
          </div>
        </div>
      </div>

      <div className="details-grid">
        <div className="car-gallery">
          <img src={car.image_url || 'https://via.placeholder.com/800x500?text=No+Image'} alt={car.model} />
        </div>
        
        <div className="specs-card">
          <h3>Key Specifications</h3>
          <div className="spec-item">
            <span>Mileage</span>
            <strong>{car.mileage} mpg</strong>
          </div>
          <div className="spec-item">
            <span>Seating Capacity</span>
            <strong>{car.seating_capacity} Persons</strong>
          </div>
          <div className="spec-item">
            <span>Fuel Type</span>
            <strong>{car.fuel_type}</strong>
          </div>
          <div className="spec-item">
            <span>Transmission</span>
            <strong>{car.transmission}</strong>
          </div>
        </div>

        <div className="calculator-wrapper">
          <EMICalculator carPrice={car.price} />
        </div>
      </div>

      <section className="reviews-section">
        <h3>User Reviews ({car.reviews.length})</h3>
        {car.reviews.length === 0 ? (
          <p>No reviews yet for this car.</p>
        ) : (
          car.reviews.map(rev => (
            <div key={rev.id} className="review-card">
              <div className="rating">{'★'.repeat(rev.rating)}</div>
              <p>{rev.text}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default CarDetails;
