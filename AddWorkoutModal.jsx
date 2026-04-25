import React, { useState } from 'react';
import { db } from '../utils/localStorageDB';
import { X, Plus, ArrowLeft, Activity, Search, Clock } from 'lucide-react';
import { workoutDataset } from '../data/workout_dataset';

const AddWorkoutModal = ({ isOpen, onClose, onAdd, userEmail }) => {
  const [view, setView] = useState('list'); // 'list' or 'manual'
  const [duration, setDuration] = useState('30');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [manualWorkout, setManualWorkout] = useState({
    name: '',
    caloriesBurned: ''
  });

  if (!isOpen) return null;

  const handleAddWorkout = (workout) => {
    let burned = parseFloat(workout.caloriesPerMin || workout.caloriesBurned);
    const isPerMin = !!workout.caloriesPerMin;
    
    if (isPerMin) {
      burned = burned * parseFloat(duration);
    }
    
    const log = {
      userId: userEmail,
      name: workout.name,
      caloriesBurned: burned,
      duration: isPerMin ? duration : (workout.duration || null)
    };
    
    db.addWorkout(log);
    onAdd();
    onClose();
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    handleAddWorkout({ ...manualWorkout, caloriesBurned: manualWorkout.caloriesBurned });
  };

  const filteredWorkouts = workoutDataset.filter(w => 
    w.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ 
      position: 'fixed', inset: 0, zIndex: 1000, 
      background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
    }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '500px', maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>{view === 'list' ? 'Add Workout' : 'Manual Workout'}</h3>
          <button className="btn btn-outline" style={{ padding: '0.4rem', border: 'none' }} onClick={onClose}><X size={20} /></button>
        </div>

        {view === 'list' ? (
          <>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ position: 'relative', flex: 1, marginBottom: '1rem' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input 
                  placeholder="Search workouts..." 
                  style={{ paddingLeft: '40px' }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="input-group">
                <label>Duration (minutes)</label>
                <input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} />
              </div>
            </div>

            <button 
              className="btn btn-outline" 
              style={{ width: '100%', marginBottom: '1.5rem', borderStyle: 'dashed' }}
              onClick={() => setView('manual')}
            >
              <Plus size={16} style={{ marginRight: '0.5rem' }} /> Custom Manual Entry
            </button>

            <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.5rem' }}>
              {filteredWorkouts.map((w, i) => (
                <div 
                  key={i} 
                  className="workout-item-row"
                  style={{ 
                    padding: '0.75rem', borderRadius: '8px', marginBottom: '0.5rem',
                    border: '1px solid var(--border-color)', cursor: 'pointer',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}
                  onClick={() => handleAddWorkout(w)}
                >
                  <div>
                    <p style={{ fontWeight: '600' }}>{w.name}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {w.caloriesPerMin ? `${w.caloriesPerMin} kcal/min` : 'Custom Activity'} • {w.category}
                    </p>
                  </div>
                  <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>Add</button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={handleManualSubmit} className="animate-fade-in">
            <button type="button" className="btn btn-outline" onClick={() => setView('list')} style={{ marginBottom: '1rem', padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>
              <ArrowLeft size={14} style={{ marginRight: '0.4rem' }} /> Back to Presets
            </button>
            
            <div className="input-group">
              <label>Workout Activity</label>
              <input 
                placeholder="e.g. Cricket, Boxing..." 
                value={manualWorkout.name}
                onChange={(e) => setManualWorkout({ ...manualWorkout, name: e.target.value })}
                required
              />
            </div>

            <div className="input-group">
              <label>Calories Burned (Total)</label>
              <input 
                type="number" 
                placeholder="e.g. 250" 
                value={manualWorkout.caloriesBurned}
                onChange={(e) => setManualWorkout({ ...manualWorkout, caloriesBurned: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Log Manual Workout
            </button>
          </form>
        )}
      </div>
      <style>{`
        .workout-item-row:hover {
          background: var(--bg-color);
          border-color: var(--primary-color);
        }
      `}</style>
    </div>
  );
};

export default AddWorkoutModal;
