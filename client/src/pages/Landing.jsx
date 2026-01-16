import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/GeneralContext';

const Landing = () => {
  const { token, user, API_URL } = useAuth();
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalFreelancers: 0,
    satisfactionRate: 0,
    totalEarnings: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const projectsRes = await fetch(`${API_URL}/projects`);
      if (!projectsRes.ok) throw new Error('Failed to fetch projects');
      
      const projects = await projectsRes.json();
      
      const totalJobs = Array.isArray(projects) ? projects.length : 0;
      const totalFreelancers = Math.ceil(totalJobs * 1.5) || 100;
      const satisfactionRate = 98;
      const totalEarnings = Array.isArray(projects) ? projects.reduce((sum, p) => sum + (p.budget || 0), 0) : 0;
      
      setStats({
        totalJobs,
        totalFreelancers,
        satisfactionRate,
        totalEarnings
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      setStats({
        totalJobs: 100,
        totalFreelancers: 500,
        satisfactionRate: 98,
        totalEarnings: 0
      });
    }
  };

  const categories = [
    { name: 'Web Development', icon: '💻', count: 245 },
    { name: 'Mobile App', icon: '📱', count: 180 },
    { name: 'UI/UX Design', icon: '🎨', count: 165 },
    { name: 'Writing', icon: '✍️', count: 120 },
    { name: 'Marketing', icon: '📊', count: 95 },
    { name: 'Data Science', icon: '📈', count: 85 },
    { name: 'Video Editing', icon: '🎬', count: 70 },
    { name: 'DevOps', icon: '⚙️', count: 55 },
  ];

  const features = [
    { icon: '🚀', title: 'Fast & Easy', description: 'Post jobs or apply in minutes. No complicated processes.' },
    { icon: '🔒', title: 'Secure Payments', description: 'Protected transactions with escrow and milestone payments.' },
    { icon: '💬', title: 'Real-time Chat', description: 'Communicate directly with clients or freelancers instantly.' },
    { icon: '⭐', title: 'Quality Talent', description: 'Verified professionals with ratings and portfolios.' },
    { icon: '📊', title: 'Track Progress', description: 'Monitor projects with built-in tracking and milestones.' },
    { icon: '🎯', title: 'Smart Matching', description: 'AI-powered recommendations for perfect job-talent fit.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 backdrop-blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Find the Perfect{' '}
                <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Freelancer
                </span>{' '}
                or{' '}
                <span className="bg-gradient-to-r from-green-300 to-cyan-400 bg-clip-text text-transparent">
                  Project
                </span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Connect with top talent or discover amazing opportunities. 
                Join thousands of freelancers and clients building the future together.
              </p>
              {!token ? (
                <div className="flex flex-wrap gap-4">
                  <Link 
                    to="/register" 
                    className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-orange-500/50 hover:-translate-y-1 transition-all duration-300"
                  >
                    Get Started Free
                  </Link>
                  <Link 
                    to="/login" 
                    className="px-8 py-4 bg-white/20 backdrop-blur-md border-2 border-white/50 text-white font-bold rounded-full hover:bg-white/30 transition-all duration-300"
                  >
                    Sign In
                  </Link>
                </div>
              ) : (
                <div className="flex gap-4">
                  <Link 
                    to={user?.role === 'freelancer' ? '/freelancer/browse-jobs' : '/client/post-job'} 
                    className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                  >
                    {user?.role === 'freelancer' ? '🔍 Find Work' : '📝 Post a Job'}
                  </Link>
                </div>
              )}
            </div>

            {/* Right Content - Floating Cards */}
            <div className="relative h-96 hidden lg:block">
              <div className="absolute top-0 right-0 bg-white text-gray-800 rounded-2xl shadow-2xl p-6 w-64 transform hover:scale-105 transition-transform animate-float">
                <div className="text-4xl mb-2">💼</div>
                <h4 className="text-2xl font-bold">{stats.totalJobs > 0 ? `${stats.totalJobs}+` : '100+'} Jobs</h4>
                <p className="text-gray-600">Available Now</p>
              </div>
              <div className="absolute top-32 left-0 bg-white text-gray-800 rounded-2xl shadow-2xl p-6 w-64 transform hover:scale-105 transition-transform animate-float-delay-1">
                <div className="text-4xl mb-2">👥</div>
                <h4 className="text-2xl font-bold">{stats.totalFreelancers > 0 ? `${stats.totalFreelancers}+` : '500+'} Freelancers</h4>
                <p className="text-gray-600">Ready to Work</p>
              </div>
              <div className="absolute bottom-0 right-12 bg-white text-gray-800 rounded-2xl shadow-2xl p-6 w-64 transform hover:scale-105 transition-transform animate-float-delay-2">
                <div className="text-4xl mb-2">⭐</div>
                <h4 className="text-2xl font-bold">{stats.satisfactionRate}% Rating</h4>
                <p className="text-gray-600">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose FreelanceHub?</h2>
            <p className="text-xl text-gray-600">Everything you need to succeed in one platform</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-blue-100"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Categories</h2>
            <p className="text-xl text-gray-600">Explore opportunities across diverse fields</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center cursor-pointer border-2 border-transparent hover:border-blue-500"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">{category.name}</h4>
                <p className="text-blue-600 font-semibold">{category.count} jobs</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <h3 className="text-5xl font-bold">{stats.totalJobs > 0 ? `${stats.totalJobs}+` : '100+'}</h3>
              <p className="text-xl text-blue-100">Active Jobs</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-5xl font-bold">{stats.totalFreelancers > 0 ? `${stats.totalFreelancers}+` : '500+'}</h3>
              <p className="text-xl text-blue-100">Skilled Freelancers</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-5xl font-bold">{stats.satisfactionRate}%</h3>
              <p className="text-xl text-blue-100">Satisfaction Rate</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-5xl font-bold">${stats.totalEarnings > 0 ? `${Math.round(stats.totalEarnings / 1000)}K+` : '2M+'}</h3>
              <p className="text-xl text-blue-100">Total Earnings</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-2xl mb-8 text-orange-100">Join thousands of professionals already using FreelanceHub</p>
          {!token && (
            <Link 
              to="/register" 
              className="inline-block px-10 py-5 bg-white text-orange-600 font-bold rounded-full text-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              Sign Up Now - It's Free 🚀
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white text-xl font-bold mb-4">FreelanceHub</h4>
              <p className="text-gray-400">Connecting talent with opportunity worldwide</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">For Freelancers</h5>
              <div className="space-y-2">
                <a href="#" className="block hover:text-white transition">Find Work</a>
                <a href="#" className="block hover:text-white transition">How It Works</a>
                <a href="#" className="block hover:text-white transition">Success Stories</a>
              </div>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">For Clients</h5>
              <div className="space-y-2">
                <a href="#" className="block hover:text-white transition">Post a Job</a>
                <a href="#" className="block hover:text-white transition">Browse Talent</a>
                <a href="#" className="block hover:text-white transition">Enterprise</a>
              </div>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Company</h5>
              <div className="space-y-2">
                <a href="#" className="block hover:text-white transition">About Us</a>
                <a href="#" className="block hover:text-white transition">Contact</a>
                <a href="#" className="block hover:text-white transition">Terms</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">&copy; 2026 FreelanceHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
