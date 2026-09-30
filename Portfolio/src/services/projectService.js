const portfolioData = require('../data/portfolioData');

class ProjectService {
  /**
   * Retrieve all projects with optional filtering
   */
  static getAllProjects(filters = {}) {
    let projects = [...portfolioData.projects];

    if (filters.featured === 'true' || filters.featured === true) {
      projects = projects.filter(p => p.isFeatured);
    }

    if (filters.tag) {
      const searchTag = filters.tag.toLowerCase();
      projects = projects.filter(p => p.tag.toLowerCase().includes(searchTag));
    }

    if (filters.tech) {
      const searchTech = filters.tech.toLowerCase();
      projects = projects.filter(p =>
        p.techStack.some(t => t.toLowerCase().includes(searchTech))
      );
    }

    if (filters.search) {
      const q = filters.search.toLowerCase();
      projects = projects.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some(t => t.toLowerCase().includes(q))
      );
    }

    return projects;
  }

  /**
   * Find project by ID or slug
   */
  static getProjectById(idOrSlug) {
    if (!idOrSlug) return null;
    const lower = idOrSlug.toLowerCase();
    return (
      portfolioData.projects.find(
        p => p.id.toLowerCase() === lower || p.slug.toLowerCase() === lower
      ) || null
    );
  }

  /**
   * Get planned / roadmap projects
   */
  static getRoadmap() {
    return portfolioData.roadmap;
  }

  /**
   * Get portfolio system stats
   */
  static getStats() {
    return {
      projectsCount: portfolioData.projects.length,
      featuredCount: portfolioData.projects.filter(p => p.isFeatured).length,
      roadmapCount: portfolioData.roadmap.length,
      skillsCount: Object.values(portfolioData.skills).flat().length,
      certificationsCount:
        portfolioData.certifications.featured.length +
        portfolioData.certifications.institutional.length,
      academic: portfolioData.profile.stats
    };
  }
}

module.exports = ProjectService;
