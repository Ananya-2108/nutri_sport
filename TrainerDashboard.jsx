import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { db } from '../utils/localStorageDB';
import { calculatePerformanceScore } from '../utils/nutritionEngine';
import TrainerView from '../components/TrainerView';
import { X, Send } from 'lucide-react';

const TrainerDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      const today = new Date().toISOString().split('T')[0];
      const meals = db.getLogs(db.KEYS.MEALS, user.email).filter(m => m.timestamp.split('T')[0] === today);
      const workouts = db.getLogs(db.KEYS.WORKOUTS, user.email).filter(w => w.timestamp.split('T')[0] === today);
      
      const stats = meals.reduce((acc, m) => ({
        calories: acc.calories + m.calories,
        protein: acc.protein + m.protein,
        carbs: acc.carbs + m.carbs,
        fat: acc.fat + m.fat
      }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

      const score = calculatePerformanceScore({
        waterIntake: db.getTodayHydration(user.email),
        caloriesConsumed: stats.calories,
        targetCalories: user.tdee,
        proteinConsumed: stats.protein,
        targetProtein: user.targetMacros.protein
      });

      setData({ stats, meals, workouts, score });
    }
  }, [user]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    alert(`Message sent to ${user.name}: "${message}"`);
    setMessage('');
    setIsContactOpen(false);
  };

  if (!data) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: 'var(--danger-color)' }}>Trainer Administrative Panel</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Advanced intervention and performance monitoring.</p>
        </header>

        <TrainerView 
          user={user} 
          stats={data.stats} 
          meals={data.meals} 
          workouts={data.workouts} 
          performanceScore={data.score}
          onContact={() => setIsContactOpen(true)}
        />

        {isContactOpen && (
          <div style={{ 
            position: 'fixed', inset: 0, zIndex: 2000, 
            background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
          }}>
            <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '400px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Contact User</h3>
                <button className="btn btn-outline" style={{ border: 'none' }} onClick={() => setIsContactOpen(false)}><X size={20} /></button>
              </div>
              <form onSubmit={handleSendMessage}>
                <div className="input-group">
                  <label>Message to {user.name}</label>
                  <textarea 
                    rows="4" 
                    placeholder="Provide coaching feedback..." 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)' }}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', background: 'var(--danger-color)' }}>
                  <Send size={18} style={{ marginRight: '0.5rem' }} /> Send Feedback
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default TrainerDashboard;
