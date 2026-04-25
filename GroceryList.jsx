import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { ShoppingBasket, Printer, Check, ListChecks } from 'lucide-react';

const GroceryList = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const plan = JSON.parse(localStorage.getItem(`nutrisport_mealplan_${user?.email}`) || '{}');
    const allMeals = [];
    Object.values(plan).forEach(day => {
      Object.values(day).forEach(meal => {
        allMeals.push(meal);
      });
    });

    // Simple parser for groceries
    const categories = {
      "Proteins": ["Chicken", "Salmon", "Turkey", "Eggs", "Yogurt", "Tuna", "Beef", "Tofu"],
      "Carbs/Grains": ["Oatmeal", "Quinoa", "Pasta", "Rice", "Bread", "Tortilla", "Potato"],
      "Produce": ["Berries", "Salad", "Asparagus", "Veggie", "Avocado", "Spinach", "Apple", "Banana"],
      "Pantry": ["Nuts", "Oil", "Spices", "Milk", "Honey"]
    };

    const groceryMap = {};
    allMeals.forEach(meal => {
      Object.entries(categories).forEach(([cat, list]) => {
        list.forEach(keyword => {
          if (meal.toLowerCase().includes(keyword.toLowerCase())) {
            groceryMap[keyword] = (groceryMap[keyword] || 0) + 1;
          }
        });
      });
    });

    const list = Object.entries(categories).map(([name, list]) => ({
      name,
      items: list.filter(k => groceryMap[k]).map(k => ({ name: k, count: groceryMap[k] }))
    })).filter(c => c.items.length > 0);

    setItems(list);
  }, [user]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <Navbar />
      <main className="container animate-fade-in">
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Smart Grocery List</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Items needed for your current weekly meal plan.</p>
          </div>
          <button className="btn btn-outline" onClick={() => window.print()}>
            <Printer size={18} style={{ marginRight: '0.5rem' }} /> Print List
          </button>
        </header>

        <div className="grid grid-2">
          {items.length === 0 ? (
            <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem' }}>
              <ShoppingBasket size={48} style={{ color: 'var(--border-color)', marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-secondary)' }}>No items found. Generate a meal plan first!</p>
            </div>
          ) : (
            items.map(cat => (
              <div key={cat.name} className="card">
                <h4 style={{ marginBottom: '1.25rem', color: 'var(--primary-color)' }}>{cat.name}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {cat.items.map(item => (
                    <label key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                      <input type="checkbox" style={{ width: '18px', height: '18px' }} />
                      <span style={{ flex: 1 }}>{item.name}</span>
                      <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: 'var(--bg-color)', borderRadius: '12px', color: 'var(--text-secondary)' }}>
                        x{item.count} meals
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="card" style={{ marginTop: '2rem', background: 'var(--primary-color)', color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <ListChecks size={24} />
            <div>
              <h4>Shopping Tip</h4>
              <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                Always shop the perimeter of the grocery store first—that's where you'll find fresh produce, meat, and dairy.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GroceryList;
