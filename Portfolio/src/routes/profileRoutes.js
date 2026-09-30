const express = require('express');
const ProfileController = require('../controllers/profileController');

const router = express.Router();

router.get('/', ProfileController.getProfile);
router.get('/skills', ProfileController.getSkills);
router.get('/certifications', ProfileController.getCertifications);
router.get('/education', ProfileController.getEducation);
router.get('/achievements', ProfileController.getAchievements);
router.get('/milestones', ProfileController.getMilestones);
router.get('/resume', ProfileController.downloadResume);

module.exports = router;
