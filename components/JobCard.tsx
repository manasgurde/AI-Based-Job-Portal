import React from 'react';
import { Job } from '../types';
import { MapPin, DollarSign, Clock, Building, ArrowUpRight, Sparkles } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onClick: (jobId: string) => void;
  matchScore?: number;
  className?: string;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onClick, matchScore, className }) => {
  // Generate a consistent color based on company name
  const getCompanyColor = (name: string) => {
    const colors = ['#4361ee', '#7209b7', '#f72585', '#4cc9f0', '#10b981', '#f59e0b'];
    const index = name.length % colors.length;
    return colors[index];
  };
  
  const bgGradient = `linear-gradient(135deg, ${getCompanyColor(job.company)} 0%, ${getCompanyColor(job.company)}dd 100%)`;

  return (
    <div className={`${className} h-100`}>
        <div 
          className="card h-100 border-0 shadow-sm glass-card hover-scale position-relative overflow-hidden transition-all rounded-xl"
          onClick={() => onClick(job.id)}
          style={{ cursor: 'pointer', background: 'rgba(255, 255, 255, 0.7)' }}
        >
          <div className="card-body p-4 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-start mb-3">
                 <div 
                    className="rounded-xl d-flex align-items-center justify-content-center text-white shadow-sm"
                    style={{ width: '56px', height: '56px', background: bgGradient, fontSize: '1.5rem', fontWeight: 800 }}
                >
                    {job.company.charAt(0)}
                </div>
                {matchScore !== undefined ? (
                    <div className="text-end">
                        <span 
                            className="badge rounded-pill fw-bold border-opacity-50"
                            style={{ 
                                backgroundColor: matchScore > 80 ? 'rgba(5, 150, 105, 0.1)' : matchScore > 50 ? 'rgba(202, 138, 4, 0.1)' : 'rgba(220, 38, 38, 0.1)',
                                color: matchScore > 80 ? '#059669' : matchScore > 50 ? '#ca8a04' : '#dc2626',
                                border: `1px solid ${matchScore > 80 ? 'rgba(5, 150, 105, 0.3)' : matchScore > 50 ? 'rgba(202, 138, 4, 0.3)' : 'rgba(220, 38, 38, 0.3)'}`,
                                padding: '0.6em 1em',
                                fontSize: '0.8rem',
                                letterSpacing: '0.5px'
                            }}
                        >
                          <Sparkles size={12} className="me-1 mb-1 d-inline-block" />
                          {matchScore}% Match
                        </span>
                    </div>
                ) : (
                   <span className="badge bg-light bg-opacity-75 text-secondary border border-secondary border-opacity-25 fw-medium px-3 py-2 rounded-pill tracking-wide">{job.type}</span>
                )}
            </div>

            <div className="mb-3">
                <h5 className="card-title fw-bold text-dark mb-2 tracking-tight line-clamp-2" style={{ fontSize: '1.15rem', lineHeight: '1.4' }}>
                    {job.title}
                </h5>
                <div className="d-flex align-items-center text-secondary fw-medium fs-6">
                    <Building size={16} className="me-2 text-primary-custom opacity-75" />
                    {job.company}
                </div>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-4">
                {job.requirements.slice(0, 3).map((req, idx) => (
                    <span key={idx} className="badge bg-light bg-opacity-75 text-secondary fw-medium px-2 py-1 border border-secondary border-opacity-10 rounded text-truncate" style={{ fontSize: '0.75rem', maxWidth: '100px' }}>
                        {req}
                    </span>
                ))}
                {job.requirements.length > 3 && (
                    <span className="badge bg-primary-custom bg-opacity-10 text-primary-custom fw-bold px-2 py-1 rounded" style={{ fontSize: '0.75rem' }}>+{job.requirements.length - 3}</span>
                )}
            </div>

            <div className="d-flex justify-content-between align-items-center pt-3 border-top border-light mt-auto">
                <div className="d-flex align-items-center text-secondary fw-medium small">
                    <MapPin size={16} className="me-1 text-primary-custom opacity-75" />
                    <span className="text-truncate" style={{ maxWidth: '120px' }}>{job.location}</span>
                </div>
                <div className="fw-bolder text-dark d-flex align-items-center px-2 py-1 rounded bg-success bg-opacity-10 border border-success border-opacity-25" style={{ fontSize: '0.85rem' }}>
                    <DollarSign size={14} className="text-success me-1" />
                    {job.salary.replace('$', '')}
                </div>
            </div>
          </div>
          
          {/* Hover highlight line */}
          <div className="position-absolute bottom-0 start-0 w-100 bg-gradient-custom transition-all" style={{ height: '4px', opacity: 0 }} id="hover-line"></div>
        </div>
    </div>
  );
};