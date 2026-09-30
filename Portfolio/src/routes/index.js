const express = require('express');
const healthRoutes = require('./healthRoutes');
const profileRoutes = require('./profileRoutes');
const projectRoutes = require('./projectRoutes');
const contactRoutes = require('./contactRoutes');
const aiRoutes = require('./aiRoutes');
const chatRoutes = require('./chatRoutes');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/profile', profileRoutes);
router.use('/projects', projectRoutes);
router.use('/contact', contactRoutes);
router.use('/ai', aiRoutes);
router.use('/chat', chatRoutes);

// Root API Discovery index
router.get('/', (req, res) => {
  res.status(200).json({
    service: 'Amruth CK Engineering Portfolio API',
    version: '1.0.0',
    documentation: 'See README.md for complete schemas and query parameters',
    endpoints: {
      health: 'GET /api/health',
      profile: 'GET /api/profile',
      skills: 'GET /api/profile/skills',
      education: 'GET /api/profile/education',
      certifications: 'GET /api/profile/certifications',
      achievements: 'GET /api/profile/achievements',
      milestones: 'GET /api/profile/milestones',
      resumeDownload: 'GET /api/profile/resume',
      projects: 'GET /api/projects',
      projectDetail: 'GET /api/projects/:id',
      projectRoadmap: 'GET /api/projects/roadmap',
      projectStats: 'GET /api/projects/stats',
      aiChat: 'POST /api/ai/chat',
      aiSuggestions: 'GET /api/ai/suggestions',
      contactSend: 'POST /api/contact',
      contactList: 'GET /api/contact'
    }
  });
});

module.exports = router;
