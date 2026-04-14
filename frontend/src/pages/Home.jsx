import React, { useState } from 'react';
import CarCard from '../components/CarCard';

const Home = ({ cars, loading, error, selectedCars, setSelectedCars }) => {
  const [filters, setFilters] = useState({
    brand: '',
    bodyType: '',
    maxPrice: ''
  });

  const uniqueBrands = [...new Set(cars.map(c => c.brand))];
  const uniqueBodyTypes = [...new Set(cars.map(c => c.body_type).filter(Boolean))];

  const filteredCars = cars.filter(car => {
    const matchesBrand = !filters.brand || car.brand === filters.brand;
    const matchesBodyType = !filters.bodyType || car.body_type === filters.bodyType;
    const matchesPrice = !filters.maxPrice || car.price <= parseInt(filters.maxPrice);
    return matchesBrand && matchesBodyType && matchesPrice;
  });

  const toggleCompare = (car) => {
    if (selectedCars.some(c => c.id === car.id)) {
      setSelectedCars(selectedCars.filter(c => c.id !== car.id));
    } else {
      setSelectedCars([...selectedCars, car]);
    }
  };

  if (loading) return <div className="loader">Loading cars...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Find Your Dream Car</h1>
        <p>Compare prices, specs, and features across hundreds of models</p>
      </section>

      <div className="main-content">
        <aside className="filters">
          <h3>Filters</h3>
          <div className="filter-group">
            <label>Brand</label>
            <select 
              value={filters.brand} 
              onChange={(e) => setFilters({...filters, brand: e.target.value})}
            >
              <option value="">All Brands</option>
              {uniqueBrands.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Body Type</label>
            <select 
              value={filters.bodyType} 
              onChange={(e) => setFilters({...filters, bodyType: e.target.value})}
            >
              <option value="">All Types</option>
              {uniqueBodyTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Max Price ($)</label>
            <input 
              type="number" 
              placeholder="e.g. 30000"
              value={filters.maxPrice}
              onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
            />
          </div>
        </aside>

        <section className="car-list">
          <div className="results-header">
            <h2>{filteredCars.length} Cars Found</h2>
            {selectedCars.length > 0 && (
              <div className="compare-floating-badge">
                Selected: {selectedCars.length}
              </div>
            )}
          </div>
          <div className="cars-grid">
            {filteredCars.map(car => (
              <CarCard 
                key={car.id} 
                car={car} 
                isSelected={selectedCars.some(c => c.id === car.id)}
                onToggleCompare={toggleCompare}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
