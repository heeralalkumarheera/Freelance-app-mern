import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/GeneralContext';

const MyApplications = () => {
  const { API_URL, token } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, accepted, rejected

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await fetch(`${API_URL}/applications/my-applications`, {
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
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (applicationId) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/applications/${applicationId}/withdraw`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchApplications();
      }
    } catch (error) {
      console.error('Error withdrawing application:', error);
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
      case 'withdrawn':
        return 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300';
      default:
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300';
    }
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading your applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-900 dark:to-purple-900 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">My Applications</h1>
          <p className="text-indigo-100 text-lg">Track and manage your job proposals</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-8 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-md">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${
              filter === 'all'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            All ({applications.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${
              filter === 'pending'
                ? 'bg-yellow-500 text-white shadow-md'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            Pending ({applications.filter(a => a.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('accepted')}
            className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${
              filter === 'accepted'
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            Accepted ({applications.filter(a => a.status === 'accepted').length})
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${
              filter === 'rejected'
                ? 'bg-red-600 text-white shadow-md'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            Rejected ({applications.filter(a => a.status === 'rejected').length})
          </button>
        </div>

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-xl shadow-md">
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No applications found</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {filter === 'all'
                ? "You haven't applied to any jobs yet."
                : `You don't have any ${filter} applications.`}
            </p>
            <button
              onClick={() => navigate('/freelancer/browse-jobs')}
              className="inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-200"
            >
              Browse Jobs
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map(app => (
              <div key={app._id} className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3
                        onClick={() => navigate(`/project/${app.project._id}`)}
                        className="text-xl font-bold text-slate-900 dark:text-white cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition duration-200 mb-2"
                      >
                        {app.project.title}
                      </h3>
                      <div className="flex flex-wrap gap-3 items-center">
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">
                          {app.project.category}
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Applied {new Date(app.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusBadgeColor(app.status)}`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 space-y-4">
                  {/* Bid Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                      <div className="text-xs text-slate-600 dark:text-slate-400 mb-1 font-semibold">Your Bid</div>
                      <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                        ${app.bidAmount}
                      </div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                      <div className="text-xs text-slate-600 dark:text-slate-400 mb-1 font-semibold">Timeline</div>
                      <div className="text-lg font-semibold text-slate-900 dark:text-white">
                        {app.timeline}
                      </div>
                    </div>
                    {app.estimatedHours && (
                      <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                        <div className="text-xs text-slate-600 dark:text-slate-400 mb-1 font-semibold">Estimated Hours</div>
                        <div className="text-lg font-semibold text-slate-900 dark:text-white">
                          {app.estimatedHours}h
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Proposal */}
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Your Proposal</h4>
                    <p className="text-slate-700 dark:text-slate-300 line-clamp-3">
                      {app.proposal}
                    </p>
                  </div>

                  {/* Project Description */}
                  {app.project.description && (
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Project Description</h4>
                      <p className="text-slate-700 dark:text-slate-300 line-clamp-2">
                        {app.project.description.substring(0, 200)}...
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 flex flex-wrap gap-3 justify-between items-center">
                  <button
                    onClick={() => navigate(`/project/${app.project._id}`)}
                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-200"
                  >
                    View Project
                  </button>
                  <div className="flex gap-2">
                    {app.status === 'pending' && (
                      <button
                        onClick={() => handleWithdraw(app._id)}
                        className="px-6 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/50 font-semibold rounded-lg transition duration-200"
                      >
                        Withdraw
                      </button>
                    )}
                    {app.status === 'accepted' && (
                      <button className="px-6 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/50 font-semibold rounded-lg transition duration-200">
                        Message Client
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
