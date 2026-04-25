import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { db } from '../utils/localStorageDB';
import { Scale, TrendingUp, ChevronRight, Activity, Zap } from 'lucide-react';
import { getAdaptiveGoalAdjustments } from '../utils/adaptiveGoalEngine';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const BodyMetrics = () => {
  const { user, updateProfile } = useAuth();
  const [metrics, setMetrics] = useState([]);
  const [newWeight, setNewWeight] = useState('');

  useEffect(() => {
    if (user) {
      setMetrics(db.getMetrics(user.email));
      setNewWeight(user.weight);
    }
  }, [user]);

  const handleUpdateWeight = (e) => {
    e.preventDefault();
    const weight = parseFloat(newWeight);
    if (!weight) return;

    const bmi = (weight / ((user.height / 100) ** 2)).toFixed(1);
    const metric = { weight, bmi, date: new Date().toISOString() };
    
    db.addMetric(user.email, metric);
    updateProfile({ ...user, weight, bmi });
    setMetrics(db.getMetrics(user.email));
    alert("Weight updated successfully!");
  };

  const chartData = {
    labels: metrics.map(m => new Date(m.date).toLocaleDateString()),
    datasets: [{
      label: 'Weight (kg)',
      data: metrics.map(m => m.weight),
      borderColor: '#2563eb',
      backgroundColor: 'rgba(37, 99, 235, 0.2)',
      tension: 0.4,
      fill: true
    }]
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Body Metrics & Trends</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Monitor your physical progress over time.</p>
        </header>

        <div className="grid grid-2">
          <div className="card">
            <h4 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Scale size={20} /> Current Status
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-color)', borderRadius: '12px' }}>
                <div>
                  <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>WEIGHT</p>
                  <h3>{user?.weight} kg</h3>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>BMI</p>
                  <h3>{user?.bmi}</h3>
                </div>
              </div>

              <form onSubmit={handleUpdateWeight}>
                <div className="input-group">
                  <label>Update Current Weight (kg)</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="number" 
                      step="0.1" 
                      value={newWeight} 
                      onChange={(e) => setNewWeight(e.target.value)} 
                      required 
                    />
                    <button type="submit" className="btn btn-primary">Update</button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="card">
            <h4 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={20} /> Progress Chart
            </h4>
            <div style={{ height: '250px' }}>
              <Line data={chartData} options={{ maintainAspectRatio: false }} />
            </div>
          </div>
        </div>

        {metrics.length >= 2 && (() => {
          const adjustment = getAdaptiveGoalAdjustments(user, metrics, []);
          if (!adjustment) return null;
          return (
            <div className="card" style={{ marginTop: '2rem', borderLeft: '4px solid var(--primary-color)', background: 'rgba(37, 99, 235, 0.05)' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)' }}>
                <Zap size={20} /> Adaptive Goal Insight
              </h4>
              <p style={{ marginTop: '0.5rem', fontWeight: '500' }}>{adjustment.suggestion}</p>
              <button 
                className="btn btn-primary" 
                style={{ marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '0.8125rem' }}
                onClick={() => updateProfile({ ...user, tdee: adjustment.newTdee })}
              >
                Apply Adjusted TDEE ({Math.round(adjustment.newTdee)} kcal)
              </button>
            </div>
          );
        })()}

        <div className="card" style={{ marginTop: '2rem' }}>
          <h4 style={{ marginBottom: '1.5rem' }}>History</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {metrics.slice().reverse().map((m, i) => (
              <div key={i} style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '50%' }}><Activity size={16} /></div>
                  <div>
                    <p style={{ fontWeight: 'bold' }}>{m.weight} kg</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>BMI: {m.bmi}</p>
                  </div>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{new Date(m.date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default BodyMetrics;
