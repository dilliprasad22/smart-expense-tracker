import React, { useState } from 'react';

export default function Header({ onAddClick, user, onLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const initials = user ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';

  return (
    <header className="app-header animate-fade-in" style={{ position: 'relative' }}>
      <div className="logo-container">
        <div className="logo-icon">₹</div>
        <div className="logo-text">
          <h1>Welcome, {user ? user.fullName : 'Guest'} 👋</h1>
          <p>Track your daily spending with ease.</p>
        </div>
      </div>
      <div className="header-actions">
        <button className="btn btn-primary" onClick={onAddClick}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Expense
        </button>

        {user && (
          <div className="profile-container" style={{ position: 'relative' }}>
            <div 
              className="profile-avatar" 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, hsl(var(--primary)), #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                color: 'white',
                cursor: 'pointer',
                boxShadow: '0 0 10px rgba(139, 92, 246, 0.4)',
                userSelect: 'none'
              }}
            >
              {initials}
            </div>

            {dropdownOpen && (
              <div 
                className="glass-card profile-dropdown"
                style={{
                  position: 'absolute',
                  top: '52px',
                  right: '0',
                  width: '240px',
                  padding: '1rem',
                  zIndex: 200,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  border: '1px solid hsl(var(--card-border))',
                  background: 'hsla(var(--card-bg) / 0.95)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <div style={{ borderBottom: '1px solid hsl(var(--card-border))', paddingBottom: '0.5rem', marginBottom: '0.25rem' }}>
                  <div style={{ fontWeight: '700', color: 'white', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={user.fullName}>
                    {user.fullName}
                  </div>
                  <div style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={user.email}>
                    {user.email}
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setDropdownOpen(false);
                    onLogout();
                  }}
                  className="btn btn-secondary" 
                  style={{ 
                    padding: '0.5rem 1rem', 
                    fontSize: '0.8rem', 
                    width: '100%', 
                    background: 'rgba(244, 63, 94, 0.1)', 
                    borderColor: 'rgba(244, 63, 94, 0.3)',
                    color: '#f43f5e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
