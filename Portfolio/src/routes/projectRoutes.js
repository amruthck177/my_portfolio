const express = require('express');
const ProjectController = require('../controllers/projectController');

const router = express.Router();

router.get('/', ProjectController.getProjects);
router.get('/roadmap', ProjectController.getRoadmap);
router.get('/stats', ProjectController.getStats);
router.get('/:id', ProjectController.getProjectById);

module.exports = router;
