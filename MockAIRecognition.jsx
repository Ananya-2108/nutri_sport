import React, { useState } from 'react';
import { Camera, Scan, Check, AlertCircle, Loader2 } from 'lucide-react';

const MockAIRecognition = ({ onDetect }) => {
  const [scanning, setScanning] = useState(false);
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      simulateScan();
    }
  };

  const simulateScan = () => {
    setScanning(true);
    setResult(null);
    setTimeout(() => {
      setScanning(false);
      const mockResults = [
        { name: "Grilled Chicken Salad", calories: 350, protein: 35, carbs: 12, fat: 15 },
        { name: "Avocado Toast", calories: 280, protein: 8, carbs: 24, fat: 18 },
        { name: "Salmon with Asparagus", calories: 420, protein: 40, carbs: 8, fat: 26 },
        { name: "Lentil Soup", calories: 220, protein: 14, carbs: 32, fat: 4 }
      ];
      const random = mockResults[Math.floor(Math.random() * mockResults.length)];
      setResult(random);
    }, 2500);
  };

  return (
    <div className="card" style={{ border: '2px dashed var(--border-color)', background: 'var(--bg-color)', textAlign: 'center', padding: '2rem' }}>
      {!image ? (
        <label style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1.5rem', background: 'var(--primary-color)', color: 'white', borderRadius: '50%' }}>
            <Camera size={32} />
          </div>
          <div>
            <h4>AI Food Recognition</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Upload or take a photo to identify nutrients</p>
          </div>
          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleUpload} />
        </label>
      ) : (
        <div style={{ position: 'relative' }}>
          <img src={image} alt="Food" style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1.5rem' }} />
          
          {scanning && (
            <div style={{ 
              position: 'absolute', inset: 0, 
              background: 'rgba(0,0,0,0.4)', borderRadius: '12px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              color: 'white'
            }}>
              <Loader2 className="animate-spin" size={48} />
              <p style={{ marginTop: '1rem', fontWeight: 'bold', letterSpacing: '1px' }}>AI SCANNING...</p>
              <div style={{ 
                position: 'absolute', top: 0, left: 0, width: '100%', height: '4px',
                background: 'var(--primary-color)', boxShadow: '0 0 15px var(--primary-color)',
                animation: 'scan-move 1.5s infinite linear'
              }} />
            </div>
          )}

          {!scanning && result && (
            <div className="animate-fade-in" style={{ padding: '1.5rem', background: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--accent-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                <Check size={20} /> <span style={{ fontWeight: 'bold' }}>DETECTION SUCCESSFUL</span>
              </div>
              <h3 style={{ marginBottom: '1rem' }}>{result.name}</h3>
              <div className="grid grid-3" style={{ gap: '0.5rem' }}>
                <div style={{ padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Calories</p>
                  <strong>{result.calories}</strong>
                </div>
                <div style={{ padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Protein</p>
                  <strong>{result.protein}g</strong>
                </div>
                <div style={{ padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Fat</p>
                  <strong>{result.fat}g</strong>
                </div>
              </div>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '1.5rem', background: 'var(--accent-color)' }}
                onClick={() => onDetect(result)}
              >
                Add to Daily Log
              </button>
              <button 
                className="btn btn-outline" 
                style={{ width: '100%', marginTop: '0.5rem', border: 'none' }}
                onClick={() => { setImage(null); setResult(null); }}
              >
                Try Another
              </button>
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes scan-move {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
};

export default MockAIRecognition;
