// In-memory mock database for development without MongoDB
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

let users = [];
let projects = [];
let applications = [];
let messages = [];
let reviews = [];

const mockDB = {
  // Users
  findUser: (query) => {
    if (query.email) return users.find(u => u.email === query.email);
    if (query._id) return users.find(u => u._id === query._id);
    return null;
  },
  
  createUser: async (userData) => {
    const newUser = {
      _id: Date.now().toString(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    users.push(newUser);
    return newUser;
  },
  
  updateUser: (id, updates) => {
    const index = users.findIndex(u => u._id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates, updatedAt: new Date() };
      return users[index];
    }
    return null;
  },

  // Projects
  findProjects: (query = {}) => {
    let result = [...projects];
    if (query.client) result = result.filter(p => p.client === query.client);
    if (query.status) result = result.filter(p => p.status === query.status);
    if (query.category) result = result.filter(p => p.category === query.category);
    return result;
  },

  createProject: (projectData) => {
    const newProject = {
      _id: Date.now().toString(),
      ...projectData,
      applicationsCount: 0,
      viewsCount: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    projects.push(newProject);
    return newProject;
  },

  findProjectById: (id) => projects.find(p => p._id === id),

  updateProject: (id, updates) => {
    const index = projects.findIndex(p => p._id === id);
    if (index !== -1) {
      projects[index] = { ...projects[index], ...updates, updatedAt: new Date() };
      return projects[index];
    }
    return null;
  },

  // Applications
  findApplications: (query = {}) => {
    let result = [...applications];
    if (query.project) result = result.filter(a => a.project === query.project);
    if (query.freelancer) result = result.filter(a => a.freelancer === query.freelancer);
    return result;
  },

  createApplication: (appData) => {
    const newApp = {
      _id: Date.now().toString(),
      ...appData,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    applications.push(newApp);
    return newApp;
  },

  findApplicationById: (id) => applications.find(a => a._id === id),

  updateApplication: (id, updates) => {
    const index = applications.findIndex(a => a._id === id);
    if (index !== -1) {
      applications[index] = { ...applications[index], ...updates, updatedAt: new Date() };
      return applications[index];
    }
    return null;
  },

  // Clear all data
  clearAll: () => {
    users = [];
    projects = [];
    applications = [];
    messages = [];
    reviews = [];
    console.log('🗑️  Mock database cleared');
  }
};

module.exports = mockDB;
