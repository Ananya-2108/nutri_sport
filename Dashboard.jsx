import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../utils/localStorageDB';
import { calculatePerformanceScore } from '../utils/nutritionEngine';
import { getSuggestions } from '../utils/suggestionsEngine';
import { getGamificationData } from '../utils/gamification';
import { generatePDFReport } from '../utils/reportGenerator';
import { 
  Flame, Droplets, Trophy, Activity, 
  Utensils, ChevronRight, TrendingUp,
  Download, Award, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import WaterTracker from '../components/WaterTracker';
import { Scale } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [stats, setStats] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  const [hydration, setHydration] = useState(0);

  useEffect(() => {
    if (user) {
      const today = new Date().toISOString().split('T')[0];
      const meals = db.getLogs(db.KEYS.MEALS, user.email).filter(m => m.timestamp.split('T')[0] === today);
      const totals = meals.reduce((acc, m) => ({
        calories: acc.calories + m.calories,
        protein: acc.protein + m.protein,
        carbs: acc.carbs + m.carbs,
        fat: acc.fat + m.fat
      }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
      setStats(totals);
      setHydration(db.getTodayHydration(user.email));
    }
  }, [user]);

  const performanceScore = calculatePerformanceScore({
    waterIntake: hydration,
    caloriesConsumed: stats.calories,
    targetCalories: user?.tdee || 2000,
    proteinConsumed: stats.protein,
    targetProtein: user?.targetMacros?.protein || 150
  });

  const suggestions = getSuggestions(user, { ...stats, hydration });
  const { streak, badges } = getGamificationData(user?.email);

  const macroData = {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [{
      data: [stats.protein, stats.carbs, stats.fat],
      backgroundColor: ['#7c3aed', '#2563eb', '#10b981'],
      borderWidth: 0,
    }]
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>{t('welcome_back')}, {user?.name.split(' ')[0]}!</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('fitness_overview')}</p>
          </div>
          <button className="btn btn-primary" onClick={() => generatePDFReport(user, [], { ...stats, score: performanceScore })}>
            <Download size={18} style={{ marginRight: '0.5rem' }} /> {t('report')}
          </button>
        </header>

        <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
          <Link to="/meals" className="card hover-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(37,99,235,0.1)', color: 'var(--primary-color)', borderRadius: '12px' }}><Utensils /></div>
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>{t('calories').toUpperCase()}</p>
                <h3>{stats.calories} / {Math.round(user?.tdee)}</h3>
              </div>
            </div>
          </Link>
          <Link to="/energy" className="card hover-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderRadius: '12px' }}><Flame /></div>
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>{t('bmr_energy')}</p>
                <h3>{Math.round(user?.bmr)} kcal</h3>
              </div>
            </div>
          </Link>
          <Link to="/metrics" className="card hover-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(16,185,129,0.1)', color: 'var(--accent-color)', borderRadius: '12px' }}><Scale /></div>
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>{t('weight').toUpperCase()}</p>
                <h3>{user?.weight} kg</h3>
              </div>
            </div>
          </Link>
        </div>

        <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
          <WaterTracker 
            intake={hydration} 
            onUpdate={(val) => {
              setHydration(val);
              db.updateHydration(user.email, val);
            }} 
          />
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h4><TrendingUp size={18} /> {t('nutrition_hub')}</h4>
              <Link to="/meals" style={{ fontSize: '0.875rem', color: 'var(--primary-color)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                {t('view_logs')} <ArrowRight size={14} />
              </Link>
            </div>
            <div style={{ height: '200px', display: 'flex', justifyContent: 'center' }}>
              <Doughnut data={macroData} options={{ maintainAspectRatio: false }} />
            </div>
          </div>

          <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)', color: 'white' }}>
            <h4><Activity size={18} /> {t('smart_insights')}</h4>
            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {suggestions.slice(0, 3).map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.75rem' }}>
                  <ChevronRight size={16} />
                  <p style={{ fontSize: '0.9375rem' }}>{s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h4><Award size={18} /> {t('achievements')}</h4>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <p style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>{t('streak')}: 🔥 {streak} {t('days')}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {badges.map(badge => (
              <div key={badge.id} style={{ textAlign: 'center', padding: '1rem', background: 'var(--bg-color)', borderRadius: '12px', flex: 1, border: '1px solid var(--border-color)' }}>
                <p style={{ fontSize: '1.5rem' }}>{badge.icon}</p>
                <p style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{badge.name}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <style>{`
        .hover-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary-color);
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
