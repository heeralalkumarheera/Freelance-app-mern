// Seed data script to populate database with professional sample data
const mongoose = require('mongoose');
const { User, FreelancerProfile, ClientProfile, Project } = require('./Schema');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb+srv://heeralalkumarheera_db_user:Heera%401234@campuseventhub.kzgxjc0.mongodb.net/freelancer_db?retryWrites=true&w=majority';

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if data already exists
    const existingProjects = await Project.countDocuments();
    if (existingProjects > 0) {
      console.log('⚠️  Database already has projects. Skipping seed...');
      process.exit(0);
    }

    // Create sample client user
    const hashedPassword = await bcrypt.hash('demo123', 10);
    
    const clientUser = await User.create({
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'client@demo.com',
      password: hashedPassword,
      role: 'client'
    });

    await ClientProfile.create({
      user: clientUser._id,
      companyName: 'TechStart Inc.',
      companyDescription: 'Innovative startup building the future of technology',
      companySize: '10-50',
      industry: 'Technology',
      location: 'San Francisco, CA',
      verifiedPayment: true
    });

    // Create sample freelancer users
    const freelancer1 = await User.create({
      firstName: 'Alex',
      lastName: 'Chen',
      email: 'alex@demo.com',
      password: hashedPassword,
      role: 'freelancer'
    });

    await FreelancerProfile.create({
      user: freelancer1._id,
      headline: 'Full-Stack Developer | React & Node.js Expert',
      bio: 'Experienced developer with 5+ years building scalable web applications',
      hourlyRate: 75,
      skills: [
        { name: 'React', endorsements: 15 },
        { name: 'Node.js', endorsements: 12 },
        { name: 'MongoDB', endorsements: 10 }
      ],
      languages: [{ language: 'English', proficiency: 'native' }]
    });

    const freelancer2 = await User.create({
      firstName: 'Maria',
      lastName: 'Garcia',
      email: 'maria@demo.com',
      password: hashedPassword,
      role: 'freelancer'
    });

    await FreelancerProfile.create({
      user: freelancer2._id,
      headline: 'UI/UX Designer | Creating Beautiful Experiences',
      bio: 'Passionate designer focused on user-centered design and modern aesthetics',
      hourlyRate: 60,
      skills: [
        { name: 'Figma', endorsements: 20 },
        { name: 'Adobe XD', endorsements: 18 },
        { name: 'UI Design', endorsements: 25 }
      ],
      languages: [{ language: 'English', proficiency: 'fluent' }, { language: 'Spanish', proficiency: 'native' }]
    });

    // Create sample professional projects
    const sampleProjects = [
      {
        client: clientUser._id,
        title: 'Build a Modern E-commerce Website',
        description: 'Looking for an experienced full-stack developer to build a responsive e-commerce platform with product catalog, shopping cart, and payment integration. Must have experience with React, Node.js, and payment gateways like Stripe.',
        category: 'Web Development',
        subcategory: 'E-commerce',
        priceType: 'fixed',
        budget: 3500,
        skillsRequired: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Responsive Design'],
        experienceLevel: 'intermediate',
        estimatedDuration: '4-6 weeks',
        status: 'open',
        visibility: 'public'
      },
      {
        client: clientUser._id,
        title: 'Mobile App UI/UX Design',
        description: 'Need a talented UI/UX designer to create modern, user-friendly designs for our fitness tracking mobile app. Deliverables include wireframes, high-fidelity mockups, and a complete design system in Figma.',
        category: 'Design',
        subcategory: 'Mobile UI',
        priceType: 'fixed',
        budget: 2000,
        skillsRequired: ['Figma', 'UI Design', 'Mobile Design', 'Prototyping'],
        experienceLevel: 'intermediate',
        estimatedDuration: '3-4 weeks',
        status: 'open',
        visibility: 'public',
        isUrgent: true
      },
      {
        client: clientUser._id,
        title: 'Python Data Analysis Script',
        description: 'Seeking a Python developer to create a data analysis script that processes CSV files, generates statistical reports, and visualizes data using matplotlib/seaborn. Should be well-documented and easy to maintain.',
        category: 'Data Science',
        subcategory: 'Data Analysis',
        priceType: 'fixed',
        budget: 800,
        skillsRequired: ['Python', 'Pandas', 'Data Visualization', 'Statistics'],
        experienceLevel: 'entry',
        estimatedDuration: '1-2 weeks',
        status: 'open',
        visibility: 'public'
      },
      {
        client: clientUser._id,
        title: 'Content Writing for Tech Blog',
        description: 'Looking for a technical writer to create high-quality blog posts about web development, cloud computing, and emerging technologies. Must have strong technical knowledge and excellent writing skills.',
        category: 'Writing',
        subcategory: 'Technical Writing',
        priceType: 'hourly',
        budget: 30,
        maxBudget: 50,
        skillsRequired: ['Technical Writing', 'SEO', 'Web Development Knowledge'],
        experienceLevel: 'intermediate',
        estimatedDuration: 'Ongoing',
        status: 'open',
        visibility: 'public'
      },
      {
        client: clientUser._id,
        title: 'React Native Mobile App Development',
        description: 'Need an experienced React Native developer to build a cross-platform mobile app for both iOS and Android. App should include authentication, real-time updates, and push notifications.',
        category: 'Mobile Development',
        subcategory: 'React Native',
        priceType: 'fixed',
        budget: 5000,
        skillsRequired: ['React Native', 'Firebase', 'Push Notifications', 'iOS', 'Android'],
        experienceLevel: 'expert',
        estimatedDuration: '8-10 weeks',
        status: 'open',
        visibility: 'public'
      },
      {
        client: clientUser._id,
        title: 'Logo Design for Startup',
        description: 'Creative logo designer needed for a new tech startup. Looking for modern, minimal design that represents innovation and trust. Multiple concepts and revisions included.',
        category: 'Design',
        subcategory: 'Logo Design',
        priceType: 'fixed',
        budget: 500,
        skillsRequired: ['Adobe Illustrator', 'Logo Design', 'Branding', 'Creative Design'],
        experienceLevel: 'intermediate',
        estimatedDuration: '1 week',
        status: 'open',
        visibility: 'public'
      },
      {
        client: clientUser._id,
        title: 'SEO Optimization for WordPress Site',
        description: 'Looking for an SEO expert to optimize our WordPress website. Need comprehensive on-page SEO, technical SEO audit, and implementation of best practices to improve search rankings.',
        category: 'Marketing',
        subcategory: 'SEO',
        priceType: 'fixed',
        budget: 1200,
        skillsRequired: ['SEO', 'WordPress', 'Google Analytics', 'Technical SEO'],
        experienceLevel: 'intermediate',
        estimatedDuration: '2-3 weeks',
        status: 'open',
        visibility: 'public'
      },
      {
        client: clientUser._id,
        title: 'API Integration & Documentation',
        description: 'Need a backend developer to integrate multiple third-party APIs (payment, email, SMS) into our existing Node.js application and create comprehensive API documentation.',
        category: 'Web Development',
        subcategory: 'Backend Development',
        priceType: 'hourly',
        budget: 50,
        maxBudget: 80,
        skillsRequired: ['Node.js', 'REST API', 'API Integration', 'Documentation'],
        experienceLevel: 'intermediate',
        estimatedDuration: '2-3 weeks',
        status: 'open',
        visibility: 'public'
      }
    ];

    await Project.insertMany(sampleProjects);

    console.log('✅ Successfully seeded database with professional sample data!');
    console.log(`📝 Created ${sampleProjects.length} sample projects`);
    console.log('🔐 Demo client login: client@demo.com / demo123');
    console.log('🔐 Demo freelancer login: alex@demo.com / demo123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
