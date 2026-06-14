import React from 'react';

export default function SummaryCards({ total, count }) {
  const average = count > 0 ? (total / count) : 0;
  
  return (
    <div className="summary-cards-container animate-fade-in" style={{ animationDelay: '0.1s' }}>
      {/* Card 1: Total */}
      <div className="glass-card summary-card">
        <div className="card-icon-wrapper primary">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23"></line>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
          </svg>
        </div>
        <div className="card-info">
          <h3>Total Expenses</h3>
          <p>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(total)}</p>
        </div>
      </div>

      {/* Card 2: Transactions */}
      <div className="glass-card summary-card">
        <div className="card-icon-wrapper success">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        </div>
        <div className="card-info">
          <h3>Expenses Recorded</h3>
          <p>{count}</p>
        </div>
      </div>

      {/* Card 3: Average */}
      <div className="glass-card summary-card">
        <div className="card-icon-wrapper danger">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
        </div>
        <div className="card-info">
          <h3>Average Spending</h3>
          <p>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(average)}</p>
        </div>
      </div>
    </div>
  );
}
