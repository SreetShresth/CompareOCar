import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Home from './pages/Home';
import Compare from './pages/Compare';
import Admin from './pages/Admin';
import CarDetails from './pages/CarDetails';
import './index.css';

function App() {
  const [cars, setCars] = useState([]);
  const [selectedCars, setSelectedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = () => {
    axios.get('http://localhost:8000/cars')
      .then(response => {
        setCars(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching cars:", err);
        setError("Failed to load cars. Make sure the backend is running.");
        setLoading(false);
      });
  };

  return (
    <Router>
      <div className="app-shell">
        <header className="main-header">
          <div className="container header-content">
            <Link to="/" className="logo">
              <span className="logo-text">Compare-O-Car</span>
            </Link>
            <nav className="main-nav">
              <ul>
                <li><Link to="/">Explore</Link></li>
                <li>
                  <Link to="/compare" className="nav-compare-link">
                    Compare 
                    {selectedCars.length > 0 && <span className="nav-badge">{selectedCars.length}</span>}
                  </Link>
                </li>
                <li><Link to="/admin">Admin</Link></li>
              </ul>
            </nav>
          </div>
        </header>

        <main className="container main-container">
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
            <Route path="/car/:id" element={<CarDetails />} />
            <Route 
              path="/compare" 
              element={<Compare selectedCars={selectedCars} />} 
            />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

        <footer className="main-footer">
          <div className="container">
            <p>&copy; 2026 Compare-O-Car. All your automotive needs in one place.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
