import React, { useState } from 'react';
import { loginUser } from '../services/database';
import { Loader2, Sparkles, AlertCircle } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: () => void;
  navigate: (path: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, navigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
        await loginUser(email, password);
        onLoginSuccess();
    } catch (err: any) {
        console.error(err);
        if (err.message === 'Failed to fetch') {
            setError('Cannot connect to server. Please make sure the backend is running on port 5000.');
        } else {
            setError(err.message || 'Invalid email or password');
        }
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center fade-in" style={{ minHeight: '85vh' }}>
      <div className="card border-0 shadow-lg p-4 p-md-5 glass-card position-relative overflow-hidden" style={{ maxWidth: '450px', width: '100%', borderRadius: '24px' }}>
        
        {/* Decorative Top Accent */}
        <div className="position-absolute top-0 start-0 w-100 bg-gradient-custom" style={{height: '6px'}}></div>

        <div className="card-body p-0 pt-3">
          <div className="text-center mb-5">
             <div className="d-inline-flex align-items-center justify-content-center bg-primary-custom text-white rounded-circle mb-4 shadow-md" style={{width: 64, height: 64}}>
                <Sparkles size={32} />
             </div>
             <h3 className="fw-bolder text-dark mb-2 tracking-tight display-6" style={{ fontSize: '1.75rem' }}>Welcome Back</h3>
             <p className="text-secondary fw-medium">Login to access your personalized dashboard</p>
          </div>
          
          {error && (
            <div className="alert border-0 bg-danger bg-opacity-10 text-danger rounded-xl mb-4 d-flex align-items-center shadow-sm p-3">
                <AlertCircle size={20} className="me-3 flex-shrink-0" />
                <div className="small fw-medium">{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="d-grid gap-4">
            <div>
              <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Email Address</label>
              <input 
                type="email" 
                className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                placeholder="alex.j@example.com"
              />
            </div>
            <div>
              <div className="d-flex justify-content-between align-items-center mb-2">
                 <label className="form-label small fw-bold text-dark text-uppercase tracking-wide mb-0">Password</label>
                 <a href="#" className="small text-primary-custom text-decoration-none fw-semibold">Forgot password?</a>
              </div>
              <input 
                type="password" 
                className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                placeholder="••••••••"
              />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary-custom btn-lg w-100 py-3 mt-2 fw-bold d-flex justify-content-center align-items-center shadow-md rounded-xl transition-all hover-scale">
                {loading ? <Loader2 className="animate-spin me-2" size={20} /> : null}
                Sign In
            </button>
          </form>

          <div className="mt-4 text-center border-top pt-3">
            <p className="small text-secondary mb-0">
              New to HireSense? <button onClick={() => navigate('/register')} className="btn btn-link p-0 text-decoration-none fw-bold text-primary-custom">Create Account</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};