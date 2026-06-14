import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ExpenseTable from './components/ExpenseTable';
import ExpenseForm from './components/ExpenseForm';
import Login from './components/Login';
import Register from './components/Register';
import api from './api';

export default function App() {
  const navigate = useNavigate();
  
  // Auth state
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // Expense states
  const [expenses, setExpenses] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [categorySummary, setCategorySummary] = useState({});
  const [monthlySummary, setMonthlySummary] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  
  // Modal & Form States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Handle successful login
  const handleLoginSuccess = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
  };

  // Logout handler
  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    navigate('/login');
  }, [navigate]);

  // Handle expired tokens / logout events from interceptor
  useEffect(() => {
    const handleAuthLogout = () => {
      handleLogout();
    };
    window.addEventListener('auth-logout', handleAuthLogout);
    return () => window.removeEventListener('auth-logout', handleAuthLogout);
  }, [handleLogout]);

  // Fetch summaries (aggregates)
  const fetchSummaries = useCallback(async () => {
    if (!token) return;
    try {
      const [totalRes, catRes, monthRes] = await Promise.all([
        api.get('/api/expenses/summary'),
        api.get('/api/expenses/summary/category'),
        api.get('/api/expenses/summary/monthly')
      ]);

      setTotalAmount(totalRes.data.total || 0);
      setCategorySummary(catRes.data || {});
      setMonthlySummary(monthRes.data || {});
    } catch (error) {
      console.error('Error fetching summaries:', error);
    }
  }, [token]);

  // Fetch expenses based on filters
  const fetchExpenses = useCallback(async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      let url = '/api/expenses';
      
      if (startDate && endDate) {
        url = `/api/expenses/date-range?startDate=${startDate}&endDate=${endDate}`;
      } else if (categoryFilter) {
        url = `/api/expenses/category/${categoryFilter}`;
      }

      const res = await api.get(url);
      let data = res.data;
      
      if (startDate && endDate && categoryFilter) {
        data = data.filter(exp => exp.category.toLowerCase() === categoryFilter.toLowerCase());
      }

      setExpenses(data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      setExpenses([]);
    } finally {
      setIsLoading(false);
    }
  }, [token, categoryFilter, startDate, endDate]);

  // Initial load and filter change trigger
  useEffect(() => {
    if (token) {
      fetchExpenses();
    }
  }, [token, fetchExpenses]);

  // Load summaries once on startup
  useEffect(() => {
    if (token) {
      fetchSummaries();
    }
  }, [token, fetchSummaries]);

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('');
    setStartDate('');
    setEndDate('');
  };

  // Add / Edit save handler
  const handleSaveExpense = async (payload) => {
    try {
      const isEdit = !!payload.id;
      const url = isEdit ? `/api/expenses/${payload.id}` : '/api/expenses';

      if (isEdit) {
        await api.put(url, payload);
      } else {
        await api.post(url, payload);
      }

      setIsFormOpen(false);
      setSelectedExpense(null);
      fetchExpenses();
      fetchSummaries();
      return null;
    } catch (error) {
      console.error('Error saving expense:', error);
      if (error.response && error.response.status === 400 && error.response.data.errors) {
        return error.response.data.errors;
      }
      return { global: error.response?.data?.message || 'An unexpected error occurred' };
    }
  };

  // Delete handler
  const handleDeleteExpense = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;
    
    try {
      await api.delete(`/api/expenses/${id}`);
      fetchExpenses();
      fetchSummaries();
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Failed to delete expense');
    }
  };

  const handleEditClick = (expense) => {
    setSelectedExpense(expense);
    setIsFormOpen(true);
  };

  const handleAddClick = () => {
    setSelectedExpense(null);
    setIsFormOpen(true);
  };

  return (
    <Routes>
      <Route 
        path="/login" 
        element={
          token ? <Navigate to="/dashboard" /> : <Login onLoginSuccess={handleLoginSuccess} />
        } 
      />
      <Route 
        path="/register" 
        element={
          token ? <Navigate to="/dashboard" /> : <Register />
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          token ? (
            <div className="app-container">
              <Header onAddClick={handleAddClick} user={user} onLogout={handleLogout} />
              
              <SummaryCards total={totalAmount} count={expenses.length} />
              
              <AnalyticsDashboard 
                categorySummary={categorySummary} 
                monthlySummary={monthlySummary} 
              />

              <ExpenseTable
                expenses={expenses}
                onEdit={handleEditClick}
                onDelete={handleDeleteExpense}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                onClearFilters={handleClearFilters}
              />

              {isFormOpen && (
                <ExpenseForm
                  expense={selectedExpense}
                  onClose={() => setIsFormOpen(false)}
                  onSave={handleSaveExpense}
                />
              )}
            </div>
          ) : (
            <Navigate to="/login" />
          )
        } 
      />
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}
