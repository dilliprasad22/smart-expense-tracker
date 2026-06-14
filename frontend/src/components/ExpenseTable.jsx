import React from 'react';

export default function ExpenseTable({
  expenses = [],
  onEdit,
  onDelete,
  searchTerm,
  setSearchTerm,
  categoryFilter,
  setCategoryFilter,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onClearFilters
}) {
  
  // Client-side title filtering on top of current API state
  const filteredExpenses = expenses.filter(exp => 
    exp.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryClass = (category = '') => {
    const cat = category.toLowerCase();
    if (cat === 'food') return 'category-tag food';
    if (cat === 'utilities') return 'category-tag utilities';
    if (cat === 'entertainment') return 'category-tag entertainment';
    return 'category-tag default';
  };

  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <div className="filter-toolbar">
        {/* Left Side: Search & Category */}
        <div className="filter-inputs">
          <div className="input-group">
            <label className="input-label">Search</label>
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-control"
              style={{ width: '200px' }}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="form-control"
              style={{ minWidth: '150px' }}
            >
              <option value="">All Categories</option>
              <option value="Food">Food</option>
              <option value="Utilities">Utilities</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Transportation">Transportation</option>
              <option value="Health">Health</option>
              <option value="Shopping">Shopping</option>
              <option value="Education">Education</option>
              <option value="Miscellaneous">Miscellaneous</option>
            </select>
          </div>
        </div>

        {/* Right Side: Date Range */}
        <div className="filter-inputs">
          <div className="input-group">
            <label className="input-label">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="form-control"
            />
          </div>

          <div className="input-group">
            <label className="input-label">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="form-control"
            />
          </div>

          <div className="input-group" style={{ justifyContent: 'flex-end', height: '100%' }}>
            {(categoryFilter || startDate || endDate || searchTerm) && (
              <button onClick={onClearFilters} className="btn btn-secondary" style={{ padding: '0.55rem 1rem', fontSize: '0.8rem' }}>
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="table-wrapper">
        {filteredExpenses.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-icon">📋</p>
            <p>No expenses found. Click "Add Expense" to start tracking!</p>
          </div>
        ) : (
          <table className="expense-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Description</th>
                <th>Date</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th style={{ textAlign: 'center', width: '100px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((exp) => (
                <tr key={exp.id}>
                  <td style={{ fontWeight: '500', color: 'white' }}>{exp.title}</td>
                  <td>
                    <span className={getCategoryClass(exp.category)}>
                      {exp.category}
                    </span>
                  </td>
                  <td style={{ color: 'hsl(var(--text-secondary))', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {exp.description || '—'}
                  </td>
                  <td>{exp.expenseDate}</td>
                  <td style={{ textAlign: 'right', fontWeight: '700', color: 'hsl(var(--text-primary))' }}>
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(exp.amount)}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <div className="actions-cell" style={{ justifyContent: 'center' }}>
                      {/* Edit Button */}
                      <button className="btn-icon" onClick={() => onEdit(exp)} title="Edit Expense">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                          <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                      </button>
                      
                      {/* Delete Button */}
                      <button className="btn-icon delete" onClick={() => onDelete(exp.id)} title="Delete Expense">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          <line x1="10" y1="11" x2="10" y2="17"></line>
                          <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
