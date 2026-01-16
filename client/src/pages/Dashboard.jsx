import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/GeneralContext';
import { useAPI } from '../hooks/useAPI';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { get, loading } = useAPI();
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    totalEarnings: 0,
    successRate: 0,
    applications: 0,
    spent: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [profileCompletion, setProfileCompletion] = useState(0);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      if (user?.role === 'client') {
        // Fetch client's projects
        try {
          const projects = await get('/projects/user/my-projects');
          const active = projects ? projects.filter(p => p.status === 'in-progress' || p.status === 'open') : [];
          const totalSpent = projects ? projects.reduce((sum, p) => sum + (p.budget || 0), 0) : 0;
          const totalApps = projects ? projects.reduce((sum, p) => sum + (p.applicationsCount || 0), 0) : 0;
          
          setStats({
            totalProjects: projects ? projects.length : 0,
            activeProjects: active.length,
            spent: totalSpent,
            applications: totalApps
          });
        } catch (err) {
          console.error('Error fetching projects:', err);
        }
      } else {
        // Fetch freelancer's applications and projects
        try {
          const applications = await get('/applications/my-applications');
          const accepted = applications ? applications.filter(a => a.status === 'accepted') : [];
          const earnings = accepted.reduce((sum, a) => sum + (a.bidAmount || 0), 0);
          const successRate = applications && applications.length > 0 ? Math.round((accepted.length / applications.length) * 100) : 0;
          
          setStats({
            totalProjects: accepted.length,
            activeProjects: accepted.filter(a => a.project?.status === 'in-progress').length,
            totalEarnings: earnings,
            successRate: successRate,
            applications: applications ? applications.length : 0
          });
        } catch (err) {
          console.error('Error fetching applications:', err);
        }
      }
      
      // Calculate profile completion
      calculateProfileCompletion();
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const calculateProfileCompletion = () => {
    let completed = 20; // Base for having an account
    if (user?.firstName && user?.lastName) completed += 20;
    if (user?.email) completed += 20;
    if (user?.phone) completed += 20;
    if (user?.profileImage) completed += 20;
    setProfileCompletion(completed);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.firstName}! 👋</h1>
          <p className="text-blue-100 text-lg">Here's what's happening with your account</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {user?.role === 'freelancer' ? (
              <>
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-blue-500">
                  <div className="text-4xl mb-2">💼</div>
                  <h3 className="text-gray-600 font-medium mb-2">Projects</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalProjects}</p>
                  <p className="text-sm text-gray-500 mt-1">Total completed</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-green-500">
                  <div className="text-4xl mb-2">⏳</div>
                  <h3 className="text-gray-600 font-medium mb-2">Active</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.activeProjects}</p>
                  <p className="text-sm text-gray-500 mt-1">Currently working</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-yellow-500">
                  <div className="text-4xl mb-2">💰</div>
                  <h3 className="text-gray-600 font-medium mb-2">Earnings</h3>
                  <p className="text-3xl font-bold text-gray-900">${stats.totalEarnings}</p>
                  <p className="text-sm text-gray-500 mt-1">Total earnings</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-purple-500">
                  <div className="text-4xl mb-2">⭐</div>
                  <h3 className="text-gray-600 font-medium mb-2">Success Rate</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.successRate}%</p>
                  <p className="text-sm text-gray-500 mt-1">Job completion rate</p>
                </div>
              </>
            ) : (
              <>
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-blue-500">
                  <div className="text-4xl mb-2">📋</div>
                  <h3 className="text-gray-600 font-medium mb-2">Projects</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalProjects}</p>
                  <p className="text-sm text-gray-500 mt-1">Posted jobs</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-green-500">
                  <div className="text-4xl mb-2">⏳</div>
                  <h3 className="text-gray-600 font-medium mb-2">Active</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.activeProjects}</p>
                  <p className="text-sm text-gray-500 mt-1">Ongoing projects</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-orange-500">
                  <div className="text-4xl mb-2">💸</div>
                  <h3 className="text-gray-600 font-medium mb-2">Spent</h3>
                  <p className="text-3xl font-bold text-gray-900">${stats.spent}</p>
                  <p className="text-sm text-gray-500 mt-1">Total spent</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-purple-500">
                  <div className="text-4xl mb-2">👥</div>
                  <h3 className="text-gray-600 font-medium mb-2">Applications</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.applications}</p>
                  <p className="text-sm text-gray-500 mt-1">Proposals received</p>
                </div>
              </>
            )}
          </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {user?.role === 'freelancer' ? (
                  <>
                    <button
                      className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center gap-2 font-semibold"
                      onClick={() => navigate('/freelancer/browse-jobs')}
                    >
                      <span className="text-3xl">🔍</span>
                      <span>Browse Jobs</span>
                    </button>
                    <button
                      className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center gap-2 font-semibold"
                      onClick={() => navigate('/freelancer/my-applications')}
                    >
                      <span className="text-3xl">📄</span>
                      <span>My Applications</span>
                    </button>
                    <button
                      className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center gap-2 font-semibold"
                      onClick={() => navigate('/messages')}
                    >
                      <span className="text-3xl">💬</span>
                      <span>Messages</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center gap-2 font-semibold"
                      onClick={() => navigate('/client/post-job')}
                    >
                      <span className="text-3xl">➕</span>
                      <span>Post Job</span>
                    </button>
                    <button
                      className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center gap-2 font-semibold"
                      onClick={() => navigate('/')}
                    >
                      <span className="text-3xl">👥</span>
                      <span>Browse Freelancers</span>
                    </button>
                    <button
                      className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center gap-2 font-semibold"
                      onClick={() => navigate('/messages')}
                    >
                      <span className="text-3xl">💬</span>
                      <span>Messages</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {stats.totalProjects === 0 && stats.applications === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <div className="text-6xl mb-4">📭</div>
                    <p className="text-gray-600 font-medium mb-2">No recent activity yet</p>
                    <p className="text-gray-500 text-sm">
                      {user?.role === 'freelancer' 
                        ? 'Start by browsing and applying to jobs!' 
                        : 'Post your first job to get started!'}
                    </p>
                  </div>
                ) : (
                  <>
                    {user?.role === 'freelancer' && stats.applications > 0 && (
                      <div className="flex gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition">
                        <div className="text-3xl">📄</div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">Applications Submitted</h4>
                          <p className="text-gray-600 text-sm mb-2">You have {stats.applications} active application{stats.applications !== 1 ? 's' : ''}</p>
                          <span className="text-blue-600 text-xs font-semibold">View all applications →</span>
                        </div>
                      </div>
                    )}
                    {user?.role === 'client' && stats.totalProjects > 0 && (
                      <div className="flex gap-4 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition">
                        <div className="text-3xl">📋</div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">Jobs Posted</h4>
                          <p className="text-gray-600 text-sm mb-2">You have {stats.totalProjects} job posting{stats.totalProjects !== 1 ? 's' : ''}</p>
                          <span className="text-green-600 text-xs font-semibold">Manage your projects →</span>
                        </div>
                      </div>
                    )}
                    {stats.activeProjects > 0 && (
                      <div className="flex gap-4 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition">
                        <div className="text-3xl">⏳</div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">Active Projects</h4>
                          <p className="text-gray-600 text-sm mb-2">{stats.activeProjects} project{stats.activeProjects !== 1 ? 's' : ''} in progress</p>
                          <span className="text-purple-600 text-xs font-semibold">Keep up the great work! 🎉</span>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Completion */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Completion</h2>
              <div className="space-y-4">
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="transform -rotate-90 w-32 h-32">
                    <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                    <circle cx="64" cy="64" r="56" stroke="#3b82f6" strokeWidth="8" fill="none"
                      strokeDasharray={`${(profileCompletion / 100) * 351.68} 351.68`} />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900">{profileCompletion}%</span>
                  </div>
                </div>
                {profileCompletion < 100 && (
                  <>
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition font-semibold" onClick={() => navigate('/profile')}>Complete Profile</button>
                    <p className="text-sm text-gray-600 text-center">Add {user?.profileImage ? 'more details' : 'a profile photo'} to boost visibility</p>
                  </>
                )}
              </div>
            </div>

            {/* Tips & Resources */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">💡 Pro Tips</h2>
              <div className="space-y-3">
                <div className="flex gap-3 text-sm text-gray-700">
                  <span className="text-xl">✅</span>
                  <p>Respond to messages within 24 hours to improve your rating</p>
                </div>
                <div className="flex gap-3 text-sm text-gray-700">
                  <span className="text-xl">✅</span>
                  <p>{user?.role === 'freelancer' ? 'Add a profile photo to get 20% more applications' : 'Detailed job descriptions get better proposals'}</p>
                </div>
                <div className="flex gap-3 text-sm text-gray-700">
                  <span className="text-xl">✅</span>
                  <p>Complete projects on time to build your reputation</p>
                </div>
              </div>
            </div>

            {/* Support */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Need Help?</h2>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-lg hover:shadow-lg transition font-semibold">💬 Contact Support</button>
                <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition font-semibold">📚 Read FAQ</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
