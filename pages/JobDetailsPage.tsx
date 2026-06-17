import React, { useState } from 'react';
import { Job, User, MatchResult } from '../types';
import { analyzeResumeMatch } from '../services/geminiService';
import { MapPin, DollarSign, Briefcase, AlertCircle, Loader2, Check, Sparkles, BrainCircuit, CheckCircle, TrendingUp } from 'lucide-react';

interface JobDetailsPageProps {
    job: Job;
    currentUser: User | null;
    onApply: (jobId: string) => void;
}

export const JobDetailsPage: React.FC<JobDetailsPageProps> = ({ job, currentUser, onApply }) => {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
    const [hasApplied, setHasApplied] = useState(false);

    const handleApply = () => {
        onApply(job.id);
        setHasApplied(true);
    };

    const runAiAnalysis = async () => {
        if (!currentUser?.resumeText) {
            alert("Please upload/paste your resume text in the Dashboard first.");
            return;
        }
        setIsAnalyzing(true);
        const result = await analyzeResumeMatch(currentUser.resumeText, job.description, job.requirements);
        setMatchResult(result);
        setIsAnalyzing(false);
    };

    return (
        <div className="container py-5 fade-in">
            <div className="card overflow-hidden border-0 shadow-lg rounded-2xl glass-card">
                {/* Header */}
                <div className="p-5 text-white position-relative bg-gradient-custom overflow-hidden">
                    <div className="position-absolute w-100 h-100 top-0 start-0 opacity-10" style={{ background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")', backgroundSize: '15px 15px' }}></div>
                    <div className="position-relative z-2">
                        <span className="badge bg-white text-primary-custom fw-bold rounded-pill px-3 py-2 mb-3 shadow-sm d-inline-flex align-items-center">
                           <Briefcase size={14} className="me-2" /> Hiring Now
                        </span>
                        <h1 className="fw-bolder mb-3 display-5 tracking-tight text-white">{job.title}</h1>
                        <div className="d-flex flex-wrap gap-4 text-white opacity-90 fw-medium">
                            <div className="d-flex align-items-center"><Briefcase size={20} className="me-2" /> {job.company}</div>
                            <div className="d-flex align-items-center"><MapPin size={20} className="me-2" /> {job.location}</div>
                            <div className="d-flex align-items-center"><DollarSign size={20} className="me-2" /> {job.salary}</div>
                        </div>
                    </div>

                    <div className="position-absolute top-50 end-0 translate-middle-y me-5 d-none d-md-block z-2">
                         <button
                            onClick={handleApply}
                            disabled={hasApplied}
                            className={`btn btn-lg fw-bold shadow-lg rounded-xl px-5 py-3 transition-all ${hasApplied ? 'btn-light text-secondary' : 'btn-white text-primary-custom hover-scale'}`}
                            style={{ backgroundColor: hasApplied ? '#f8f9fa' : '#ffffff' }}
                        >
                            {hasApplied ? <><Check size={20} className="me-2" /> Applied</> : 'Apply Now'}
                        </button>
                    </div>
                </div>

                {/* Mobile Apply Button */}
                <div className="d-md-none p-4 bg-light bg-opacity-50 border-bottom border-light">
                     <button
                        onClick={handleApply}
                        disabled={hasApplied}
                        className={`btn w-100 fw-bold shadow-sm rounded-xl py-3 ${hasApplied ? 'btn-secondary' : 'btn-primary-custom'}`}
                    >
                        {hasApplied ? <><Check size={20} className="me-2" /> Applied</> : 'Apply Now'}
                    </button>
                </div>

                <div className="row g-0">
                    {/* Main Content */}
                    <div className="col-lg-8 p-4 p-md-5 border-end" style={{ borderColor: 'var(--border)' }}>
                        <h4 className="fw-bold text-dark mb-4 tracking-tight">Job Description</h4>
                        <p className="text-secondary mb-5 fs-5" style={{ lineHeight: '1.8' }}>{job.description}</p>

                        <h4 className="fw-bold text-dark mb-4 tracking-tight">Requirements</h4>
                        <ul className="list-unstyled mb-4">
                            {job.requirements.map((req, i) => (
                                <li key={i} className="mb-3 d-flex align-items-start">
                                    <div className="bg-primary-custom bg-opacity-10 text-primary-custom rounded-circle p-1 me-3 mt-1 shadow-sm">
                                         <Check size={16} strokeWidth={3} />
                                    </div>
                                    <span className="text-secondary fs-5" style={{ lineHeight: '1.6' }}>{req}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Sidebar / AI Analysis */}
                    <div className="col-lg-4 p-4 p-md-5 bg-light bg-opacity-50">
                        <h5 className="fw-bold text-dark mb-4 d-flex align-items-center tracking-tight">
                            <div className="bg-primary-custom bg-opacity-10 text-primary-custom rounded p-2 me-3 shadow-sm border border-primary border-opacity-10">
                                <Sparkles size={24} />
                            </div>
                            AI Match Analysis
                        </h5>

                        {!currentUser ? (
                            <div className="alert bg-white border shadow-sm small text-secondary rounded-xl d-flex align-items-center">
                                <AlertCircle size={20} className="me-3 text-warning" />
                                Please login to see your match score.
                            </div>
                        ) : !matchResult ? (
                            <div className="text-center py-5 bg-white rounded-2xl shadow-sm border glass-card">
                                <div className="mb-4 d-inline-flex align-items-center justify-content-center bg-light rounded-circle shadow-sm border" style={{ width: 80, height: 80 }}>
                                    <BrainCircuit size={40} className="text-primary-custom opacity-75" />
                                </div>
                                <h6 className="fw-bold text-dark mb-2">Analyze Your Fit</h6>
                                <p className="text-secondary small mb-4 px-4">Discover how well your resume matches this job description using advanced AI analysis.</p>
                                <button
                                    onClick={runAiAnalysis}
                                    disabled={isAnalyzing}
                                    className="btn btn-primary-custom shadow-sm rounded-xl px-4 py-2 fw-semibold w-75"
                                >
                                    {isAnalyzing ? <><Loader2 className="spinner-border spinner-border-sm me-2" /> Analyzing...</> : "Scan Resume"}
                                </button>
                            </div>
                        ) : (
                            <div className="fade-in">
                                {/* Score Ring */}
                                <div className="d-flex justify-content-center mb-4 pt-3">
                                    <div className="position-relative d-flex justify-content-center align-items-center shadow-sm rounded-circle bg-white" style={{ width: '130px', height: '130px', border: '5px solid var(--border)' }}>
                                        <svg width="120" height="120" viewBox="0 0 36 36" className="position-absolute top-50 start-50 translate-middle">
                                            <path className="text-light" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                            <path
                                                strokeDasharray={`${matchResult.score}, 100`}
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                fill="none"
                                                stroke={matchResult.score > 75 ? 'var(--success)' : matchResult.score > 50 ? 'var(--warning)' : 'var(--danger)'}
                                                strokeWidth="4"
                                                strokeLinecap="round"
                                                style={{ transition: 'stroke-dasharray 1s ease-out' }}
                                            />
                                        </svg>
                                        <div className="text-center">
                                            <span className="fw-bold text-dark d-block lh-1" style={{ fontSize: '2rem' }}>{matchResult.score}%</span>
                                            <span className="small text-secondary fw-bold text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>Match</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Summary */}
                                <p className="text-secondary text-center mb-4 px-2 fw-medium fs-6" style={{ lineHeight: '1.6' }}>"{matchResult.analysis}"</p>

                                <div className="d-grid gap-3">
                                    {/* WHY IT'S GOOD */}
                                    {matchResult.pros && matchResult.pros.length > 0 && (
                                        <div className="p-4 rounded-2xl shadow-sm border message-card" style={{ backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' }}>
                                            <h6 className="fw-bold mb-3 d-flex align-items-center tracking-wide" style={{ color: '#166534' }}>
                                                <CheckCircle size={18} className="me-2" /> Why This Job Suits You
                                            </h6>
                                            <ul className="mb-0 ps-3 small fw-medium" style={{ color: '#15803d', lineHeight: '1.7' }}>
                                                {matchResult.pros.map((p, i) => <li key={i} className="mb-2">{p}</li>)}
                                            </ul>
                                        </div>
                                    )}

                                    {/* CHALLENGES */}
                                    {matchResult.cons && matchResult.cons.length > 0 && (
                                        <div className="p-4 rounded-2xl shadow-sm border message-card" style={{ backgroundColor: '#fff1f2', borderColor: '#fecdd3' }}>
                                            <h6 className="fw-bold mb-3 d-flex align-items-center tracking-wide" style={{ color: '#9f1239' }}>
                                                <AlertCircle size={18} className="me-2" /> Potential Challenges
                                            </h6>
                                            <ul className="mb-0 ps-3 small fw-medium" style={{ color: '#be123c', lineHeight: '1.7' }}>
                                                {matchResult.cons.map((c, i) => <li key={i} className="mb-2">{c}</li>)}
                                            </ul>
                                        </div>
                                    )}

                                    {/* MISSING SKILLS */}
                                    {matchResult.missingSkills.length > 0 && (
                                        <div className="p-4 rounded-2xl shadow-sm border message-card" style={{ backgroundColor: '#fefce8', borderColor: '#fde68a' }}>
                                            <h6 className="fw-bold mb-3 d-flex align-items-center tracking-wide" style={{ color: '#92400e' }}>
                                                <Briefcase size={18} className="me-2" /> Missing Skills
                                            </h6>
                                            <div className="d-flex flex-wrap gap-2">
                                                {matchResult.missingSkills.map((skill, i) => (
                                                    <span key={i} className="badge fw-medium px-3 py-2 rounded-pill shadow-sm" style={{ backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d' }}>
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* HOW TO IMPROVE */}
                                    {matchResult.improvements && matchResult.improvements.length > 0 && (
                                        <div className="p-4 rounded-2xl shadow-sm border message-card" style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }}>
                                            <h6 className="fw-bold mb-3 d-flex align-items-center tracking-wide" style={{ color: '#1e40af' }}>
                                                <TrendingUp size={18} className="me-2" /> How to Improve Fit
                                            </h6>
                                            <ul className="mb-0 ps-3 small fw-medium" style={{ color: '#1d4ed8', lineHeight: '1.7' }}>
                                                {matchResult.improvements.map((tip, i) => <li key={i} className="mb-2">{tip}</li>)}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};