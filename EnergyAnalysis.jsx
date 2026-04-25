import React from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../utils/localStorageDB';
import { Flame, TrendingUp } from 'lucide-react';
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const EnergyAnalysis = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const today = new Date().toISOString().split('T')[0];
  const meals = db.getLogs(db.KEYS.MEALS, user.email).filter(m => m.timestamp.split('T')[0] === today);
  const workouts = db.getLogs(db.KEYS.WORKOUTS, user.email).filter(w => w.timestamp.split('T')[0] === today);
  
  const stats = meals.reduce((acc, m) => acc + m.calories, 0);
  const burned = workouts.reduce((acc, w) => acc + w.caloriesBurned, 0);

  const energyData = {
    labels: ['BMR (Base)', 'TDEE (Goal)', 'Consumed', 'Burned'],
    datasets: [{
      label: 'Calories (kcal)',
      data: [user?.bmr || 0, user?.tdee || 0, stats, burned],
      backgroundColor: ['rgba(148, 163, 184, 0.5)', 'rgba(37, 99, 235, 0.5)', 'rgba(16, 185, 129, 0.5)', 'rgba(239, 68, 68, 0.5)'],
      borderColor: ['#64748b', '#2563eb', '#10b981', '#ef4444'],
      borderWidth: 1
    }]
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>{t('energy_expenditure')}</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{t('fitness_overview')}</p>
        </header>

        <div className="grid grid-2" style={{ gap: '2rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Flame size={20} color="var(--primary-color)" /> {t('metabolic_metrics')}
            </h3>
            <div className="grid grid-2" style={{ gap: '1rem' }}>
              <div style={{ padding: '1.5rem', background: 'var(--bg-color)', borderRadius: '12px' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>BMR ENERGY</p>
                <h1 style={{ color: 'var(--text-primary)' }}>{Math.round(user?.bmr)} <span style={{ fontSize: '1rem' }}>kcal</span></h1>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Energy required at rest.</p>
              </div>
              <div style={{ padding: '1.5rem', background: 'rgba(37, 99, 235, 0.05)', borderRadius: '12px', border: '1px solid rgba(37, 99, 235, 0.1)' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>TDEE GOAL</p>
                <h1 style={{ color: 'var(--primary-color)' }}>{Math.round(user?.tdee)} <span style={{ fontSize: '1rem' }}>kcal</span></h1>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Goal based on activity.</p>
              </div>
            </div>

            <div className="card" style={{ marginTop: '1.5rem', background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)', color: 'white' }}>
              <h4>What is BMR & TDEE?</h4>
              <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                BMR (Basal Metabolic Rate) is the calories your body burns to maintain basic life functions. 
                TDEE (Total Daily Energy Expenditure) adds your physical activity to BMR. 
                Staying near TDEE maintains weight; below it loses weight.
              </p>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={20} /> Daily Caloric Balance
            </h3>
            <div style={{ height: '300px', marginBottom: '2rem' }}>
              <Bar 
                data={energyData} 
                options={{ 
                   maintainAspectRatio: false,
                   plugins: { legend: { display: false } },
                   scales: { y: { beginAtZero: true } }
                }} 
              />
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <h4 style={{ marginBottom: '1rem' }}>Comparison Analysis</h4>
              {(() => {
                const diff = stats - user.tdee;
                const status = diff > 50 ? 'Excess' : diff < -50 ? 'Deficit' : 'Balanced';
                const color = status === 'Excess' ? 'var(--danger-color)' : status === 'Deficit' ? 'var(--primary-color)' : 'var(--accent-color)';
                
                return (
                  <div style={{ padding: '1rem', background: `${color}10`, borderRadius: '8px', borderLeft: `4px solid ${color}` }}>
                    <h5 style={{ color }}>{t('status_' + status.toLowerCase())}</h5>
                    <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                      You are currently in a <strong>{Math.abs(Math.round(diff))} kcal</strong> {status.toLowerCase()}. 
                      {status === 'Deficit' && " This is ideal for weight loss."}
                      {status === 'Excess' && " This will contribute to muscle gain or weight increase."}
                      {status === 'Balanced' && " You are maintaining your current weight perfectly."}
                    </p>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EnergyAnalysis;
