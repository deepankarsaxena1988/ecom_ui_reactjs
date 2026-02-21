import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login Data:', formData);
    alert('Login successful! (Simulated)');
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-5 col-lg-4">
          <div className="card border-0 shadow-lg">
            <div className="card-body p-4 p-lg-5">
              <div className="text-center mb-4">
                <i className="bi bi-person-circle text-primary" style={{ fontSize: '3.5rem' }}></i>
                <h2 className="fw-bold mt-3">Welcome Back</h2>
                <p className="text-muted small">Enter your credentials to access your account</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope text-muted"></i></span>
                    <input 
                      type="email" 
                      name="email"
                      className="form-control bg-light border-start-0 shadow-none" 
                      placeholder="name@example.com" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold small">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-lock text-muted"></i></span>
                    <input 
                      type="password" 
                      name="password"
                      className="form-control bg-light border-start-0 shadow-none" 
                      placeholder="••••••••" 
                      value={formData.password}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    <input 
                      type="checkbox" 
                      name="rememberMe"
                      className="form-check-input shadow-none" 
                      id="rememberCheck" 
                      checked={formData.rememberMe}
                      onChange={handleChange}
                    />
                    <label className="form-check-label small text-muted" htmlFor="rememberCheck">
                      Remember me
                    </label>
                  </div>
                  <Link to="/forgot-password"  className="text-decoration-none small">Forgot password?</Link>
                </div>

                <div className="d-grid mb-4">
                  <button type="submit" className="btn btn-primary btn-lg shadow-sm">Login</button>
                </div>

                <div className="text-center">
                  <span className="text-muted small">Don't have an account? </span>
                  <Link to="/signup" className="text-decoration-none small fw-bold">Sign Up</Link>
                </div>

                <div className="mt-4 pt-3 border-top">
                  <div className="d-flex justify-content-center gap-3">
                    <button type="button" className="btn btn-outline-light border text-dark shadow-sm">
                      <i className="bi bi-google me-2 text-danger"></i> Google
                    </button>
                    <button type="button" className="btn btn-outline-light border text-dark shadow-sm">
                      <i className="bi bi-facebook me-2 text-primary"></i> Facebook
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
