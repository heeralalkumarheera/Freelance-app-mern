const mongoose = require('mongoose');

// Comprehensive User Schema
const userSchema = new mongoose.Schema({
  // Basic Info
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  phone: { type: String },
  profileImage: { type: String, default: null },
  role: { type: String, enum: ['freelancer', 'client', 'admin'], required: true },
  
  // Freelancer Profile
  freelancerProfile: {
    headline: String,
    bio: String,
    hourlyRate: { type: Number, min: 0 },
    skills: [{ name: String, endorsements: { type: Number, default: 0 } }],
    experience: { type: Number, default: 0 }, // in years
    certifications: [{ title: String, issuer: String, issueDate: Date }],
    portfolio: [{ title: String, description: String, link: String, image: String }],
    languages: [{ name: String, proficiency: { type: String, enum: ['Basic', 'Intermediate', 'Expert'] } }],
    previousWorks: { type: Number, default: 0 },
    responseTime: { type: Number, default: 24 }, // in hours
    profileCompletion: { type: Number, default: 0, min: 0, max: 100 },
    totalEarnings: { type: Number, default: 0 },
    successRate: { type: Number, default: 0, min: 0, max: 100 }
  },

  // Client Profile
  clientProfile: {
    companyName: String,
    companyLogo: String,
    companyDescription: String,
    companySize: { type: String, enum: ['1-10', '11-50', '51-200', '200+'] },
    industry: String,
    website: String,
    location: String,
    verifiedPayment: { type: Boolean, default: false },
    totalSpent: { type: Number, default: 0 },
    projectsPosted: { type: Number, default: 0 },
    profileCompletion: { type: Number, default: 0, min: 0, max: 100 }
  },

  // Common
  location: String,
  timezone: String,
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },
  verificationDate: Date,
  isActive: { type: Boolean, default: true },
  
  // Account Settings
  notifications: {
    emailNotifications: { type: Boolean, default: true },
    projectNotifications: { type: Boolean, default: true },
    messageNotifications: { type: Boolean, default: true }
  },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Enhanced Project Schema
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true, enum: ['Web Development', 'Mobile App', 'UI/UX Design', 'Writing', 'Marketing', 'Data Science', 'DevOps', 'Video Editing', 'Other'] },
  subcategory: String,
  
  // Budget & Pricing
  priceType: { type: String, enum: ['fixed', 'hourly'], default: 'fixed' },
  budget: { type: Number, required: true },
  maxBudget: Number,
  hourlyRate: { type: Number },
  
  // Requirements
  skillsRequired: [String],
  experienceLevel: { type: String, enum: ['Entry', 'Intermediate', 'Expert'], default: 'Intermediate' },
  
  // Timeline
  deadline: Date,
  estimatedDuration: { type: String, enum: ['Less than 1 month', '1-3 months', '3-6 months', '6+ months'] },
  
  // Status & Details
  status: { type: String, enum: ['open', 'in-progress', 'completed', 'cancelled'], default: 'open' },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedFreelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  // Engagement
  applicationsCount: { type: Number, default: 0 },
  viewsCount: { type: Number, default: 0 },
  attachments: [String],
  
  // Visibility
  isUrgent: { type: Boolean, default: false },
  visibility: { type: String, enum: ['public', 'private', 'invite'], default: 'public' },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Application/Proposal Schema
const applicationSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Proposal Details
  proposal: { type: String, required: true },
  bidAmount: { type: Number, required: true },
  bidCurrency: { type: String, default: 'USD' },
  timeline: { type: String, required: true },
  estimatedHours: Number,
  
  // Freelancer Info Snapshot
  freelancerSnapshot: {
    name: String,
    rating: Number,
    previousProjects: Number,
    successRate: Number
  },
  
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'withdrawn'], default: 'pending' },
  appliedAt: { type: Date, default: Date.now },
  responseAt: Date,
  
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Enhanced Chat/Messaging Schema
const messageSchema = new mongoose.Schema({
  conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: String,
  attachments: [{ name: String, url: String }],
  isRead: { type: Boolean, default: false },
  readAt: Date,
  
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Conversation Schema
const conversationSchema = new mongoose.Schema({
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  lastMessage: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' },
  lastMessageAt: Date,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Reviews & Ratings Schema
const reviewSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reviewee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Review Details
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: String,
  comment: String,
  
  // Aspects
  communicationRating: { type: Number, min: 1, max: 5 },
  qualityRating: { type: Number, min: 1, max: 5 },
  timelinessRating: { type: Number, min: 1, max: 5 },
  
  // Response
  response: String,
  responseDate: Date,
  
  createdAt: { type: Date, default: Date.now }
});

// Payment/Transaction Schema
const transactionSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Client
  to: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Freelancer
  
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  platformFee: Number,
  netAmount: Number,
  
  // Payment Details
  paymentMethod: { type: String, enum: ['card', 'bank', 'wallet'], required: true },
  transactionId: String,
  status: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Dispute Schema
const disputeSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  initiator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  defendant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  subject: String,
  description: String,
  amount: Number,
  
  status: { type: String, enum: ['open', 'in-review', 'resolved', 'closed'], default: 'open' },
  resolution: String,
  adminNotes: String,
  resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  createdAt: { type: Date, default: Date.now },
  resolvedAt: Date
});

// Create Models
const User = mongoose.model('User', userSchema);
const Project = mongoose.model('Project', projectSchema);
const Application = mongoose.model('Application', applicationSchema);
const Message = mongoose.model('Message', messageSchema);
const Conversation = mongoose.model('Conversation', conversationSchema);
const Review = mongoose.model('Review', reviewSchema);
const Transaction = mongoose.model('Transaction', transactionSchema);
const Dispute = mongoose.model('Dispute', disputeSchema);

module.exports = { 
  User, 
  Project, 
  Application, 
  Message, 
  Conversation,
  Review, 
  Transaction, 
  Dispute 
};