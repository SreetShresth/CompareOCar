import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import './index.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Home({ cars, loading, error, selectedCars, setSelectedCars }) {
  const [brandFilter, setBrandFilter] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  
  // Filtering logic
  const filteredCars = cars.filter(car => {
    let matchesBrand = brandFilter === '' || car.brand.toLowerCase() === brandFilter.toLowerCase();
    let matchesPrice = maxPrice === '' || car.price <= parseInt(maxPrice);
    return matchesBrand && matchesPrice;
  });

  const toggleCompare = (car) => {
    if (selectedCars.some(c => c.id === car.id)) {
      setSelectedCars(selectedCars.filter(c => c.id !== car.id));
    } else {
      setSelectedCars([...selectedCars, car]);
    }
  };

  const uniqueBrands = [...new Set(cars.map(c => c.brand))];

  return (
    <div className="page-container">
      <h1>Welcome to Compare-O-Car</h1>
      <p>Find the best car that suits your needs.</p>
      
      <div className="filter-bar">
        <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
          <option value="">All Brands</option>
          {uniqueBrands.map(b => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <input 
          type="number" 
          placeholder="Max Price" 
          value={maxPrice} 
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        {selectedCars.length > 0 && (
          <Link to="/compare" className="btn-primary" style={{ marginLeft: 'auto' }}>
            Compare {selectedCars.length} Car(s)
          </Link>
        )}
      </div>

      <div className="cars-grid">
        {loading && <p>Loading cars...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && filteredCars.length === 0 && <p>No cars found.</p>}
        
        {!loading && !error && filteredCars.map(car => {
          const isSelected = selectedCars.some(c => c.id === car.id);
          return (
            <div key={car.id} className="car-card">
              <h3>{car.brand} {car.model}</h3>
              <p><strong>Price:</strong> ${car.price.toLocaleString()}</p>
              <p><strong>Mileage:</strong> {car.mileage} mpg</p>
              <p><strong>Fuel Type:</strong> {car.fuel_type}</p>
              <p><strong>Transmission:</strong> {car.transmission}</p>
              <button 
                className={`btn ${isSelected ? 'btn-selected' : ''}`}
                onClick={() => toggleCompare(car)}
              >
                {isSelected ? 'Remove from Compare' : 'Add to Compare'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Compare({ selectedCars }) {
  if (selectedCars.length === 0) {
    return (
      <div className="page-container">
        <h1>Compare Cars</h1>
        <p>No cars selected. Please go back to the home page and select some cars to compare.</p>
        <Link to="/" className="btn-primary">Go to Home</Link>
      </div>
    );
  }

  const chartData = {
    labels: selectedCars.map(p => `${p.brand} ${p.model}`),
    datasets: [
      {
        label: 'Price ($)',
        data: selectedCars.map(p => p.price),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
      {
        label: 'Mileage (mpg)',
        data: selectedCars.map(p => p.mileage),
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: 'Car Comparison Chart',
      },
    },
  };

  return (
    <div className="page-container">
      <h1>Compare Cars</h1>
      
      <div className="chart-container">
        <Bar data={chartData} options={chartOptions} />
      </div>

      <div className="compare-table-container">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Feature</th>
              {selectedCars.map(c => (
                <th key={`h-${c.id}`}>{c.brand} {c.model}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Price</strong></td>
              {selectedCars.map(c => <td key={`p-${c.id}`}>${c.price.toLocaleString()}</td>)}
            </tr>
            <tr>
              <td><strong>Mileage</strong></td>
              {selectedCars.map(c => <td key={`m-${c.id}`}>{c.mileage} mpg</td>)}
            </tr>
            <tr>
              <td><strong>Fuel Type</strong></td>
              {selectedCars.map(c => <td key={`f-${c.id}`}>{c.fuel_type}</td>)}
            </tr>
            <tr>
              <td><strong>Transmission</strong></td>
              {selectedCars.map(c => <td key={`t-${c.id}`}>{c.transmission}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Admin() {
  return (
    <div className="page-container">
      <h1>Admin Panel</h1>
      <p>Add and manage car listings here. (Placeholder)</p>
    </div>
  );
}

function App() {
  const [cars, setCars] = useState([]);
  const [selectedCars, setSelectedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch cars from the backend on initial load
    axios.get('http://localhost:8000/compare')
      .then(response => {
        setCars(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching cars:", err);
        setError("Failed to load cars. Make sure the backend is running.");
        setLoading(false);
      });
  }, []);

  return (
    <Router>
      <nav className="navbar">
        <h2>Compare-O-Car</h2>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li>
            <Link to="/compare">
              Compare {selectedCars.length > 0 && <span className="badge">{selectedCars.length}</span>}
            </Link>
          </li>
          <li><Link to="/admin">Admin</Link></li>
        </ul>
      </nav>
      <main>
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                cars={cars} 
                loading={loading} 
                error={error} 
                selectedCars={selectedCars} 
                setSelectedCars={setSelectedCars} 
              />
            } 
          />
          <Route 
            path="/compare" 
            element={<Compare selectedCars={selectedCars} />} 
          />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
