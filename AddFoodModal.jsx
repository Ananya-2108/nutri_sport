import React, { useState, useEffect } from 'react';
import { loadFoodDataset } from '../utils/csvParser';
import { db } from '../utils/localStorageDB';
import { Search, Camera, X, Check, Loader2, Plus, ArrowLeft } from 'lucide-react';

const AddFoodModal = ({ isOpen, onClose, onAdd, userEmail }) => {
  const [foodItems, setFoodItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [view, setView] = useState('search'); // 'search' or 'manual'
  
  const [manualFood, setManualFood] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: ''
  });

  useEffect(() => {
    if (isOpen) {
      loadFoodDataset().then(setFoodItems);
      setView('search');
      setAiResult(null);
      setSearchTerm('');
    }
  }, [isOpen]);

  const filteredItems = foodItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectFood = (food) => {
    const meal = {
      userId: userEmail,
      name: food.name,
      calories: parseFloat(food.calories),
      protein: parseFloat(food.protein) || 0,
      carbs: parseFloat(food.carbs) || 0,
      fat: parseFloat(food.fat) || 0
    };
    db.addMeal(meal);
    onAdd();
    onClose();
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    handleSelectFood(manualFood);
  };

  const generateCalories = () => {
    // Basic estimation logic: 4 per P/C, 9 per F
    const p = parseFloat(manualFood.protein) || 0;
    const c = parseFloat(manualFood.carbs) || 0;
    const f = parseFloat(manualFood.fat) || 0;
    const estimated = (p * 4) + (c * 4) + (f * 9);
    setManualFood({ ...manualFood, calories: estimated.toString() });
  };

  const simulateAI = () => {
    if (!searchTerm && !aiResult) {
      alert("Please type a food name or upload a clear image (simulated).");
      return;
    }
    
    setIsAIAnalyzing(true);
    setAiResult(null);
    
    setTimeout(() => {
      // Improved Mock AI: Actually search the dataset for the search term first
      const term = searchTerm.toLowerCase();
      let found = foodItems.find(f => f.name.toLowerCase().includes(term));
      
      if (!found) {
        // Fallback to random if nothing matches search term
        found = foodItems[Math.floor(Math.random() * foodItems.length)];
      }
      
      setAiResult(found);
      setIsAIAnalyzing(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div style={{ 
      position: 'fixed', inset: 0, zIndex: 1000, 
      background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
    }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '500px', maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>{view === 'search' ? 'Add Food Item' : 'Manual Entry'}</h3>
          <button className="btn btn-outline" style={{ padding: '0.4rem', border: 'none' }} onClick={onClose}><X size={20} /></button>
        </div>

        {view === 'search' ? (
          <>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input 
                  placeholder="Type food name (e.g. Chicken Tandoori)..." 
                  style={{ paddingLeft: '40px' }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="btn btn-primary" onClick={simulateAI} disabled={isAIAnalyzing}>
                {isAIAnalyzing ? <Loader2 className="animate-spin" size={18} /> : <Camera size={18} />}
                <span style={{ marginLeft: '0.5rem' }}>AI Scan</span>
              </button>
            </div>

            <button 
              className="btn btn-outline" 
              style={{ width: '100%', marginBottom: '1.5rem', borderStyle: 'dashed' }}
              onClick={() => setView('manual')}
            >
              <Plus size={16} style={{ marginRight: '0.5rem' }} /> Add Manual Entry
            </button>

            {aiResult && (
              <div className="card animate-fade-in" style={{ background: 'rgba(37, 99, 235, 0.05)', borderColor: 'var(--primary-color)', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--primary-color)', fontWeight: 'bold' }}>AI DETECTED</p>
                    <p style={{ fontWeight: '600' }}>{aiResult.name}</p>
                    <p style={{ fontSize: '0.875rem' }}>{aiResult.calories} kcal</p>
                  </div>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={() => handleSelectFood(aiResult)}>
                    Confirm
                  </button>
                </div>
              </div>
            )}

            <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.5rem' }}>
              {filteredItems.length > 0 ? (
                filteredItems.map(food => (
                  <div 
                    key={food.id} 
                    className="food-item-row"
                    style={{ 
                      padding: '0.75rem', borderRadius: '8px', marginBottom: '0.5rem',
                      border: '1px solid var(--border-color)', cursor: 'pointer',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}
                    onClick={() => handleSelectFood(food)}
                  >
                    <div>
                      <p style={{ fontWeight: '600' }}>{food.name}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Per {food.unit}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>{food.calories} kcal</p>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>No matches found. Try manual entry!</p>
              )}
            </div>
          </>
        ) : (
          <form onSubmit={handleManualSubmit} className="animate-fade-in">
            <button type="button" className="btn btn-outline" onClick={() => setView('search')} style={{ marginBottom: '1rem', padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>
              <ArrowLeft size={14} style={{ marginRight: '0.4rem' }} /> Back to Search
            </button>
            
            <div className="input-group">
              <label>Food Name</label>
              <input 
                placeholder="Enter food name..." 
                value={manualFood.name}
                onChange={(e) => setManualFood({ ...manualFood, name: e.target.value })}
                required
              />
            </div>
            
            <div className="grid grid-3" style={{ gap: '0.5rem' }}>
              <div className="input-group">
                <label>Protein (g)</label>
                <input type="number" value={manualFood.protein} onChange={(e) => setManualFood({ ...manualFood, protein: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Carbs (g)</label>
                <input type="number" value={manualFood.carbs} onChange={(e) => setManualFood({ ...manualFood, carbs: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Fat (g)</label>
                <input type="number" value={manualFood.fat} onChange={(e) => setManualFood({ ...manualFood, fat: e.target.value })} />
              </div>
            </div>

            <div className="input-group" style={{ position: 'relative' }}>
              <label>Calories (kcal)</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="number" value={manualFood.calories} onChange={(e) => setManualFood({ ...manualFood, calories: e.target.value })} required />
                <button type="button" className="btn btn-outline" onClick={generateCalories} style={{ whiteSpace: 'nowrap', fontSize: '0.75rem' }}>
                  Auto Calc
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Add Manual Meal
            </button>
          </form>
        )}
      </div>
      <style>{`
        .food-item-row:hover {
          background: var(--bg-color);
          border-color: var(--primary-color);
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AddFoodModal;
