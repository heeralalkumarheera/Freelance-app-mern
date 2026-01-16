const express = require('express');
const router = express.Router();
const { Project, Application, User } = require('../Schema');
const auth = require('../middleware/auth');

// Get all projects with filters
router.get('/', async (req, res) => {
  try {
    const { category, minBudget, maxBudget, skillsRequired, sortBy, status } = req.query;
    
    let filter = { visibility: 'public' };

    if (status) filter.status = status;
    if (category) filter.category = category;
    if (minBudget || maxBudget) {
      filter.budget = {};
      if (minBudget) filter.budget.$gte = parseInt(minBudget);
      if (maxBudget) filter.budget.$lte = parseInt(maxBudget);
    }
    if (skillsRequired) {
      filter.skillsRequired = { $in: skillsRequired.split(',') };
    }

    let query = Project.find(filter).populate('client', 'firstName lastName clientProfile rating');

    if (sortBy === 'recent') {
      query = query.sort({ createdAt: -1 });
    } else if (sortBy === 'budget-high') {
      query = query.sort({ budget: -1 });
    } else if (sortBy === 'budget-low') {
      query = query.sort({ budget: 1 });
    } else if (sortBy === 'urgent') {
      query = query.sort({ isUrgent: -1 });
    }

    const projects = await query.limit(50);
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get project details
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewsCount: 1 } },
      { new: true }
    ).populate('client', 'firstName lastName clientProfile rating')
     .populate('assignedFreelancer', 'firstName lastName freelancerProfile rating');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create project (client only)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'client') {
      return res.status(403).json({ message: 'Only clients can post projects' });
    }

    const { title, description, category, subcategory, budget, maxBudget, hourlyRate, priceType, skillsRequired, experienceLevel, deadline, estimatedDuration, attachments, isUrgent } = req.body;

    const newProject = new Project({
      title,
      description,
      category,
      subcategory,
      budget,
      maxBudget,
      hourlyRate,
      priceType,
      skillsRequired,
      experienceLevel,
      deadline,
      estimatedDuration,
      attachments,
      isUrgent,
      client: req.user.id
    });

    await newProject.save();

    // Update client's projectsPosted count
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'clientProfile.projectsPosted': 1 }
    });

    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update project (client only)
router.put('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this project' });
    }

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Close/Complete project
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const project = await Project.findById(req.params.id);

    if (project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    project.status = status;
    await project.save();

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get projects for logged-in user
router.get('/user/my-projects', auth, async (req, res) => {
  try {
    let projects;
    
    if (req.user.role === 'client') {
      projects = await Project.find({ client: req.user.id });
    } else if (req.user.role === 'freelancer') {
      projects = await Project.find({ assignedFreelancer: req.user.id });
    }

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;