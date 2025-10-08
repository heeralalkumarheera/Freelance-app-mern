const express = require('express');
const { Application, Project } = require('../Schema');
const auth = require('../middleware/auth');
const router = express.Router();

// Submit application
router.post('/', auth, async (req, res) => {
  try {
    if (req.userRole !== 'freelancer') {
      return res.status(403).json({ message: 'Only freelancers can submit applications' });
    }

    const application = new Application({
      ...req.body,
      freelancer: req.userId
    });

    await application.save();
    
    // Populate data
    await application.populate('freelancer', 'name email');
    await application.populate('project', 'title client');
    
    res.status(201).json(application);
  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({ message: 'Error submitting application' });
  }
});

// Get applications for a project
router.get('/project/:projectId', auth, async (req, res) => {
  try {
    const applications = await Application.find({ project: req.params.projectId })
      .populate('freelancer', 'name email profile')
      .populate('project', 'title client');
    
    res.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Get freelancer's applications
router.get('/my-applications', auth, async (req, res) => {
  try {
    const applications = await Application.find({ freelancer: req.userId })
      .populate('project', 'title client budget')
      .populate('freelancer', 'name');
    
    res.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Get all applications for admin
router.get('/admin', auth, async (req, res) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }
    
    const applications = await Application.find()
      .populate('project', 'title')
      .populate('freelancer', 'name email');
    
    res.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Accept application
router.put('/:id/accept', auth, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('project');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    if (application.project.client.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    application.status = 'accepted';
    await application.save();

    // Update project status
    await Project.findByIdAndUpdate(application.project._id, { status: 'in progress' });

    res.json(application);
  } catch (error) {
    console.error('Error accepting application:', error);
    res.status(500).json({ message: 'Error accepting application' });
  }
});

// Reject application
router.put('/:id/reject', auth, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('project');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    if (application.project.client.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    application.status = 'rejected';
    await application.save();

    res.json(application);
  } catch (error) {
    console.error('Error rejecting application:', error);
    res.status(500).json({ message: 'Error rejecting application' });
  }
});

module.exports = router;