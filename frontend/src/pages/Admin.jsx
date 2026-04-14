import React, { useState } from 'react';
import axios from 'axios';

const Admin = () => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    price: '',
    mileage: '',
    fuel_type: 'Gasoline',
    transmission: 'Automatic',
    image_url: '',
    body_type: 'Sedan',
    seating_capacity: 5
  });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    axios.post('http://localhost:8000/add_car', formData)
      .then(() => {
        setStatus('Car added successfully!');
        setFormData({
          brand: '', model: '', price: '', mileage: '', 
          fuel_type: 'Gasoline', transmission: 'Automatic', 
          image_url: '', body_type: 'Sedan', seating_capacity: 5
        });
      })
      .catch(err => {
        console.error(err);
        setStatus('Error adding car.');
      });
  };

  return (
    <div className="admin-page">
      <h1>Admin Panel</h1>
      <p>Add new car listings to the platform</p>
      
      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Brand</label>
            <input type="text" required value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Model</label>
            <input type="text" required value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Mileage (mpg)</label>
            <input type="number" step="0.1" required value={formData.mileage} onChange={e => setFormData({...formData, mileage: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Fuel Type</label>
            <select value={formData.fuel_type} onChange={e => setFormData({...formData, fuel_type: e.target.value})}>
              <option>Gasoline</option>
              <option>Diesel</option>
              <option>Electric</option>
              <option>Hybrid</option>
            </select>
          </div>
          <div className="form-group">
            <label>Transmission</label>
            <select value={formData.transmission} onChange={e => setFormData({...formData, transmission: e.target.value})}>
              <option>Automatic</option>
              <option>Manual</option>
            </select>
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input type="url" value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Body Type</label>
            <select value={formData.body_type} onChange={e => setFormData({...formData, body_type: e.target.value})}>
              <option>Sedan</option>
              <option>SUV</option>
              <option>Hatchback</option>
              <option>Coupe</option>
              <option>Sports</option>
            </select>
          </div>
          <div className="form-group">
            <label>Seating Capacity</label>
            <input type="number" value={formData.seating_capacity} onChange={e => setFormData({...formData, seating_capacity: e.target.value})} />
          </div>
        </div>
        <button type="submit" className="btn-primary">Add Car</button>
        {status && <p className="status-msg">{status}</p>}
      </form>
    </div>
  );
};

export default Admin;
