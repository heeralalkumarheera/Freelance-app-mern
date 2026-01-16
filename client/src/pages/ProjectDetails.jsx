import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/GeneralContext';

const ProjectDetails = () => {
  const { id } = useParams();
  const { API_URL, token, user } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationData, setApplicationData] = useState({
    proposal: '',
    bidAmount: '',
    timeline: '',
    estimatedHours: ''
  });

  useEffect(() => {
    fetchProject();
    if (user?.role === 'client') {
      fetchApplications();
    }
  }, [id]);

  const fetchProject = async () => {
    try {
      const response = await fetch(`${API_URL}/projects/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        setProject(data);
      }
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    try {
      const response = await fetch(`${API_URL}/applications/project/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        setApplications(data);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          project: id,
          ...applicationData,
          bidAmount: Number(applicationData.bidAmount),
          estimatedHours: applicationData.estimatedHours ? Number(applicationData.estimatedHours) : undefined
        })
      });

      if (response.ok) {
        alert('Application submitted successfully!');
        setShowApplicationForm(false);
        setApplicationData({ proposal: '', bidAmount: '', timeline: '', estimatedHours: '' });
        navigate('/freelancer/my-applications');
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to submit application');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('An error occurred. Please try again.');
    }
  };

  const handleAcceptApplication = async (applicationId) => {
    if (!window.confirm('Accept this application? Other applications will be automatically rejected.')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/applications/${applicationId}/accept`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchProject();
        fetchApplications();
        alert('Application accepted!');
      }
    } catch (error) {
      console.error('Error accepting application:', error);
    }
  };

  const handleRejectApplication = async (applicationId) => {
    if (!window.confirm('Reject this application?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/applications/${applicationId}/reject`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchApplications();
        alert('Application rejected');
      }
    } catch (error) {
      console.error('Error rejecting application:', error);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading project details...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="not-found">
        <h2>Project not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const isOwner = user?.id === project.client?._id;
  const isFreelancer = user?.role === 'freelancer';

  return (
    <div className="project-details-page">
      <div className="project-header">
        <div className="container">
          <button className="btn-back" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <h1>{project.title}</h1>
          <div className="project-meta">
            <span className="category">{project.category}</span>
            {project.isUrgent && <span className="urgent-badge">Urgent</span>}
            <span className="status-badge status-{project.status}">{project.status}</span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="project-content">
          <div className="main-content">
            <div className="section">
              <h2>Project Description</h2>
              <p>{project.description}</p>
            </div>

            <div className="section">
              <h2>Required Skills</h2>
              <div className="skills-list">
                {project.skillsRequired?.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="section">
              <h2>Project Details</h2>
              <div className="details-grid">
                <div className="detail-item">
                  <label>Experience Level</label>
                  <span>{project.experienceLevel}</span>
                </div>
                {project.deadline && (
                  <div className="detail-item">
                    <label>Deadline</label>
                    <span>{new Date(project.deadline).toLocaleDateString()}</span>
                  </div>
                )}
                {project.estimatedDuration && (
                  <div className="detail-item">
                    <label>Duration</label>
                    <span>{project.estimatedDuration}</span>
                  </div>
                )}
                <div className="detail-item">
                  <label>Posted</label>
                  <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {isOwner && applications.length > 0 && (
              <div className="section">
                <h2>Applications ({applications.length})</h2>
                <div className="applications-list">
                  {applications.map(app => (
                    <div key={app._id} className="application-item">
                      <div className="app-header">
                        <div className="freelancer-info">
                          <h4>{app.freelancerSnapshot?.firstName} {app.freelancerSnapshot?.lastName}</h4>
                          <span className="app-date">
                            Applied {new Date(app.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="app-bid">
                          <label>Bid Amount</label>
                          <span className="amount">${app.bidAmount}</span>
                        </div>
                      </div>
                      <div className="app-body">
                        <p><strong>Timeline:</strong> {app.timeline}</p>
                        {app.estimatedHours && <p><strong>Estimated Hours:</strong> {app.estimatedHours}h</p>}
                        <p><strong>Proposal:</strong></p>
                        <p>{app.proposal}</p>
                      </div>
                      {app.status === 'pending' && (
                        <div className="app-actions">
                          <button
                            className="btn-accept"
                            onClick={() => handleAcceptApplication(app._id)}
                          >
                            Accept
                          </button>
                          <button
                            className="btn-reject"
                            onClick={() => handleRejectApplication(app._id)}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {app.status !== 'pending' && (
                        <span className={`status-badge status-${app.status}`}>
                          {app.status}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="sidebar">
            <div className="budget-card">
              <h3>Budget</h3>
              <div className="budget-amount">${project.budget}</div>
              {project.maxBudget && <div className="budget-range">- ${project.maxBudget}</div>}
              <div className="budget-type">{project.priceType} price</div>
            </div>

            <div className="client-card">
              <h3>Client</h3>
              <div className="client-info">
                <h4>{project.client?.firstName} {project.client?.lastName}</h4>
                <p>{project.client?.email}</p>
              </div>
            </div>

            <div className="stats-card">
              <h3>Project Stats</h3>
              <div className="stat-item">
                <label>Proposals</label>
                <span>{project.applicationsCount || 0}</span>
              </div>
              <div className="stat-item">
                <label>Views</label>
                <span>{project.viewsCount || 0}</span>
              </div>
            </div>

            {isFreelancer && project.status === 'open' && !isOwner && (
              <div className="apply-section">
                {!showApplicationForm ? (
                  <button
                    className="btn-apply"
                    onClick={() => setShowApplicationForm(true)}
                  >
                    Apply Now
                  </button>
                ) : (
                  <form onSubmit={handleApplicationSubmit} className="application-form">
                    <h3>Submit Proposal</h3>
                    <div className="form-group">
                      <label>Bid Amount ($)</label>
                      <input
                        type="number"
                        value={applicationData.bidAmount}
                        onChange={(e) => setApplicationData({ ...applicationData, bidAmount: e.target.value })}
                        required
                        min="0"
                      />
                    </div>
                    <div className="form-group">
                      <label>Timeline</label>
                      <input
                        type="text"
                        value={applicationData.timeline}
                        onChange={(e) => setApplicationData({ ...applicationData, timeline: e.target.value })}
                        placeholder="e.g., 2 weeks"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Estimated Hours (optional)</label>
                      <input
                        type="number"
                        value={applicationData.estimatedHours}
                        onChange={(e) => setApplicationData({ ...applicationData, estimatedHours: e.target.value })}
                        min="0"
                      />
                    </div>
                    <div className="form-group">
                      <label>Proposal</label>
                      <textarea
                        value={applicationData.proposal}
                        onChange={(e) => setApplicationData({ ...applicationData, proposal: e.target.value })}
                        rows="6"
                        placeholder="Explain why you're the best fit for this project..."
                        required
                      />
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="btn-submit">
                        Submit Application
                      </button>
                      <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => setShowApplicationForm(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
