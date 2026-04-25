import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { Sun, Moon, Languages, LogOut, User, LayoutDashboard, Flame, Utensils, Activity, ShieldAlert, Droplets, Calendar, Scale, Bell } from 'lucide-react';
import NotificationCenter from './NotificationCenter';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { lang, toggleLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: t('dashboard'), path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: t('calories'), path: '/energy', icon: <Flame size={18} /> },
    { name: t('meals'), path: '/meals', icon: <Utensils size={18} /> },
    { name: t('workouts'), path: '/workouts', icon: <Activity size={18} /> },
    { name: t('hydration'), path: '/hydration', icon: <Droplets size={18} /> },
    { name: 'Plan', path: '/meal-planner', icon: <Calendar size={18} /> },
    { name: t('body_metrics'), path: '/metrics', icon: <Scale size={18} /> },
    { name: 'Trainer', path: '/trainer', icon: <ShieldAlert size={18} />, adminOnly: true },
  ];

  return (
    <nav className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '1.25rem' }}>
            <Activity />
            NutriSport
          </Link>

          <div style={{ display: 'flex', gap: '1rem' }}>
            {navItems.map(item => (
              (!item.adminOnly || user) && (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: '0.4rem', 
                    textDecoration: 'none', fontSize: '0.875rem', fontWeight: '500',
                    color: location.pathname === item.path ? 'var(--primary-color)' : 'var(--text-secondary)',
                    padding: '0.5rem 0.75rem', borderRadius: '8px',
                    background: location.pathname === item.path ? 'rgba(37, 99, 235, 0.05)' : 'transparent'
                  }}
                >
                  {item.icon}
                  {item.name}
                </Link>
              )
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={toggleDarkMode}>
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => toggleLanguage(lang === 'en' ? 'ta' : 'en')}>
            <Languages size={18} />
          </button>
          
          <NotificationCenter />
          
          <div style={{ width: '1px', height: '24px', background: 'var(--border-color)' }}></div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.8125rem', fontWeight: 'bold' }}>{user?.name}</p>
              <p style={{ fontSize: '0.6875rem', color: 'var(--text-secondary)' }}>{user?.goal}</p>
            </div>
            <div className="avatar" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {user?.name?.[0]}
            </div>
            <button className="btn btn-outline" style={{ padding: '0.5rem', color: 'var(--danger-color)' }} onClick={handleLogout}>
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
