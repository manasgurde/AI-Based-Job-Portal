import React from 'react';
import { Search, MapPin, ArrowRight, CheckCircle2, Zap, Target, Briefcase, Award } from 'lucide-react';

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <div className="position-relative overflow-hidden pt-5 pb-5 mt-4">
        <div className="container position-relative z-2">
            <div className="row justify-content-center text-center">
                <div className="col-lg-10">
                    <div className="d-inline-flex align-items-center px-4 py-2 bg-white rounded-pill shadow-sm mb-4 border" style={{ borderColor: 'var(--glass-border)' }}>
                        <span className="badge bg-primary-custom rounded-pill me-2 px-3 py-2">✨ New Feature</span>
                        <span className="small fw-semibold text-secondary">AI-Powered Resume Analysis 2.0 is live</span>
                    </div>
                    
                    <h1 className="display-3 fw-bold mb-4 text-dark" style={{ letterSpacing: '-0.03em', lineHeight: '1.1' }}>
                        Find your dream job with <br/>
                        <span className="text-gradient">
                            Intelligent AI Matching
                        </span>
                    </h1>
                    
                    <p className="lead text-secondary mb-5 mx-auto fw-normal" style={{ maxWidth: '650px', fontSize: '1.25rem', lineHeight: '1.6' }}>
                        HireSense scans your resume, matches skills, and predicts your success rate. Stop guessing and start getting hired.
                    </p>

                    {/* Floating Search Bar */}
                    <div className="card glass-card border-0 mx-auto mb-5" style={{ maxWidth: '850px', borderRadius: '1.5rem', padding: '0.5rem' }}>
                        <div className="card-body p-0">
                            <div className="row g-0 align-items-center bg-white rounded-xl overflow-hidden shadow-sm" style={{ border: '1px solid #e2e8f0' }}>
                                <div className="col-md-5">
                                    <div className="input-group">
                                        <span className="input-group-text bg-transparent border-0 ps-4"><Search size={22} className="text-primary-custom" /></span>
                                        <input type="text" className="form-control border-0 bg-transparent shadow-none py-3 fw-medium" placeholder="Job title or keywords..." style={{fontSize: '1rem'}} />
                                    </div>
                                </div>
                                <div className="col-md-4 border-start">
                                    <div className="input-group">
                                        <span className="input-group-text bg-transparent border-0 ps-4"><MapPin size={22} className="text-secondary opacity-75" /></span>
                                        <input type="text" className="form-control border-0 bg-transparent shadow-none py-3 fw-medium" placeholder="Location..." style={{fontSize: '1rem'}} />
                                    </div>
                                </div>
                                <div className="col-md-3 p-1">
                                    <button onClick={() => navigate('/jobs')} className="btn btn-primary-custom w-100 h-100 py-3 fw-bold rounded-xl" style={{ fontSize: '1.05rem' }}>
                                        Search Jobs
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="d-flex justify-content-center gap-5 text-secondary small fw-medium">
                        <span className="d-flex align-items-center"><CheckCircle2 size={18} className="text-primary-custom me-2" /> No credit card required</span>
                        <span className="d-flex align-items-center"><CheckCircle2 size={18} className="text-primary-custom me-2" /> 14-day free trial</span>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Abstract shapes (subtle glows) */}
        <div className="position-absolute top-0 start-0 translate-middle rounded-circle opacity-10 blur-3xl" style={{ width: '800px', height: '800px', background: 'radial-gradient(circle, var(--primary-color) 0%, transparent 70%)', filter: 'blur(120px)' }}></div>
        <div className="position-absolute bottom-0 end-0 translate-middle-x rounded-circle opacity-10 blur-3xl" style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, var(--accent-color) 0%, transparent 70%)', filter: 'blur(100px)' }}></div>
      </div>

      {/* Stats Section */}
      <div className="container mb-5 pb-4">
        <div className="row g-4 justify-content-center">
            {[
                { number: '95%', label: 'Match Accuracy', icon: Target },
                { number: '10k+', label: 'Active Jobs', icon: Briefcase },
                { number: '24h', label: 'Avg. Response', icon: Zap },
                { number: '500+', label: 'Top Companies', icon: Award }
            ].map((stat, idx) => (
                <div key={idx} className="col-6 col-md-3">
                    <div className="card glass-card border-0 h-100 text-center py-4 card-hover shadow-md">
                        <div className="mb-3 d-flex justify-content-center">
                            <div className="rounded-xl p-3 bg-primary-custom text-white shadow-sm d-inline-flex">
                                <stat.icon size={26} strokeWidth={2.5}/>
                            </div>
                        </div>
                        <h3 className="fw-bold mb-1 text-dark display-6" style={{ letterSpacing: '-0.02em'}}>{stat.number}</h3>
                        <p className="small text-secondary mb-0 fw-semibold text-uppercase tracking-wide">{stat.label}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Feature Split Section */}
      <div className="py-5 bg-white position-relative border-top" style={{ borderColor: 'var(--border)' }}>
        <div className="container py-5">
            <div className="row align-items-center g-5">
                <div className="col-lg-6">
                    <div className="position-relative">
                        <div className="card shadow-xl border-0 rounded-2xl overflow-hidden glass-card">
                            <div className="card-header bg-light bg-opacity-50 border-bottom p-3 d-flex align-items-center">
                                <div className="d-flex gap-2">
                                    <div className="rounded-circle" style={{width:12, height:12, backgroundColor: '#ff5f56'}}></div>
                                    <div className="rounded-circle" style={{width:12, height:12, backgroundColor: '#ffbd2e'}}></div>
                                    <div className="rounded-circle" style={{width:12, height:12, backgroundColor: '#27c93f'}}></div>
                                </div>
                                <span className="ms-3 small text-secondary fw-semibold">AI Analysis Dashboard</span>
                            </div>
                            <div className="card-body p-4 bg-white">
                                <div className="d-flex align-items-center mb-4">
                                    <div className="bg-gradient-custom shadow-sm text-white p-3 rounded-xl me-3">
                                        <Briefcase size={24} />
                                    </div>
                                    <div>
                                        <h5 className="fw-bold mb-1">Senior Product Designer</h5>
                                        <span className="badge bg-success bg-opacity-10 text-success fw-bold px-2 py-1 border border-success border-opacity-25">92% Match Score</span>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="small fw-semibold text-secondary">Skill Overlap</span>
                                        <span className="small fw-bold text-dark">Exceptional</span>
                                    </div>
                                    <div className="progress" style={{ height: '8px', borderRadius: '4px' }}>
                                        <div className="progress-bar bg-gradient-custom" style={{ width: '92%', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                                <div className="p-3 bg-light rounded-xl border border-secondary border-opacity-10 shadow-sm">
                                    <p className="small text-secondary mb-0 fst-italic fw-medium">"Strong candidate with exceptional experience in Figma and Design Systems. Highly recommended for interview."</p>
                                </div>
                            </div>
                        </div>
                        {/* Floating elements */}
                        <div className="position-absolute top-100 start-100 translate-middle badge bg-white text-dark shadow-lg p-3 rounded-xl border" style={{ marginTop: '-30px', marginLeft: '-30px' }}>
                            <div className="d-flex align-items-center gap-3">
                                <div className="rounded-circle bg-success bg-opacity-10 p-2 text-success">
                                    <CheckCircle2 size={24} />
                                </div>
                                <div className="text-start">
                                    <div className="fw-bold fs-6">Resume Parsed</div>
                                    <div className="text-secondary fw-medium" style={{fontSize: '11px'}}>Analyzed instantly</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 ps-lg-5">
                    <span className="text-primary-custom fw-bold text-uppercase small tracking-wide ps-1">For Candidates</span>
                    <h2 className="display-5 fw-bold mb-4 mt-2" style={{ letterSpacing: '-0.03em', lineHeight: '1.2' }}>Get discovered by top tech companies.</h2>
                    <p className="text-secondary lead mb-4 fw-normal">
                        Our AI doesn't just scan for keywords—it understands context, experience, and potential to find your perfect match.
                    </p>
                    
                    <ul className="list-unstyled mb-5">
                        {[
                            'Instant feedback on your resume strength',
                            'Personalized job recommendations',
                            'Automated skill-matching analysis',
                            'Direct connection to hiring managers'
                        ].map((item, i) => (
                            <li key={i} className="d-flex align-items-center mb-3">
                                <div className="bg-primary-custom bg-opacity-10 text-primary-custom rounded-circle p-1 me-3 flex-shrink-0">
                                    <CheckCircle2 size={18} strokeWidth={3} />
                                </div>
                                <span className="fw-medium text-dark" style={{ fontSize: '1.05rem' }}>{item}</span>
                            </li>
                        ))}
                    </ul>
                    
                    <button onClick={() => navigate('/register')} className="btn btn-dark px-4 py-3 shadow-md rounded-xl d-inline-flex align-items-center gap-2">
                        Create Free Profile <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};