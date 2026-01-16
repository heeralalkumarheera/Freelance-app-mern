const express = require('express');
const router = express.Router();
const { Review, Project, User } = require('../Schema');
const auth = require('../middleware/auth');

// Submit review
router.post('/', auth, async (req, res) => {
  try {
    const { projectId, revieweeId, rating, title, comment, communicationRating, qualityRating, timelinessRating } = req.body;

    // Check if project exists and user is part of it
    const project = await Project.findById(projectId).populate('assignedFreelancer client');
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Check authorization
    if (req.user.id !== project.client.toString() && req.user.id !== project.assignedFreelancer?.toString()) {
      return res.status(403).json({ message: 'Not authorized to review this project' });
    }

    // Check if already reviewed
    const existingReview = await Review.findOne({ project: projectId, reviewer: req.user.id });
    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this project' });
    }

    const review = new Review({
      project: projectId,
      reviewer: req.user.id,
      reviewee: revieweeId,
      rating,
      title,
      comment,
      communicationRating,
      qualityRating,
      timelinessRating
    });

    await review.save();

    // Update reviewee's rating
    const reviews = await Review.find({ reviewee: revieweeId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await User.findByIdAndUpdate(revieweeId, {
      rating: parseFloat(avgRating.toFixed(1)),
      totalReviews: reviews.length
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get reviews for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId })
      .populate('reviewer', 'firstName lastName profileImage')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get reviews for a project
router.get('/project/:projectId', async (req, res) => {
  try {
    const reviews = await Review.find({ project: req.params.projectId })
      .populate('reviewer', 'firstName lastName profileImage')
      .populate('reviewee', 'firstName lastName profileImage');

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add response to review
router.put('/:id/response', auth, async (req, res) => {
  try {
    const { response } = req.body;
    const review = await Review.findById(req.params.id);

    if (review.reviewee.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    review.response = response;
    review.responseDate = new Date();
    await review.save();

    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
