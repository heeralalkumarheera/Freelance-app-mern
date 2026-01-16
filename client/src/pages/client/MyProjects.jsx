import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAPI } from '../../hooks/useAPI';

const MyProjects = () => {
  const navigate = useNavigate();
  const { get, loading } = useAPI();
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await get('/projects/user/my-projects');
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    return project.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'in-progress': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
      case 'completed': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300';
      default: return 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-200 border-t-green-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading your projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-900 dark:to-emerald-900 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">My Projects</h1>
          <p className="text-green-100 text-lg">Manage and track all your posted jobs</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-3 bg-white dark:bg-slate-800 p-2 rounded-xl shadow-md">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${
                filter === 'all'
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              All ({projects.length})
            </button>
            <button
              onClick={() => setFilter('open')}
              className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${
                filter === 'open'
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              Open ({projects.filter(p => p.status === 'open').length})
            </button>
            <button
              onClick={() => setFilter('in-progress')}
              className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${
                filter === 'in-progress'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              In Progress ({projects.filter(p => p.status === 'in-progress').length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-6 py-2 rounded-lg font-semibold transition duration-200 ${
                filter === 'completed'
                  ? 'bg-purple-500 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              Completed ({projects.filter(p => p.status === 'completed').length})
            </button>
          </div>
          <button
            onClick={() => navigate('/client/post-job')}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-200"
          >
            + Post New Job
          </button>
        </div>

        {/* Projects List */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-xl shadow-md">
            <div className="text-5xl mb-4">📁</div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No projects found</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {filter === 'all'
                ? "You haven't posted any jobs yet."
                : `You don't have any ${filter} projects.`}
            </p>
            <button
              onClick={() => navigate('/client/post-job')}
              className="inline-block px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-200"
            >
              Post Your First Job
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <div key={project._id} className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <h3
                      onClick={() => navigate(`/project/${project._id}`)}
                      className="text-xl font-bold text-slate-900 dark:text-white cursor-pointer hover:text-green-600 dark:hover:text-green-400 transition duration-200 flex-1"
                    >
                      {project.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>

                  <p className="text-slate-700 dark:text-slate-300 text-sm mb-4 line-clamp-2">
                    {project.description.substring(0, 100)}...
                  </p>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Budget</div>
                      <div className="text-lg font-bold text-green-600 dark:text-green-400">${project.budget}</div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Type</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{project.priceType}</div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Apps</div>
                      <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{project.applicationsCount || 0}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.skillsRequired?.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                    {project.skillsRequired?.length > 3 && (
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs font-medium">
                        +{project.skillsRequired.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Posted {new Date(project.createdAt).toLocaleDateString()}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/project/${project._id}`)}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition duration-200 text-sm"
                    >
                      View
                    </button>
                    <button className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600 font-semibold rounded-lg transition duration-200 text-sm">
                      Edit
                    </button>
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

export default MyProjects;
