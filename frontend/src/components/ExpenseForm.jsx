import React, { useState, useEffect } from 'react';

export default function ExpenseForm({ expense = null, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [expenseDate, setExpenseDate] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (expense) {
      setTitle(expense.title || '');
      setAmount(expense.amount || '');
      setCategory(expense.category || '');
      setDescription(expense.description || '');
      setExpenseDate(expense.expenseDate || '');
    } else {
      setTitle('');
      setAmount('');
      setCategory('');
      setDescription('');
      // Default to today's date
      const today = new Date().toISOString().split('T')[0];
      setExpenseDate(today);
    }
  }, [expense]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Client-side quick checks
    const localErrors = {};
    if (!title.trim()) {
      localErrors.title = 'Expense title should not be blank';
    }
    if (!amount || parseFloat(amount) <= 0) {
      localErrors.amount = 'Amount must be greater than zero';
    }
    if (!category) {
      localErrors.category = 'Category should not be empty';
    }
    if (!expenseDate) {
      localErrors.expenseDate = 'Expense date cannot be null';
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    const payload = {
      title: title.trim(),
      amount: parseFloat(amount),
      category,
      description: description.trim(),
      expenseDate
    };

    if (expense?.id) {
      payload.id = expense.id;
    }

    // Call save handler
    const serverErrors = await onSave(payload);
    if (serverErrors) {
      setErrors(serverErrors);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="glass-card modal-content">
        <div className="modal-header">
          <h2>{expense ? 'Edit Expense' : 'Add Expense'}</h2>
          <button className="btn-icon" onClick={onClose} title="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-control"
              placeholder="e.g. Office Coffee Machine"
            />
            {errors.title && <span className="error-msg">{errors.title}</span>}
          </div>

          <div className="form-row">
            {/* Amount */}
            <div className="form-group">
              <label htmlFor="amount">Amount (₹)</label>
              <input
                type="number"
                step="0.01"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="form-control"
                placeholder="0.00"
              />
              {errors.amount && <span className="error-msg">{errors.amount}</span>}
            </div>

            {/* Category */}
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="form-control"
              >
                <option value="">Select Category</option>
                <option value="Food">Food</option>
                <option value="Utilities">Utilities</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Transportation">Transportation</option>
                <option value="Health">Health</option>
                <option value="Shopping">Shopping</option>
                <option value="Education">Education</option>
                <option value="Miscellaneous">Miscellaneous</option>
              </select>
              {errors.category && <span className="error-msg">{errors.category}</span>}
            </div>
          </div>

          {/* Date */}
          <div className="form-group">
            <label htmlFor="expenseDate">Expense Date</label>
            <input
              type="date"
              id="expenseDate"
              value={expenseDate}
              onChange={(e) => setExpenseDate(e.target.value)}
              className="form-control"
            />
            {errors.expenseDate && <span className="error-msg">{errors.expenseDate}</span>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description (Optional)</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-control"
              rows="3"
              placeholder="Provide a brief context..."
            ></textarea>
            {errors.description && <span className="error-msg">{errors.description}</span>}
          </div>

          {/* Actions */}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
