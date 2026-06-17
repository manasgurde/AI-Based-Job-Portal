import React, { useState } from 'react';
import { registerUser } from '../services/database';
import { UserRole } from '../types';
import { Loader2, UserPlus, AlertCircle } from 'lucide-react';

interface RegisterPageProps {
  onLoginSuccess: () => void;
  navigate: (path: string) => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onLoginSuccess, navigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.JOB_SEEKER);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
        await registerUser({ name, email, password, role });
        onLoginSuccess();
    } catch (err: any) {
        console.error(err);
        if (err.message === 'Failed to fetch') {
            setError('Cannot connect to server. Please make sure the backend is running on port 5000.');
        } else {
            setError(err.message || 'Registration failed.');
        }
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center fade-in" style={{ minHeight: '85vh', padding: '2rem 0' }}>
      <div className="card border-0 shadow-lg p-4 p-md-5 glass-card position-relative overflow-hidden" style={{ maxWidth: '500px', width: '100%', borderRadius: '24px' }}>
        
        {/* Decorative Top Accent */}
        <div className="position-absolute top-0 start-0 w-100 bg-gradient-custom" style={{height: '6px'}}></div>

        <div className="card-body p-0 pt-3">
          <div className="text-center mb-5">
             <div className="d-inline-flex align-items-center justify-content-center bg-primary-custom text-white rounded-circle mb-4 shadow-md" style={{width: 64, height: 64}}>
                <UserPlus size={32} />
             </div>
             <h3 className="fw-bolder text-dark mb-2 tracking-tight display-6" style={{ fontSize: '1.75rem' }}>Join HireSense</h3>
             <p className="text-secondary fw-medium">Start your intelligent job search journey</p>
          </div>
          
          {error && (
            <div className="alert border-0 bg-danger bg-opacity-10 text-danger rounded-xl mb-4 d-flex align-items-center shadow-sm p-3">
                <AlertCircle size={20} className="me-3 flex-shrink-0" />
                <div className="small fw-medium">{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="d-grid gap-4">
            <div>
                <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Full Name</label>
                <input 
                    type="text" 
                    className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                    placeholder="Alex Johnson"
                />
            </div>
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
                <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Password</label>
                <input 
                    type="password" 
                    className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                    placeholder="••••••••"
                />
            </div>
            <div>
                <label className="form-label small fw-bold text-dark text-uppercase tracking-wide mb-3">I want to...</label>
                <div className="d-flex gap-3">
                    <div 
                        className={`flex-fill border-0 rounded-xl p-3 text-center transition-all shadow-sm ${role === UserRole.JOB_SEEKER ? 'bg-primary-custom text-white' : 'bg-light bg-opacity-50 hover-bg-light text-secondary'}`}
                        onClick={() => setRole(UserRole.JOB_SEEKER)}
                        style={{cursor: 'pointer'}}
                    >
                        <span className={`fw-bold d-block ${role === UserRole.JOB_SEEKER ? 'text-white' : 'text-secondary'}`}>Find Jobs</span>
                    </div>
                    <div 
                        className={`flex-fill border-0 rounded-xl p-3 text-center transition-all shadow-sm ${role === UserRole.RECRUITER ? 'bg-primary-custom text-white' : 'bg-light bg-opacity-50 hover-bg-light text-secondary'}`}
                        onClick={() => setRole(UserRole.RECRUITER)}
                        style={{cursor: 'pointer'}}
                    >
                        <span className={`fw-bold d-block ${role === UserRole.RECRUITER ? 'text-white' : 'text-secondary'}`}>Hire Talent</span>
                    </div>
                </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary-custom btn-lg w-100 py-3 mt-2 fw-bold d-flex justify-content-center align-items-center shadow-md rounded-xl transition-all hover-scale">
                {loading ? <Loader2 className="animate-spin me-2" size={20} /> : null}
                Create Account
            </button>
          </form>

          <div className="mt-4 text-center border-top pt-3">
            <p className="small text-secondary mb-0">
              Already have an account? <button onClick={() => navigate('/login')} className="btn btn-link p-0 text-decoration-none fw-bold text-primary-custom">Login</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};