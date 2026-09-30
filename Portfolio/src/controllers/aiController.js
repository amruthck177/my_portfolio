const AiService = require('../services/aiService');

class AiController {
  static async chat(req, res, next) {
    try {
      const query = req.sanitizedQuery;
      const result = await AiService.processQuery(query);

      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }

  static getSuggestions(req, res) {
    res.status(200).json({
      success: true,
      suggestions: [
        'Show my projects',
        'Explain AgentFlow AI',
        'Give me GitHub link for SlotSync',
        'What is Amruth currently learning?',
        'What are Amruth\'s skills and tech stack?',
        'Tell me about his academic background'
      ]
    });
  }
}

module.exports = AiController;
