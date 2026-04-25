import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../utils/localStorageDB';
import AddWorkoutModal from '../components/AddWorkoutModal';
import { Activity, Plus, Zap, Trophy, X, AlertCircle } from 'lucide-react';

const Workouts = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [workouts, setWorkouts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadWorkouts = () => {
    if (user) {
      const today = new Date().toISOString().split('T')[0];
      const items = db.getLogs(db.KEYS.WORKOUTS, user.email).filter(w => w.timestamp.split('T')[0] === today);
      setWorkouts(items);
    }
  };

  useEffect(() => {
    loadWorkouts();
  }, [user]);

  const handleDeleteWorkout = (id) => {
    if (window.confirm("Delete this workout log?")) {
      db.deleteWorkout(id);
      loadWorkouts();
    }
  };

  const totalBurned = workouts.reduce((acc, w) => acc + w.caloriesBurned, 0);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Activity & Fitness</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Log your sessions and monitor active calories.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} style={{ marginRight: '0.5rem' }} /> Add Workout
          </button>
        </header>

        <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '12px' }}>
              <Zap size={32} />
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>TOTAL BURNED</p>
              <h1 style={{ color: '#ef4444' }}>{Math.round(totalBurned)} <span style={{ fontSize: '1rem' }}>kcal</span></h1>
            </div>
          </div>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-color)', borderRadius: '12px' }}>
              <Trophy size={32} />
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>SESSIONS</p>
              <h1 style={{ color: 'var(--accent-color)' }}>{workouts.length} <span style={{ fontSize: '1rem' }}>Today</span></h1>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} /> Workout History
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {workouts.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>No workouts logged today. Get moving!</p>
            ) : (
              workouts.map((w, i) => (
                <div key={w.id || i} style={{ 
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '1rem', borderRadius: '12px', background: 'var(--bg-color)',
                  border: '1px solid var(--border-color)', position: 'relative'
                }}>
                  <button 
                    onClick={() => handleDeleteWorkout(w.id)}
                    title={t('wrong_entry')}
                    style={{ 
                      position: 'absolute', top: '-8px', right: '-8px', 
                      background: 'var(--danger-color)', color: 'white',
                      border: 'none', borderRadius: '50%', width: '24px', height: '24px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', zIndex: 1, boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  >
                    <X size={14} />
                  </button>
                  <div>
                    <h4 style={{ fontWeight: '600' }}>{w.name}</h4>
                    {w.duration && <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Duration: {w.duration} minutes</p>}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#ef4444' }}>-{w.caloriesBurned} kcal</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{new Date(w.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <AddWorkoutModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onAdd={loadWorkouts} 
          userEmail={user?.email} 
        />
      </main>
    </div>
  );
};

export default Workouts;
