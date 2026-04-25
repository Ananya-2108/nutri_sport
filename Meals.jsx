import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../utils/localStorageDB';
import AddFoodModal from '../components/AddFoodModal';
import { Utensils, Plus, X, AlertCircle } from 'lucide-react';

const Meals = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [meals, setMeals] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadMeals = () => {
    if (user) {
      const today = new Date().toISOString().split('T')[0];
      const items = db.getLogs(db.KEYS.MEALS, user.email).filter(m => m.timestamp.split('T')[0] === today);
      setMeals(items);
    }
  };

  useEffect(() => {
    loadMeals();
  }, [user]);

  const handleDeleteMeal = (id) => {
    if (window.confirm("Delete this meal log?")) {
      db.deleteMeal(id);
      loadMeals();
    }
  };

  const totalCalories = meals.reduce((acc, m) => acc + m.calories, 0);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Nutrition & Meal Logs</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Track every calorie and macronutrient.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} style={{ marginRight: '0.5rem' }} /> Add Meal
          </button>
        </header>

        <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>CONSUMED</p>
            <h2 style={{ color: 'var(--primary-color)' }}>{totalCalories} <span style={{ fontSize: '1rem' }}>kcal</span></h2>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>TARGET</p>
            <h2>{Math.round(user?.tdee)} <span style={{ fontSize: '1rem' }}>kcal</span></h2>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>REMAINING</p>
            <h2 style={{ color: 'var(--accent-color)' }}>{Math.max(0, Math.round(user?.tdee - totalCalories))} <span style={{ fontSize: '1rem' }}>kcal</span></h2>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Utensils size={20} /> Today's Meals
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {meals.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>No meals logged yet today. Start tracking!</p>
            ) : (
              meals.map((meal, i) => (
                <div key={meal.id || i} className="meal-card" style={{ 
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '1rem', borderRadius: '12px', background: 'var(--bg-color)',
                  border: '1px solid var(--border-color)', position: 'relative'
                }}>
                  <button 
                    onClick={() => handleDeleteMeal(meal.id)}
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
                    <h4 style={{ fontWeight: '600' }}>{meal.name}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fat}g
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>{meal.calories} kcal</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{new Date(meal.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <AddFoodModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onAdd={loadMeals} 
          userEmail={user?.email} 
        />
      </main>
    </div>
  );
};

export default Meals;
