import React, { useState } from 'react';
import { Job } from '../types';
import { JobCard } from '../components/JobCard';
import { Filter, Search } from 'lucide-react';

interface JobListingPageProps {
  jobs: Job[];
  navigate: (path: string) => void;
}

export const JobListingPage: React.FC<JobListingPageProps> = ({ jobs, navigate }) => {
  const [filterType, setFilterType] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredJobs = jobs.filter(job => {
      const matchesType = filterType === 'All' || job.type === filterType;
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = job.title.toLowerCase().includes(searchLower) ||
                            job.company.toLowerCase().includes(searchLower) ||
                            job.location.toLowerCase().includes(searchLower) ||
                            job.requirements.some(req => req.toLowerCase().includes(searchLower));
      
      return matchesType && matchesSearch;
  });

  return (
    <div className="container py-5 fade-in">
      <div className="d-flex flex-column mb-5">
        <h2 className="display-6 fw-bolder text-dark mb-4 tracking-tight">Browse Opportunities</h2>
        
        <div className="card p-4 shadow-sm border-0 glass-card rounded-2xl">
            <div className="row g-4 d-flex align-items-center">
                <div className="col-md-8">
                     <div className="input-group input-group-lg shadow-sm rounded-xl overflow-hidden">
                        <span className="input-group-text bg-white border-0 ps-4"><Search size={22} className="text-primary-custom opacity-75" /></span>
                        <input 
                            type="text" 
                            className="form-control border-0 bg-white fs-6 py-3" 
                            placeholder="Search by job title, skills, company or location..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                     </div>
                </div>
                <div className="col-md-4">
                     <div className="d-flex align-items-center bg-white rounded-xl shadow-sm px-3 py-1 overflow-hidden">
                       <Filter size={20} className="text-secondary me-2 flex-shrink-0" />
                       <select 
                         className="form-select form-select-lg border-0 bg-transparent fs-6 py-2 shadow-none cursor-pointer"
                         value={filterType}
                         onChange={(e) => setFilterType(e.target.value)}
                        >
                         <option value="All">All Job Types</option>
                         <option value="Full-time">Full-time</option>
                         <option value="Contract">Contract</option>
                         <option value="Remote">Remote</option>
                       </select>
                    </div>
                </div>
            </div>
        </div>
      </div>
      
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom border-secondary border-opacity-10">
        <p className="text-secondary fw-medium mb-0">Showing <span className="text-dark fw-bold">{filteredJobs.length}</span> jobs available</p>
      </div>

      <div className="row">
        {filteredJobs.map(job => (
            <JobCard 
              key={job.id} 
              job={job} 
              onClick={(id) => navigate(`/jobs/${id}`)}
              className="col-12 col-md-6 col-lg-4 mb-4"
            />
        ))}
      </div>
      
      {filteredJobs.length === 0 && (
          <div className="text-center py-5 text-secondary">
              <h4>No jobs found</h4>
              <p>Try adjusting your search terms or filters to see more results.</p>
          </div>
      )}
    </div>
  );
};