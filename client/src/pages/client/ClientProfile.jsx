import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/GeneralContext';
import { useAPI } from '../../hooks/useAPI';

const ClientProfile = () => {
  const { user } = useAuth();
  const { get, put, loading } = useAPI();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    companyDescription: '',
    industry: '',
    companySize: '',
    website: '',
    location: '',
    phone: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await get(`/clients/profile/${user?.id}`);
      setProfile(data);
      setFormData({
        companyName: data.companyName || '',
        companyDescription: data.companyDescription || '',
        industry: data.industry || '',
        companySize: data.companySize || '',
        website: data.website || '',
        location: data.location || '',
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
      const data = await put('/clients/profile', formData);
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
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-900 dark:to-indigo-900 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white dark:bg-slate-800 rounded-full text-4xl font-bold text-blue-600 dark:text-blue-400 shadow-lg">
              {formData.companyName?.charAt(0) || user?.firstName?.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white mb-2">
                {formData.companyName || `${user?.firstName} ${user?.lastName}`}
              </h1>
              <p className="text-blue-100 text-lg mb-4">{formData.industry || 'Add your industry'}</p>
              <div className="flex flex-wrap gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">0</div>
                  <div className="text-blue-100 text-sm">Projects Posted</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">0</div>
                  <div className="text-blue-100 text-sm">Active Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">$0</div>
                  <div className="text-blue-100 text-sm">Total Spent</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-6 py-3 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-700 font-semibold rounded-lg shadow-lg transition duration-200"
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Company Information */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Company Information</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Company Description
                  </label>
                  <textarea
                    name="companyDescription"
                    value={formData.companyDescription}
                    onChange={handleChange}
                    placeholder="Tell about your company..."
                    rows="6"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Industry
                    </label>
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                    >
                      <option value="">Select industry</option>
                      <option value="Technology">Technology</option>
                      <option value="Finance">Finance</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Retail">Retail</option>
                      <option value="Education">Education</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Company Size
                    </label>
                    <select
                      name="companySize"
                      value={formData.companySize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                    >
                      <option value="">Select size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-500">201-500 employees</option>
                      <option value="500+">500+ employees</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, Country"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://example.com"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 py-3 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-200"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 py-3 px-6 border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold rounded-lg transition duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-8">
            {/* About Company */}
            {formData.companyDescription && (
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">About Company</h2>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{formData.companyDescription}</p>
              </div>
            )}

            {/* Company Details */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Company Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formData.industry && (
                  <div className="border-l-4 border-blue-500 pl-4">
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Industry</div>
                    <div className="text-lg font-semibold text-slate-900 dark:text-white">{formData.industry}</div>
                  </div>
                )}
                {formData.companySize && (
                  <div className="border-l-4 border-green-500 pl-4">
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Company Size</div>
                    <div className="text-lg font-semibold text-slate-900 dark:text-white">{formData.companySize}</div>
                  </div>
                )}
                {formData.location && (
                  <div className="border-l-4 border-purple-500 pl-4">
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Location</div>
                    <div className="text-lg font-semibold text-slate-900 dark:text-white">{formData.location}</div>
                  </div>
                )}
                {formData.website && (
                  <div className="border-l-4 border-orange-500 pl-4">
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Website</div>
                    <a href={formData.website} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                      {formData.website}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Verification Status */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Verification Status</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <span className="w-6 h-6 flex items-center justify-center bg-green-500 text-white rounded-full text-sm">✓</span>
                  <span className="text-slate-900 dark:text-white font-medium">Email Verified</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <span className="w-6 h-6 flex items-center justify-center border-2 border-slate-400 dark:border-slate-500 rounded-full text-sm text-slate-400 dark:text-slate-500">○</span>
                  <span className="text-slate-600 dark:text-slate-400">Payment Method</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <span className="w-6 h-6 flex items-center justify-center border-2 border-slate-400 dark:border-slate-500 rounded-full text-sm text-slate-400 dark:text-slate-500">○</span>
                  <span className="text-slate-600 dark:text-slate-400">Company Verification</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Recent Activity</h2>
              <p className="text-slate-600 dark:text-slate-400 text-center py-8">No recent activity</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientProfile;
