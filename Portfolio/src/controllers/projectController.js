const ProjectService = require('../services/projectService');

class ProjectController {
  static getProjects(req, res) {
    const filters = {
      featured: req.query.featured,
      tag: req.query.tag,
      tech: req.query.tech,
      search: req.query.search
    };

    const projects = ProjectService.getAllProjects(filters);

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  }

  static getProjectById(req, res) {
    const { id } = req.params;
    const project = ProjectService.getProjectById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: `Project not found with identifier '${id}'. Available project ids: agentflow, campusredressal, tradedesk, slotsync, groundtruth.`
      });
    }

    res.status(200).json({
      success: true,
      data: project
    });
  }

  static getRoadmap(req, res) {
    const roadmap = ProjectService.getRoadmap();
    res.status(200).json({
      success: true,
      count: roadmap.length,
      data: roadmap
    });
  }

  static getStats(req, res) {
    const stats = ProjectService.getStats();
    res.status(200).json({
      success: true,
      data: stats
    });
  }
}

module.exports = ProjectController;
