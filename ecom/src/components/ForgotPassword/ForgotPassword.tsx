import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reset link requested for:', email);
    setIsSubmitted(true);
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-5 col-lg-4">
          <div className="card border-0 shadow-lg">
            <div className="card-body p-4 p-lg-5">
              {!isSubmitted ? (
                <>
                  <div className="text-center mb-4">
                    <i className="bi bi-key text-primary" style={{ fontSize: '3rem' }}></i>
                    <h2 className="fw-bold mt-2">Forgot Password?</h2>
                    <p className="text-muted small">No worries! Enter your email and we'll send you a link to reset your password.</p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <label className="form-label fw-semibold small">Email Address</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope text-muted"></i></span>
                        <input 
                          type="email" 
                          className="form-control bg-light border-start-0 shadow-none" 
                          placeholder="name@example.com" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required 
                        />
                      </div>
                    </div>

                    <div className="d-grid mb-3">
                      <button type="submit" className="btn btn-primary btn-lg shadow-sm">Send Reset Link</button>
                    </div>

                    <div className="text-center">
                      <Link to="/login" className="text-decoration-none small fw-bold">
                        <i className="bi bi-arrow-left me-1"></i> Back to Login
                      </Link>
                    </div>
                  </form>
                </>
              ) : (
                <div className="text-center py-4">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '4rem' }}></i>
                  <h3 className="fw-bold mt-3">Check Your Email</h3>
                  <p className="text-muted small mb-4">
                    We've sent a password reset link to <br />
                    <strong>{email}</strong>
                  </p>
                  <button 
                    className="btn btn-outline-primary shadow-sm px-4" 
                    onClick={() => setIsSubmitted(false)}
                  >
                    Resend Link
                  </button>
                  <div className="mt-4">
                    <Link to="/login" className="text-decoration-none small fw-bold">
                      Back to Login
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
