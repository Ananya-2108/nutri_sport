import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { db } from '../utils/localStorageDB';
import { Calendar, RefreshCw, ShoppingCart, Check, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MealPlanner = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plan, setPlan] = useState({});
  const [loading, setLoading] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const meals = ['Breakfast', 'Lunch', 'Dinner'];

  useEffect(() => {
    const savedPlan = localStorage.getItem(`nutrisport_mealplan_${user?.email}`);
    if (savedPlan) {
      setPlan(JSON.parse(savedPlan));
    } else {
      generatePlan();
    }
  }, [user]);

  const generatePlan = () => {
    setLoading(true);
    setTimeout(() => {
      const newPlan = {};
      const options = [
        { name: "Oatmeal with Berries", calories: 350 },
        { name: "Grilled Chicken Salad", calories: 450 },
        { name: "Salmon with Quinoa", calories: 550 },
        { name: "Greek Yogurt & Nuts", calories: 300 },
        { name: "Pasta Primavera", calories: 500 },
        { name: "Scrambled Eggs on Toast", calories: 400 },
        { name: "Turkey Wrap", calories: 380 }
      ];

      days.forEach(day => {
        newPlan[day] = {};
        meals.forEach(meal => {
          newPlan[day][meal] = options[Math.floor(Math.random() * options.length)].name;
        });
      });

      setPlan(newPlan);
      localStorage.setItem(`nutrisport_mealplan_${user?.email}`, JSON.stringify(newPlan));
      setLoading(false);
    }, 1000);
  };

  const updateMeal = (day, meal, value) => {
    const newPlan = { ...plan, [day]: { ...plan[day], [meal]: value } };
    setPlan(newPlan);
    localStorage.setItem(`nutrisport_mealplan_${user?.email}`, JSON.stringify(newPlan));
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Weekly Meal Planner</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Automated nutrition schedules aligned with your goals.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-outline" onClick={generatePlan} disabled={loading}>
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} style={{ marginRight: '0.5rem' }} /> Regenerate
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/grocery')}>
              <ShoppingCart size={18} style={{ marginRight: '0.5rem' }} /> Grocery List
            </button>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {days.map(day => (
            <div key={day} className="card">
              <h4 style={{ marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', color: 'var(--primary-color)' }}>
                {day}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {meals.map(meal => (
                  <div key={meal}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{meal.toUpperCase()}</p>
                    <input 
                      type="text" 
                      value={plan[day]?.[meal] || ''} 
                      onChange={(e) => updateMeal(day, meal, e.target.value)}
                      style={{ fontSize: '0.9375rem', padding: '0.5rem 0' }}
                      className="transparent-input"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <style>{`
        .transparent-input {
          background: transparent;
          border: none;
          border-bottom: 1px dashed var(--border-color);
          border-radius: 0;
          padding: 0;
        }
        .transparent-input:focus {
          border-bottom-color: var(--primary-color);
          box-shadow: none;
        }
      `}</style>
    </div>
  );
};

export default MealPlanner;
