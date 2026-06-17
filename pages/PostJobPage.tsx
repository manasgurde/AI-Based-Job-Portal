import React, { useState } from 'react';
import { User } from '../types';
import { createJob } from '../services/database';
import { ArrowLeft, Loader2, CheckCircle } from 'lucide-react';

interface PostJobPageProps {
  currentUser: User;
  onJobPosted: () => void;
  navigate: (path: string) => void;
}

export const PostJobPage: React.FC<PostJobPageProps> = ({ currentUser, onJobPosted, navigate }) => {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [type, setType] = useState('Full-time');
  const [description, setDescription] = useState('');
  const [requirementsStr, setRequirementsStr] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
        await createJob({
            title,
            company,
            location,
            salary,
            description,
            type: type as any,
            recruiterId: currentUser.id,
            requirements: requirementsStr.split(',').map(s => s.trim()).filter(s => s.length > 0)
        });

        // Ensure database write catches up
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            
            // Trigger app refresh
            onJobPosted();
            
            // Navigate after showing success message
            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);
        }, 500);

    } catch (error) {
        setLoading(false);
        alert("Failed to post job. Please try again.");
    }
  };

  if (success) {
      return (
          <div className="container py-5 d-flex justify-content-center align-items-center fade-in" style={{minHeight: '60vh'}}>
              <div className="text-center">
                  <div className="mb-4 d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 text-success rounded-circle shadow-md border border-success border-opacity-25 p-4">
                      <CheckCircle size={56} />
                  </div>
                  <h2 className="display-6 fw-bolder mb-3 tracking-tight text-dark">Job Posted Successfully!</h2>
                  <p className="text-secondary fw-medium fs-5">Redirecting to your dashboard...</p>
              </div>
          </div>
      );
  }

  return (
    <div className="container py-5 fade-in">
      <button onClick={() => navigate('/dashboard')} className="btn btn-link text-decoration-none text-secondary fw-bold mb-4 ps-0 transition-all hover-opacity-75 d-inline-flex align-items-center">
        <ArrowLeft size={18} className="me-2" /> Back to Dashboard
      </button>

      <div className="card shadow-lg border-0 rounded-2xl glass-card overflow-hidden">
        <div className="card-header bg-gradient-custom text-white p-5 border-bottom-0">
           <h2 className="display-6 fw-bold mb-2 tracking-tight">Post a New Job</h2>
           <p className="mb-0 fs-6 opacity-75 fw-medium">Find the perfect candidate for your team</p>
        </div>
        <div className="card-body p-4 p-md-5">
          <form onSubmit={handleSubmit} className="d-grid gap-4">
             <div className="row g-4">
                <div className="col-md-6">
                    <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Job Title</label>
                    <input type="text" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Senior Software Engineer" />
                </div>
                <div className="col-md-6">
                    <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Company Name</label>
                    <input type="text" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" required value={company} onChange={e => setCompany(e.target.value)} placeholder="Tech Innovations Inc." />
                </div>
                
                <div className="col-md-4">
                    <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Location</label>
                    <input type="text" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" required value={location} onChange={e => setLocation(e.target.value)} placeholder="San Francisco, CA or Remote" />
                </div>
                <div className="col-md-4">
                    <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Salary Range</label>
                    <input type="text" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" placeholder="$100k - $120k" required value={salary} onChange={e => setSalary(e.target.value)} />
                </div>
                <div className="col-md-4">
                    <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Job Type</label>
                    <select className="form-select form-select-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3 cursor-pointer" value={type} onChange={e => setType(e.target.value)}>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Remote">Remote</option>
                    </select>
                </div>

                <div className="col-12">
                    <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Requirements <span className="text-secondary fw-normal text-lowercase">(Comma separated)</span></label>
                    <input type="text" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 px-4 py-3" placeholder="React, TypeScript, 3+ years experience" value={requirementsStr} onChange={e => setRequirementsStr(e.target.value)} />
                </div>

                <div className="col-12">
                    <label className="form-label small fw-bold text-dark text-uppercase tracking-wide">Job Description</label>
                    <textarea className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6 p-4 pt-3" rows={8} required value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the role, responsibilities, and ideal candidate..."></textarea>
                </div>

                <div className="col-12 mt-5 border-top border-light pt-4 d-flex justify-content-end gap-3">
                    <button type="button" className="btn btn-light btn-lg fw-bold rounded-xl px-4 shadow-sm" onClick={() => navigate('/dashboard')}>Cancel</button>
                    <button type="submit" disabled={loading} className="btn btn-primary-custom btn-lg px-5 fw-bold rounded-xl shadow-md d-flex align-items-center transition-all hover-scale">
                        {loading ? <Loader2 className="animate-spin me-2" size={20} /> : <CheckCircle size={20} className="me-2" />}
                        Publish Job
                    </button>
                </div>
             </div>
          </form>
        </div>
      </div>
    </div>
  );
};