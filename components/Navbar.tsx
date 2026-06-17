
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { User, UserRole } from '../types';
import { Briefcase, User as UserIcon, LogOut, PlusCircle, Sparkles, Home, LayoutDashboard, Database, HardDrive, WifiOff, RefreshCw, Save } from 'lucide-react';
import { checkBackendHealth } from '../services/database';

interface NavbarProps {
  currentUser: User | null;
  onLogout: () => void;
  navigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentUser, onLogout, navigate }) => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [serverStatus, setServerStatus] = useState<{ status: boolean; mode: 'postgres' | 'local_file' | 'memory' | 'offline' }>({ status: false, mode: 'offline' });
  const [isChecking, setIsChecking] = useState(false);

  const checkHealth = async () => {
      setIsChecking(true);
      const health = await checkBackendHealth();
      setServerStatus(health);
      setTimeout(() => setIsChecking(false), 500);
  };

  useEffect(() => {
    const handleScroll = () => {
        setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check System Health on mount
    checkHealth();
    // Poll every 30 seconds
    const interval = setInterval(checkHealth, 30000);

    return () => {
        window.removeEventListener('scroll', handleScroll);
        clearInterval(interval);
    };
  }, []);

  const isActive = (path: string) => {
      if (path === '/') return location.pathname === '/';
      return location.pathname.startsWith(path);
  };

  const getLinkClass = (path: string) => {
      return `nav-link-custom ${isActive(path) ? 'active' : ''}`;
  };

  return (
    <nav className={`navbar navbar-expand-lg navbar-floating ${scrolled ? 'scrolled shadow-sm glass-card' : ''} transition-all`}>
      <div className="container-fluid px-3 px-md-4">
        <div className="d-flex align-items-center cursor-pointer me-4 transition-all hover-scale" style={{cursor: 'pointer'}} onClick={() => navigate('/')}>
          <div className="bg-gradient-custom text-white rounded-circle p-1 me-2 d-flex align-items-center justify-content-center shadow-md position-relative" style={{width: '40px', height: '40px'}}>
            <Sparkles size={20} fill="currentColor" className="text-white position-relative z-2" />
            <div className="position-absolute top-0 start-0 w-100 h-100 bg-white rounded-circle opacity-0 hover-opacity-25 transition-all"></div>
          </div>
          <span className="navbar-brand mb-0 h4 fw-bolder tracking-tight text-dark">
              HireSense<span className="text-primary-custom">.ai</span>
          </span>
        </div>
        
        <button className="navbar-toggler border-0 p-2" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon" style={{width: '1em', height: '1em'}}></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav align-items-center gap-1">
            <li className="nav-item">
              <button onClick={() => navigate('/')} className={`btn btn-link text-decoration-none ${getLinkClass('/')}`}>
                <Home size={18} className="nav-icon" />
                Home
              </button>
            </li>
            <li className="nav-item">
              <button onClick={() => navigate('/jobs')} className={`btn btn-link text-decoration-none ${getLinkClass('/jobs')}`}>
                <Briefcase size={18} className="nav-icon" />
                Find Jobs
              </button>
            </li>
            {currentUser && (
               <li className="nav-item">
                 <button onClick={() => navigate('/dashboard')} className={`btn btn-link text-decoration-none ${getLinkClass('/dashboard')}`}>
                    <LayoutDashboard size={18} className="nav-icon" />
                    Dashboard
                 </button>
               </li>
            )}
          </ul>
        </div>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <div className="d-flex align-items-center gap-3 pt-3 pt-lg-0">
            
            {/* System Status Badge */}
            <div className="d-none d-lg-flex align-items-center me-3">
                {serverStatus.mode === 'postgres' && (
                    <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 d-flex align-items-center gap-2 fw-bold px-3 py-2 rounded-pill shadow-sm" style={{fontSize: '0.75rem', letterSpacing: '0.5px'}} title="Connected to PostgreSQL Database">
                        <Database size={14} /> PostgreSQL
                    </span>
                )}
                {serverStatus.mode === 'local_file' && (
                    <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 d-flex align-items-center gap-2 fw-bold px-3 py-2 rounded-pill shadow-sm" style={{fontSize: '0.75rem', letterSpacing: '0.5px'}} title="Connected to Local File Database (Fallback)">
                        <Save size={14} /> Local DB
                    </span>
                )}
                {serverStatus.mode === 'memory' && (
                    <span className="badge bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25 d-flex align-items-center gap-2 fw-bold px-3 py-2 rounded-pill shadow-sm" style={{fontSize: '0.75rem', letterSpacing: '0.5px'}} title="Backend running in memory mode (Data not saved)">
                        <HardDrive size={14} /> Server Mem
                    </span>
                )}
                {serverStatus.mode === 'offline' && (
                     <div className="d-flex align-items-center gap-2">
                         <span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25 d-flex align-items-center gap-2 fw-bold px-3 py-2 rounded-pill shadow-sm" style={{fontSize: '0.75rem', letterSpacing: '0.5px'}} title="Backend unreachable. Using local browser storage.">
                            <WifiOff size={14} /> Offline Mode
                        </span>
                        <button onClick={checkHealth} className="btn btn-sm btn-light rounded-circle p-2 text-secondary shadow-sm hover-bg-light transition-all" title="Retry connection">
                            <RefreshCw size={14} className={isChecking ? 'animate-spin text-primary-custom' : ''} />
                        </button>
                    </div>
                )}
            </div>

            {currentUser ? (
              <>
                {currentUser.role === UserRole.RECRUITER && (
                  <button 
                    onClick={() => navigate('/post-job')} 
                    className="btn btn-dark d-flex align-items-center rounded-pill px-4 py-2 shadow-sm fw-bold transition-all hover-scale"
                  >
                    <PlusCircle size={18} className="me-2" /> Post Job
                  </button>
                )}
                
                <div className="dropdown ms-1">
                    <button 
                        className="btn btn-light bg-white border border-light d-flex align-items-center dropdown-toggle rounded-pill ps-1 pe-3 py-1 shadow-sm transition-all hover-bg-light" 
                        type="button" 
                        data-bs-toggle="dropdown"
                    >
                         {currentUser.profilePicture ? (
                             <img 
                                src={currentUser.profilePicture} 
                                alt="Profile" 
                                className="rounded-circle me-2 object-fit-cover shadow-sm border border-light"
                                style={{width: '38px', height: '38px'}}
                             />
                         ) : (
                             <div className="bg-gradient-custom text-white rounded-circle d-flex align-items-center justify-content-center me-2 fw-bold shadow-sm" style={{width: '38px', height: '38px', fontSize: '14px'}}>
                                {currentUser.name.charAt(0).toUpperCase()}
                             </div>
                         )}
                         <span className="fw-bold small text-dark me-1">{currentUser.name.split(' ')[0]}</span>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-3 p-2 rounded-xl border border-light" style={{minWidth: '220px'}}>
                         <li><h6 className="dropdown-header small text-uppercase fw-bold text-secondary tracking-wide">Account Settings</h6></li>
                         <li>
                             <button className="dropdown-item rounded-3 py-2 px-3 d-flex align-items-center fw-medium mt-1 mb-1" onClick={() => navigate('/profile')}>
                                 <UserIcon size={18} className="me-3 text-secondary"/> My Profile
                             </button>
                         </li>
                         <li><hr className="dropdown-divider my-2 border-light" /></li>
                         <li>
                             <button className="dropdown-item text-danger bg-danger bg-opacity-10 rounded-3 py-2 px-3 d-flex align-items-center fw-bold" onClick={onLogout}>
                                 <LogOut size={18} className="me-3"/> Logout
                             </button>
                         </li>
                    </ul>
                </div>
              </>
            ) : (
              <div className="d-flex align-items-center gap-3">
                 <button onClick={() => navigate('/login')} className="btn btn-link text-dark text-decoration-none fw-bold px-3 transition-all hover-opacity-75">
                  Sign In
                </button>
                <button onClick={() => navigate('/register')} className="btn btn-primary-custom px-4 py-2 rounded-pill shadow-md fw-bold transition-all hover-scale">
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
