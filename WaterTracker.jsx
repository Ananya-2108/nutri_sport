import React from 'react';
import { Droplets, Plus, Minus } from 'lucide-react';

const WaterTracker = ({ intake, onUpdate, target = 8 }) => {
  const percentage = Math.min((intake / target) * 100, 100);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Droplets size={20} color="#3b82f6" /> Hydration Tracker
        </h4>
        <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>
          {intake} / {target} Glasses
        </span>
      </div>

      <div style={{ position: 'relative', height: '12px', background: 'var(--bg-color)', borderRadius: '6px', marginBottom: '1.5rem', overflow: 'hidden' }}>
        <div style={{ 
          position: 'absolute', top: 0, left: 0, height: '100%', 
          width: `${percentage}%`, background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
          transition: 'width 0.5s ease-out'
        }} />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
        {[...Array(target)].map((_, i) => (
          <div key={i} style={{ 
            width: '32px', height: '40px', 
            borderRadius: '6px 6px 12px 12px',
            border: `2px solid ${i < intake ? '#3b82f6' : 'var(--border-color)'}`,
            background: i < intake ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}>
            <Droplets size={14} color={i < intake ? '#3b82f6' : 'var(--text-secondary)'} />
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button 
          className="btn btn-outline" 
          style={{ flex: 1 }} 
          onClick={() => onUpdate(Math.max(0, intake - 1))}
        >
          <Minus size={18} />
        </button>
        <button 
          className="btn btn-primary" 
          style={{ flex: 1, background: '#3b82f6' }} 
          onClick={() => onUpdate(intake + 1)}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
};

export default WaterTracker;
