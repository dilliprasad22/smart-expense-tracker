import React from 'react';

const COLORS = [
  '#6366f1', // Indigo
  '#10b981', // Emerald
  '#f43f5e', // Rose
  '#3b82f6', // Blue
  '#a855f7', // Purple
  '#eab308', // Yellow
  '#f97316', // Orange
  '#64748b'  // Slate
];

export default function AnalyticsDashboard({ categorySummary = {}, monthlySummary = {} }) {
  
  // Prepare Category Data
  const categories = Object.keys(categorySummary);
  const categoryValues = Object.values(categorySummary);
  const categoryTotal = categoryValues.reduce((sum, val) => sum + val, 0);

  // Prepare Monthly Data
  const months = Object.keys(monthlySummary).sort();
  const monthlyValues = months.map(m => monthlySummary[m]);
  const maxMonthlyVal = monthlyValues.length > 0 ? Math.max(...monthlyValues) : 0;

  // Donut calculations
  let accumulatedPercent = 0;
  const donutRadius = 50;
  const donutCircumference = 2 * Math.PI * donutRadius; // ~314.16

  const categoryData = categories.map((cat, index) => {
    const value = categorySummary[cat];
    const percent = categoryTotal > 0 ? (value / categoryTotal) : 0;
    const strokeDasharray = `${(percent * donutCircumference).toFixed(2)} ${donutCircumference.toFixed(2)}`;
    const strokeDashoffset = (-accumulatedPercent * donutCircumference).toFixed(2);
    accumulatedPercent += percent;
    
    return {
      name: cat,
      value,
      percent,
      strokeDasharray,
      strokeDashoffset,
      color: COLORS[index % COLORS.length]
    };
  });

  return (
    <div className="analytics-section animate-fade-in" style={{ animationDelay: '0.2s' }}>
      {/* Category Breakdown (Donut Chart) */}
      <div className="glass-card">
        <div className="chart-header">
          <h2>Expenses by Category</h2>
          <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))' }}>Category Distribution</span>
        </div>
        
        {categoryTotal === 0 ? (
          <div className="empty-state">
            <p className="empty-state-icon">📊</p>
            <p>No expenses added yet. Start by adding your first expense.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="chart-container">
              <svg width="180" height="180" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r={donutRadius} fill="transparent" stroke="hsl(var(--card-border))" strokeWidth="10" />
                {categoryData.map((data, index) => (
                  <circle
                    key={index}
                    cx="70"
                    cy="70"
                    r={donutRadius}
                    fill="transparent"
                    stroke={data.color}
                    strokeWidth="10"
                    strokeDasharray={data.strokeDasharray}
                    strokeDashoffset={data.strokeDashoffset}
                    transform="rotate(-90 70 70)"
                    strokeLinecap="round"
                    className="donut-segment"
                  />
                ))}
                {/* Center Text */}
                <text x="70" y="68" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="13" fontWeight="bold">
                  Total
                </text>
                <text x="70" y="84" textAnchor="middle" dominantBaseline="middle" fill="hsl(var(--text-secondary))" fontSize="10">
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(categoryTotal)}
                </text>
              </svg>
            </div>
            
            <div className="chart-legend" style={{ width: '100%' }}>
              {categoryData.map((data, index) => (
                <div key={index} className="legend-item">
                  <div className="legend-color" style={{ backgroundColor: data.color }}></div>
                  <span style={{ flex: 1, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                    {data.name}
                  </span>
                  <span style={{ fontWeight: '600', color: 'white' }}>
                    {(data.percent * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Monthly Trend (Bar Chart) */}
      <div className="glass-card">
        <div className="chart-header">
          <h2>Monthly Spending Trend</h2>
          <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))' }}>Spending Over Time</span>
        </div>

        {months.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-icon">📈</p>
            <p>No spending trends available. Add more expenses to view insights.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', height: '220px', justifyContent: 'space-between' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '1.25rem', paddingBottom: '0.5rem', borderBottom: '1px solid hsl(var(--card-border))' }}>
              {months.map((month, index) => {
                const val = monthlySummary[month];
                const heightPercent = maxMonthlyVal > 0 ? (val / maxMonthlyVal) * 100 : 0;
                // Format label key like 2026-06 to Jun
                const dateParts = month.split('-');
                let monthLabel = month;
                if (dateParts.length === 2) {
                  const mVal = parseInt(dateParts[1]);
                  const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                  if (mVal >= 1 && mVal <= 12) {
                    monthLabel = shortMonths[mVal - 1] + " '" + dateParts[0].substring(2);
                  }
                }
                return (
                  <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', position: 'relative' }} title={`${month}: ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val)}`}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'white', position: 'absolute', top: '-1.25rem' }}>
                      {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val)}
                    </div>
                    <div style={{
                      width: '100%',
                      height: `${Math.max(heightPercent, 4)}%`,
                      background: 'linear-gradient(to top, hsl(var(--primary)), #8b5cf6)',
                      borderRadius: '4px 4px 0 0',
                      boxShadow: '0 0 10px hsla(263, 90%, 60%, 0.2)',
                      transition: 'height 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                    }} className="bar-rect">
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', fontWeight: '500', whiteSpace: 'nowrap' }}>
                      {monthLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
