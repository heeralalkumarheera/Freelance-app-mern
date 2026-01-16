const express = require('express');
const router = express.Router();
const { User } = require('../Schema');
const auth = require('../middleware/auth');

// Get freelancer profile
router.get('/profile/:id', async (req, res) => {
  try {
    const freelancer = await User.findById(req.params.id).select('-password');
    if (!freelancer || freelancer.role !== 'freelancer') {
      return res.status(404).json({ message: 'Freelancer not found' });
    }
    res.json(freelancer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update freelancer profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { headline, bio, hourlyRate, skills, experience, certifications, portfolio, languages } = req.body;
    
    const freelancer = await User.findByIdAndUpdate(
      req.user.id,
      {
        'freelancerProfile.headline': headline,
        'freelancerProfile.bio': bio,
        'freelancerProfile.hourlyRate': hourlyRate,
        'freelancerProfile.skills': skills,
        'freelancerProfile.experience': experience,
        'freelancerProfile.certifications': certifications,
        'freelancerProfile.portfolio': portfolio,
        'freelancerProfile.languages': languages
      },
      { new: true }
    ).select('-password');

    res.json(freelancer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all freelancers (with filters)
router.get('/browse', async (req, res) => {
  try {
    const { skills, minRate, maxRate, experience, rating } = req.query;
    
    let filter = { role: 'freelancer', isActive: true };

    if (skills) {
      filter['freelancerProfile.skills.name'] = { $in: skills.split(',') };
    }
    if (minRate || maxRate) {
      filter['freelancerProfile.hourlyRate'] = {};
      if (minRate) filter['freelancerProfile.hourlyRate'].$gte = parseInt(minRate);
      if (maxRate) filter['freelancerProfile.hourlyRate'].$lte = parseInt(maxRate);
    }
    if (experience) {
      filter['freelancerProfile.experience'] = { $gte: parseInt(experience) };
    }
    if (rating) {
      filter.rating = { $gte: parseInt(rating) };
    }

    const freelancers = await User.find(filter)
      .select('firstName lastName freelancerProfile rating totalReviews profileImage')
      .limit(20);

    res.json(freelancers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add skill endorsement
router.post('/skill-endorsement/:freelancerId', auth, async (req, res) => {
  try {
    const { skillName } = req.body;
    const freelancer = await User.findById(req.params.freelancerId);
    
    const skill = freelancer.freelancerProfile.skills.find(s => s.name === skillName);
    if (skill) {
      skill.endorsements += 1;
      await freelancer.save();
    }

    res.json(freelancer.freelancerProfile.skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
