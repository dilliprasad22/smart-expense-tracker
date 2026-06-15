import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleValidation = () => {
    const localErrors = {};
    if (!fullName.trim()) {
      localErrors.fullName = 'Full Name is required';
    }

    if (!email) {
      localErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      localErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      localErrors.password = 'Password is required';
    } else if (password.length < 6) {
      localErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      localErrors.confirmPassword = 'Confirm Password is required';
    } else if (password !== confirmPassword) {
      localErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!handleValidation()) return;

    setIsLoading(true);
    try {
      await api.post('/api/auth/register', {
        fullName: fullName.trim(),
        email,
        password
      });
      // Redirect to login page on success
      navigate('/login', { state: { successMessage: 'Registration successful! Please login.' } });
    } catch (error) {
      console.error('Registration failed:', error);
      if (error.response && error.response.data && error.response.data.message) {
        setErrors({ global: error.response.data.message });
      } else if (error.request) {
        setErrors({ global: 'Unable to connect to the backend server. Please verify the backend is running on port 8081.' });
      } else {
        setErrors({ global: 'Registration failed. Please try again.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" style={{ background: 'hsl(var(--bg-color))' }}>
      <div className="glass-card modal-content" style={{ animationDelay: '0s', maxWidth: '560px' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div className="logo-icon" style={{ margin: '0 auto 1rem', width: '50px', height: '50px', fontSize: '1.5rem' }}>₹</div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.25rem', color: 'white' }}>Create Your Account</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>Start tracking your expenses smartly.</p>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {errors.global && (
            <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid hsl(var(--danger))', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'hsl(var(--danger))', fontSize: '0.85rem', textAlign: 'center' }}>
              {errors.global}
            </div>
          )}

          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="form-control"
              placeholder="e.g. Dilli Royal"
            />
            {errors.fullName && <span className="error-msg">{errors.fullName}</span>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              placeholder="e.g. dilli@example.com"
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-row">
            {/* Password */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                placeholder="Min 6 chars"
              />
              {errors.password && <span className="error-msg">{errors.password}</span>}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="form-control"
                placeholder="Re-enter password"
              />
              {errors.confirmPassword && <span className="error-msg">{errors.confirmPassword}</span>}
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="btn btn-primary" style={{ marginTop: '0.5rem', width: '100%' }}>
            {isLoading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'hsl(var(--text-secondary))' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'hsl(var(--primary))', fontWeight: '600', textDecoration: 'none' }}>
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}
