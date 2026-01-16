import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/GeneralContext';

const BrowseJobs = () => {
  const { token, API_URL } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    minBudget: '',
    maxBudget: '',
    skills: '',
    sortBy: 'recent'
  });

  useEffect(() => {
    fetchProjects();
  }, [filters]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.minBudget) queryParams.append('minBudget', filters.minBudget);
      if (filters.maxBudget) queryParams.append('maxBudget', filters.maxBudget);
      if (filters.skills) queryParams.append('skillsRequired', filters.skills);
      queryParams.append('sortBy', filters.sortBy);

      const response = await fetch(`${API_URL}/projects?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const categories = [
    'Web Development',
    'Mobile App',
    'UI/UX Design',
    'Writing',
    'Marketing',
    'Data Science',
    'DevOps',
    'Video Editing'
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-900 dark:to-indigo-900 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">Find Your Next Project</h1>
          <p className="text-blue-100 text-lg">Browse through {projects.length}+ available opportunities</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 sticky top-20">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Filters</h3>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Category
                </label>
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                >
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Budget Range */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Budget Range
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    name="minBudget"
                    placeholder="Min"
                    value={filters.minBudget}
                    onChange={handleFilterChange}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                  />
                  <span className="py-2 text-slate-600 dark:text-slate-400">-</span>
                  <input
                    type="number"
                    name="maxBudget"
                    placeholder="Max"
                    value={filters.maxBudget}
                    onChange={handleFilterChange}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                  />
                </div>
              </div>

              {/* Skills Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Skills
                </label>
                <input
                  type="text"
                  name="skills"
                  placeholder="e.g., React, Node.js"
                  value={filters.skills}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                />
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Sort By
                </label>
                <select
                  name="sortBy"
                  value={filters.sortBy}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                >
                  <option value="recent">Most Recent</option>
                  <option value="budget-high">Budget: High to Low</option>
                  <option value="budget-low">Budget: Low to High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              {/* Reset Button */}
              <button
                onClick={() => setFilters({
                  category: '', minBudget: '', maxBudget: '', skills: '', sortBy: 'recent'
                })}
                className="w-full py-2 px-4 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 font-medium transition duration-200"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Jobs List */}
          <main className="lg:col-span-3">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                <p className="text-slate-600 dark:text-slate-400">Loading projects...</p>
              </div>
            ) : projects.length > 0 ? (
              <div className="space-y-4">
                {projects.map(project => (
                  <div key={project._id} className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden">
                    {/* Job Card Header */}
                    <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                            {project.title}
                          </h3>
                          <div className="flex flex-wrap gap-2 items-center">
                            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">
                              {project.category}
                            </span>
                            {project.isUrgent && (
                              <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-xs font-semibold animate-pulse">
                                🔴 Urgent
                              </span>
                            )}
                            <span className="text-sm text-slate-600 dark:text-slate-400">
                              {new Date(project.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Budget</div>
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                            ${project.budget.toLocaleString()}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            {project.priceType}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Job Description */}
                    <div className="px-6 py-4">
                      <p className="text-slate-700 dark:text-slate-300 line-clamp-2">
                        {project.description.length > 200
                          ? `${project.description.substring(0, 200)}...`
                          : project.description}
                      </p>
                    </div>

                    {/* Skills Tags */}
                    <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex flex-wrap gap-2">
                        {project.skillsRequired.map((skill, index) => (
                          <span key={index} className="px-3 py-1 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-full text-sm font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 bg-slate-50 dark:bg-slate-700/50 flex items-center justify-between">
                      <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400">
                        <span>📊 {project.applicationsCount || 0} proposals</span>
                        <span>👁 {project.viewsCount || 0} views</span>
                        <span>⏰ {project.estimatedDuration}</span>
                      </div>
                      <Link
                        to={`/project/${project._id}`}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-200"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl shadow-md">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No projects found</h3>
                <p className="text-slate-600 dark:text-slate-400">Try adjusting your filters to see more results</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default BrowseJobs;
