const express = require('express');
const router = express.Router();
const { User } = require('../Schema');
const auth = require('../middleware/auth');

// Get client profile
router.get('/profile/:id', async (req, res) => {
  try {
    const client = await User.findById(req.params.id).select('-password');
    if (!client || client.role !== 'client') {
      return res.status(404).json({ message: 'Client not found' });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update client profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { companyName, companyLogo, companyDescription, companySize, industry, website, location } = req.body;
    
    const client = await User.findByIdAndUpdate(
      req.user.id,
      {
        'clientProfile.companyName': companyName,
        'clientProfile.companyLogo': companyLogo,
        'clientProfile.companyDescription': companyDescription,
        'clientProfile.companySize': companySize,
        'clientProfile.industry': industry,
        'clientProfile.website': website,
        'clientProfile.location': location
      },
      { new: true }
    ).select('-password');

    res.json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all clients
router.get('/browse', async (req, res) => {
  try {
    const clients = await User.find({ role: 'client', isActive: true })
      .select('firstName lastName clientProfile rating totalReviews profileImage')
      .limit(20);

    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
