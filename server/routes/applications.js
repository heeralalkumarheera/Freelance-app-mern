const express = require('express');
const { Application, Project, User } = require('../Schema');
const auth = require('../middleware/auth');
const router = express.Router();

// Submit application (freelancer)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'freelancer') {
      return res.status(403).json({ message: 'Only freelancers can submit applications' });
    }

    const { projectId, proposal, bidAmount, timeline, estimatedHours } = req.body;

    // Check if already applied
    const existingApp = await Application.findOne({ project: projectId, freelancer: req.user.id });
    if (existingApp) {
      return res.status(400).json({ message: 'You have already applied to this project' });
    }

    // Get freelancer info for snapshot
    const freelancer = await User.findById(req.user.id);

    const application = new Application({
      project: projectId,
      freelancer: req.user.id,
      proposal,
      bidAmount,
      timeline,
      estimatedHours,
      freelancerSnapshot: {
        name: `${freelancer.firstName} ${freelancer.lastName}`,
        rating: freelancer.rating,
        previousProjects: freelancer.freelancerProfile.previousWorks,
        successRate: freelancer.freelancerProfile.successRate
      }
    });

    await application.save();
    
    // Increment applicationsCount
    await Project.findByIdAndUpdate(projectId, {
      $inc: { applicationsCount: 1 }
    });
    
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get applications for a project (client only)
router.get('/project/:projectId', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    
    if (project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const applications = await Application.find({ project: req.params.projectId })
      .populate('freelancer', 'firstName lastName freelancerProfile rating')
      .sort({ createdAt: -1 });
    
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get freelancer's applications
router.get('/my-applications', auth, async (req, res) => {
  try {
    const applications = await Application.find({ freelancer: req.user.id })
      .populate('project', 'title budget category deadline')
      .sort({ createdAt: -1 });
    
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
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
    
    if (application.project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Reject all other applications for this project
    await Application.updateMany(
      { project: application.project._id, _id: { $ne: application._id } },
      { status: 'rejected', responseAt: new Date() }
    );

    application.status = 'accepted';
    application.responseAt = new Date();
    await application.save();

    // Update project
    await Project.findByIdAndUpdate(application.project._id, {
      status: 'in-progress',
      assignedFreelancer: application.freelancer
    });

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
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
    
    if (application.project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application.status = 'rejected';
    application.responseAt = new Date();
    await application.save();

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Withdraw application
router.put('/:id/withdraw', auth, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    
    if (application.freelancer.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application.status = 'withdrawn';
    await application.save();

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;