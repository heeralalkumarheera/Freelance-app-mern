import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/GeneralContext';
import { useAPI } from '../../hooks/useAPI';

const FreelancerProfile = () => {
  const { user } = useAuth();
  const { get, put, loading } = useAPI();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    headline: '',
    bio: '',
    hourlyRate: '',
    skills: [],
    experience: '',
    languages: '',
    phone: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await get(`/freelancers/profile/${user?.id}`);
      setProfile(data);
      setFormData({
        headline: data.headline || '',
        bio: data.bio || '',
        hourlyRate: data.hourlyRate || '',
        skills: data.skills || [],
        experience: data.experience || '',
        languages: data.languages || '',
        phone: data.phone || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await put('/freelancers/profile', formData);
      setProfile(data);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="freelancer-profile-page">
      <div className="profile-header">
        <div className="container">
          <div className="header-content">
            <div className="profile-avatar">
              {user?.firstName?.charAt(0)}
            </div>
            <div className="header-info">
              <h1>{user?.firstName} {user?.lastName}</h1>
              <p className="headline">{formData.headline || 'Add a professional headline'}</p>
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-value">5.0</span>
                  <span className="stat-label">Rating</span>
                </div>
                <div className="stat">
                  <span className="stat-value">12</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat">
                  <span className="stat-value">95%</span>
                  <span className="stat-label">Success Rate</span>
                </div>
              </div>
            </div>
            <button
              className="btn-edit-profile"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="profile-content">
          {isEditing ? (
            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-section">
                <h2>Professional Information</h2>

                <div className="form-group">
                  <label>Professional Headline *</label>
                  <input
                    type="text"
                    name="headline"
                    value={formData.headline}
                    onChange={handleChange}
                    placeholder="e.g., Full Stack Developer | React & Node.js Expert"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>About You</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Tell clients about your experience and expertise..."
                    rows="6"
                  />
                </div>

                <div className="form-group">
                  <label>Hourly Rate ($)</label>
                  <input
                    type="number"
                    name="hourlyRate"
                    value={formData.hourlyRate}
                    onChange={handleChange}
                    placeholder="e.g., 50"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="form-section">
                <h2>Skills & Languages</h2>

                <div className="form-group">
                  <label>Skills (comma separated)</label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills.join(', ')}
                    onChange={(e) => setFormData({
                      ...formData,
                      skills: e.target.value.split(',').map(s => s.trim())
                    })}
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <div className="form-group">
                  <label>Languages</label>
                  <input
                    type="text"
                    name="languages"
                    value={formData.languages}
                    onChange={handleChange}
                    placeholder="e.g., English, Spanish"
                  />
                </div>

                <div className="form-group">
                  <label>Experience</label>
                  <textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="Describe your work experience..."
                    rows="4"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-view">
              <div className="section">
                <h2>About</h2>
                <p>{formData.bio || 'No bio added yet'}</p>
              </div>

              {formData.hourlyRate && (
                <div className="section">
                  <h2>Rate</h2>
                  <p className="rate">${formData.hourlyRate}/hour</p>
                </div>
              )}

              {formData.skills.length > 0 && (
                <div className="section">
                  <h2>Skills</h2>
                  <div className="skills-container">
                    {formData.skills.map((skill, idx) => (
                      <div key={idx} className="skill-card">
                        <span className="skill-name">{skill}</span>
                        <span className="skill-endorsements">★ 5</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.experience && (
                <div className="section">
                  <h2>Experience</h2>
                  <p>{formData.experience}</p>
                </div>
              )}

              {formData.languages && (
                <div className="section">
                  <h2>Languages</h2>
                  <p>{formData.languages}</p>
                </div>
              )}

              <div className="section">
                <h2>Recent Projects</h2>
                <div className="projects-list">
                  <p className="empty">No completed projects yet</p>
                </div>
              </div>

              <div className="section">
                <h2>Portfolio</h2>
                <div className="portfolio-grid">
                  <p className="empty">No portfolio items yet</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FreelancerProfile;
