const express = require('express');
const { Chat } = require('../Schema');
const router = express.Router();

// Get chat messages for a project
router.get('/:projectId', async (req, res) => {
  try {
    const messages = await Chat.find({ project: req.params.projectId })
      .populate('sender', 'name')
      .populate('receiver', 'name')
      .sort({ timestamp: 1 });
    
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ message: 'Error fetching messages' });
  }
});

// Save chat message
router.post('/', async (req, res) => {
  try {
    const chat = new Chat(req.body);
    await chat.save();
    
    const populatedChat = await Chat.findById(chat._id)
      .populate('sender', 'name')
      .populate('receiver', 'name');
    
    res.status(201).json(populatedChat);
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ message: 'Error saving message' });
  }
});

module.exports = router;