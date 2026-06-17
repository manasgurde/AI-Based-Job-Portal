
import React, { useState, useEffect, useRef } from 'react';
import { User } from '../types';
import { updateUserProfile } from '../services/database';
import { Loader2, Calendar, Camera, User as UserIcon, Check } from 'lucide-react';

interface ProfilePageProps {
  currentUser: User;
  navigate: (path: string) => void;
  onProfileUpdate: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ currentUser, navigate, onProfileUpdate }) => {
  const [formData, setFormData] = useState<Partial<User>>({});
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormData({
        name: currentUser.name,
        email: currentUser.email,
        title: currentUser.title || '',
        phoneNumber: currentUser.phoneNumber || '',
        address: currentUser.address || '',
        dob: currentUser.dob || '',
        bio: currentUser.bio || '',
        profilePicture: currentUser.profilePicture || ''
    });
  }, [currentUser]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              const base64String = reader.result as string;
              setFormData(prev => ({ ...prev, profilePicture: base64String }));
          };
          reader.readAsDataURL(file);
      }
  };

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      await updateUserProfile(currentUser.id, formData);
      onProfileUpdate();
      setLoading(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="container py-5 fade-in">
      <div className="card shadow-lg border-0 rounded-2xl overflow-hidden glass-card mx-auto" style={{ maxWidth: '850px' }}>
        <div className="card-header bg-gradient-custom text-white p-5 border-bottom-0 position-relative">
            <div className="position-relative z-2">
                 <h2 className="display-6 fw-bold mb-2 tracking-tight">My Profile</h2>
                 <p className="mb-0 opacity-75 fs-6 fw-medium">Manage your personal information and resume</p>
            </div>
            {/* Background Accent */}
             <div className="position-absolute top-0 end-0 opacity-10 p-4">
                  <UserIcon size={120} strokeWidth={1} />
             </div>
        </div>
        <div className="card-body p-4 p-md-5">
            {isSaved && (
                <div className="alert bg-success bg-opacity-10 text-success border border-success border-opacity-25 rounded-xl d-flex align-items-center mb-4 shadow-sm fade-in">
                    <Check size={20} className="me-3" />
                    <strong>Profile updated successfully!</strong>
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                {/* Profile Picture Upload Section */}
                <div className="d-flex justify-content-center mb-5 position-relative">
                    <div className="position-relative">
                        <div 
                            className="rounded-circle border-0 shadow-lg overflow-hidden d-flex align-items-center justify-content-center bg-white"
                            style={{ 
                                width: '140px', 
                                height: '140px', 
                                cursor: 'pointer',
                                padding: '6px',
                                background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)'
                             }}
                            onClick={() => fileInputRef.current?.click()}
                        >
                             <div className="w-100 h-100 rounded-circle overflow-hidden bg-white d-flex align-items-center justify-content-center">
                                {formData.profilePicture ? (
                                    <img 
                                        src={formData.profilePicture} 
                                        alt="Profile" 
                                        className="w-100 h-100 object-fit-cover transition-all hover-scale"
                                    />
                                ) : (
                                    <div className="bg-light text-secondary w-100 h-100 d-flex align-items-center justify-content-center display-3 fw-bold">
                                        {formData.name?.charAt(0).toUpperCase() || <UserIcon size={50} className="opacity-50" />}
                                    </div>
                                )}
                             </div>
                        </div>
                        <button 
                            type="button"
                            className="btn btn-primary-custom rounded-circle position-absolute bottom-0 end-0 shadow-lg d-flex align-items-center justify-content-center p-0 border-2 border-white"
                            style={{ width: '42px', height: '42px', transform: 'translate(-10px, -10px)' }}
                            onClick={() => fileInputRef.current?.click()}
                            title="Update Profile Picture"
                        >
                            <Camera size={20} />
                        </button>
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            className="d-none" 
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                    </div>
                </div>

                <div className="row g-4">
                    <div className="col-md-6">
                        <label className="form-label fw-bold text-dark small text-uppercase tracking-wide">Full Name</label>
                        <input type="text" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6" name="name" value={formData.name || ''} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-bold text-dark small text-uppercase tracking-wide">Email <span className="text-secondary fw-normal text-lowercase">(cannot be changed)</span></label>
                        <input type="email" className="form-control form-control-lg bg-light border-0 shadow-sm rounded-xl fs-6 text-muted" name="email" value={formData.email || ''} disabled />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label fw-bold text-dark small text-uppercase tracking-wide">Job Title / Headline</label>
                        <input type="text" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6" name="title" placeholder="e.g. Senior Frontend Engineer" value={formData.title || ''} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-bold text-dark small text-uppercase tracking-wide">Phone Number</label>
                        <input type="tel" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6" name="phoneNumber" placeholder="+1 (555) 000-0000" value={formData.phoneNumber || ''} onChange={handleChange} />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label fw-bold text-dark small text-uppercase tracking-wide">Date of Birth</label>
                        <div className="input-group input-group-lg shadow-sm rounded-xl overflow-hidden">
                            <span className="input-group-text bg-white border-0 text-primary-custom ps-4"><Calendar size={20} /></span>
                            <input 
                                type="date" 
                                className="form-control border-0 bg-white fs-6" 
                                name="dob" 
                                value={formData.dob || ''} 
                                onChange={handleChange} 
                            />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-bold text-dark small text-uppercase tracking-wide">Location</label>
                        <input type="text" className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6" name="address" placeholder="City, State, Country" value={formData.address || ''} onChange={handleChange} />
                    </div>

                    <div className="col-12 mt-4">
                        <label className="form-label fw-bold text-dark small text-uppercase tracking-wide">Professional Summary</label>
                        <textarea className="form-control form-control-lg bg-light bg-opacity-50 border-0 shadow-sm rounded-xl fs-6" rows={5} name="bio" placeholder="Briefly describe your experience, skills, and career goals..." value={formData.bio || ''} onChange={handleChange}></textarea>
                    </div>

                    <div className="col-12 mt-5 pt-3 border-top border-light d-flex justify-content-end gap-3">
                        <button type="button" className="btn btn-light btn-lg fw-bold rounded-xl px-4 shadow-sm" onClick={() => navigate('/dashboard')}>Cancel</button>
                        <button type="submit" disabled={loading} className="btn btn-primary-custom btn-lg px-5 fw-bold rounded-xl shadow-md d-flex align-items-center transition-all hover-scale">
                            {loading ? <Loader2 className="animate-spin me-2" size={20} /> : <Check size={20} className="me-2" />}
                            Save Profile
                        </button>
                    </div>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};
