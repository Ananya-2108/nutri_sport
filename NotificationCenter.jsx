import React, { useState, useEffect } from 'react';
import { Bell, X, CheckCircle, Info, AlertTriangle } from 'lucide-react';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Simulate periodic reminders
    const reminders = [
      { id: 1, title: "Hydration Alert", message: "Time to drink a glass of water!", type: "info", time: "Now" },
      { id: 2, title: "Meal Prep", message: "Don't forget to log your lunch.", type: "warning", time: "2h ago" },
      { id: 3, title: "Goal Achieved", message: "You reached your protein target!", type: "success", time: "5h ago" }
    ];
    setNotifications(reminders);
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle size={16} color="var(--accent-color)" />;
      case 'warning': return <AlertTriangle size={16} color="var(--warning-color)" />;
      default: return <Info size={16} color="var(--primary-color)" />;
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <button 
        className="btn btn-outline" 
        style={{ padding: '0.5rem', position: 'relative' }} 
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell size={18} />
        {notifications.length > 0 && (
          <span style={{ 
            position: 'absolute', top: '-5px', right: '-5px', 
            background: 'var(--danger-color)', color: 'white', 
            fontSize: '0.625rem', padding: '2px 5px', borderRadius: '50%',
            fontWeight: 'bold'
          }}>
            {notifications.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="card animate-fade-in" style={{ 
          position: 'absolute', top: '100%', right: 0, marginTop: '1rem',
          width: '300px', zIndex: 1000, padding: '1rem',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)', border: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h5 style={{ fontWeight: 'bold' }}>Notifications</h5>
            <button className="btn btn-outline" style={{ border: 'none', padding: '0.25rem' }} onClick={() => setIsOpen(false)}><X size={14} /></button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {notifications.map(n => (
              <div key={n.id} style={{ display: 'flex', gap: '0.75rem', padding: '0.5rem', borderRadius: '8px', background: 'var(--bg-color)', border: '1px solid var(--border-color)' }}>
                <div style={{ marginTop: '0.25rem' }}>{getIcon(n.type)}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 'bold' }}>{n.title}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{n.message}</p>
                  <p style={{ fontSize: '0.625rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{n.time}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem', fontSize: '0.75rem', padding: '0.5rem' }}
            onClick={() => setNotifications([])}
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;
