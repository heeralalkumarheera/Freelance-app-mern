const express = require('express');
const { Project } = require('../Schema');
const auth = require('../middleware/auth');
const router = express.Router();

// Create project
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, budget, skillsRequired, category, deadline } = req.body;
    
    const project = new Project({
      title,
      description,
      budget,
      skillsRequired,
      category,
      deadline,
      client: req.userId
    });

    await project.save();
    
    // Populate client info
    await project.populate('client', 'name email');
    
    res.status(201).json(project);
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ message: 'Error creating project' });
  }
});

// Get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().populate('client', 'name email');
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

// Get user's projects
router.get('/my-projects', auth, async (req, res) => {
  try {
    const projects = await Project.find({ client: req.userId }).populate('client', 'name email');
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

// Get projects for admin
router.get('/admin', auth, async (req, res) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }
    
    const projects = await Project.find().populate('client', 'name email');
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

module.exports = router;