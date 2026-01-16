const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../Schema');
const auth = require('../middleware/auth');
const mockDB = require('../mockDB');
const router = express.Router();

// Check if MongoDB is available
const isDBConnected = () => {
  const mongoose = require('mongoose');
  return mongoose.connection.readyState === 1;
};

// Register
router.post('/register', async (req, res) => {
  try {
    console.log('📝 Registration request received:', {
      body: req.body,
      hasFirstName: !!req.body.firstName,
      hasLastName: !!req.body.lastName,
      hasEmail: !!req.body.email,
      hasPassword: !!req.body.password,
      hasRole: !!req.body.role
    });
    
    const { firstName, lastName, email, password, role } = req.body;
    
    // Validate input
    if (!firstName || !lastName || !email || !password || !role) {
      console.log('❌ Validation failed - missing fields');
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    let user;
    
    if (isDBConnected()) {
      // Use MongoDB
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already registered' });
      }

      user = new User({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        role,
        freelancerProfile: role === 'freelancer' ? { profileCompletion: 10 } : undefined,
        clientProfile: role === 'client' ? { profileCompletion: 10 } : undefined
      });

      await user.save();
    } else {
      // Use mock database (no MongoDB required)
      console.log('📝 Using mock database for user:', email);
      const existingUser = mockDB.findUser({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already registered' });
      }

      user = await mockDB.createUser({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        role,
        freelancerProfile: role === 'freelancer' ? { profileCompletion: 10 } : undefined,
        clientProfile: role === 'client' ? { profileCompletion: 10 } : undefined
      });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'mysecretkey123',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    
    let user;
    
    if (isDBConnected()) {
      // Use MongoDB
      user = await User.findOne({ email });
    } else {
      // Use mock database
      console.log('📝 Using mock database for login:', email);
      user = mockDB.findUser({ email });
    }
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'mysecretkey123',
      { expiresIn: '7d' }
    );

    res.status(200).json({
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    let user;
    
    if (isDBConnected()) {
      user = await User.findById(req.user.id).select('-password');
    } else {
      user = mockDB.findUser({ _id: req.user.id });
      if (user) {
        const { password, ...userWithoutPassword } = user;
        user = userWithoutPassword;
      }
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { firstName, lastName, phone, timezone, location, profileImage } = req.body;

    let user;
    
    if (isDBConnected()) {
      user = await User.findByIdAndUpdate(
        req.user.id,
        { firstName, lastName, phone, timezone, location, profileImage },
        { new: true }
      ).select('-password');
    } else {
      user = mockDB.updateUser(req.user.id, {
        firstName, lastName, phone, timezone, location, profileImage
      });
      if (user) {
        const { password, ...userWithoutPassword } = user;
        user = userWithoutPassword;
      }
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;