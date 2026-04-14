import React from 'react';
import { Link } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Compare = ({ selectedCars }) => {
  if (selectedCars.length === 0) {
    return (
      <div className="compare-empty">
        <h1>Compare Cars</h1>
        <p>You haven't selected any cars yet.</p>
        <Link to="/" className="btn-primary">Browse Cars</Link>
      </div>
    );
  }

  const chartData = {
    labels: selectedCars.map(c => `${c.brand} ${c.model}`),
    datasets: [
      {
        label: 'Price ($)',
        data: selectedCars.map(c => c.price),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
      {
        label: 'Mileage (mpg)',
        data: selectedCars.map(c => c.mileage),
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
      }
    ],
  };

  return (
    <div className="compare-page">
      <h1>Car Comparison</h1>
      
      <div className="chart-wrapper">
        <Bar data={chartData} options={{ responsive: true, plugins: { title: { display: true, text: 'Price & Mileage Comparison' } } }} />
      </div>

      <div className="comparison-table-container">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              {selectedCars.map(c => <th key={c.id}>{c.brand} {c.model}</th>)}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Price</td>
              {selectedCars.map(c => <td key={c.id}>${c.price.toLocaleString()}</td>)}
            </tr>
            <tr>
              <td>Mileage</td>
              {selectedCars.map(c => <td key={c.id}>{c.mileage} mpg</td>)}
            </tr>
            <tr>
              <td>Body Type</td>
              {selectedCars.map(c => <td key={c.id}>{c.body_type || '-'}</td>)}
            </tr>
            <tr>
              <td>Capacity</td>
              {selectedCars.map(c => <td key={c.id}>{c.seating_capacity} Seats</td>)}
            </tr>
            <tr>
              <td>Fuel Type</td>
              {selectedCars.map(c => <td key={c.id}>{c.fuel_type}</td>)}
            </tr>
            <tr>
              <td>Transmission</td>
              {selectedCars.map(c => <td key={c.id}>{c.transmission}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Compare;
