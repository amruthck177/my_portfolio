const path = require('path');
const fs = require('fs');
const portfolioData = require('../data/portfolioData');

class ProfileController {
  static getProfile(req, res) {
    res.status(200).json({
      success: true,
      data: portfolioData.profile
    });
  }

  static getSkills(req, res) {
    res.status(200).json({
      success: true,
      data: portfolioData.skills
    });
  }

  static getCertifications(req, res) {
    res.status(200).json({
      success: true,
      data: portfolioData.certifications
    });
  }

  static getEducation(req, res) {
    res.status(200).json({
      success: true,
      data: portfolioData.education
    });
  }

  static getAchievements(req, res) {
    res.status(200).json({
      success: true,
      data: portfolioData.achievements
    });
  }

  static getMilestones(req, res) {
    res.status(200).json({
      success: true,
      data: portfolioData.milestones
    });
  }

  static downloadResume(req, res) {
    // Try docx first, then pdf fallback
    const docxPath = path.resolve(__dirname, '../../public/Amruth_CK_Resume.docx');
    const pdfPath  = path.resolve(__dirname, '../../public/resume.pdf');

    if (fs.existsSync(docxPath)) {
      res.setHeader('Content-Disposition', 'attachment; filename="Amruth_CK_Resume_2Page.docx"');
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      return res.sendFile(docxPath);
    }

    if (fs.existsSync(pdfPath)) {
      return res.download(pdfPath, 'Amruth_CK_Engineering_Resume.pdf');
    }

    // Fallback: return structured CV data as JSON
    res.status(200).json({
      success: true,
      message: 'Resume file is being finalized. Here is the verified structured CV.',
      resume: {
        personal: portfolioData.profile,
        education: portfolioData.education,
        projects: portfolioData.projects,
        skills: portfolioData.skills,
        certifications: portfolioData.certifications,
        achievements: portfolioData.achievements
      }
    });
  }
}

module.exports = ProfileController;
