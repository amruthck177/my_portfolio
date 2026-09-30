// src/controllers/chatController.js
'use strict';

const geminiService = require('../services/geminiService');
const fallbackService = require('../services/fallbackService');

function mapToIntent(structured) {
  if (!structured) return 'general';
  if (structured.type === 'project_detail') return structured.data?.project?.id || 'agentflow';
  if (structured.type === 'projects') return 'projects_overview';
  if (structured.type === 'skills') return 'skills';
  if (structured.type === 'education') return 'education';
  if (structured.type === 'certifications') return 'certifications';
  if (structured.type === 'resume') return 'resume';
  return 'general';
}

function generateSimpleHtml(structured) {
  if (!structured) return '';
  let content = structured.text || '';
  if (structured.type === 'project_detail' && structured.data?.project) {
    content += ` <div><strong>${structured.data.project.title}</strong>: ${structured.data.project.overview || ''}</div>`;
  } else if (structured.type === 'projects' && Array.isArray(structured.data?.projects)) {
    content += ` <ul>${structured.data.projects.map(p => `<li>${p.title}</li>`).join('')}</ul>`;
  }
  return `<div>${content}</div>`;
}

class ChatController {
  static async chat(req, res, next) {
    try {
      const userMessage = req.sanitizedQuery || req.body?.message || req.body?.query;
      const history = Array.isArray(req.body?.history) ? req.body.history.slice(-10) : [];

      const isSse = req.headers.accept && req.headers.accept.includes('text/event-stream');

      if (isSse) {
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.setHeader('X-Accel-Buffering', 'no');
        if (typeof res.flushHeaders === 'function') {
          res.flushHeaders();
        }

        let streamFinished = false;
        try {
          await geminiService.streamChatResponse({
            message: userMessage,
            history,
            onChunk: (chunk) => {
              res.write(`event: chunk\ndata: ${JSON.stringify({ text: chunk })}\n\n`);
            },
            onDone: (structured) => {
              streamFinished = true;
              res.write(`event: done\ndata: ${JSON.stringify({ provider: 'gemini', structured })}\n\n`);
              res.end();
            }
          });
        } catch (err) {
          console.warn('[chatController] Gemini failed or key missing, falling back:', err.message);
          if (!streamFinished) {
            const fallbackStructured = fallbackService.getFallbackResponse(userMessage);
            res.write(`event: done\ndata: ${JSON.stringify({ provider: 'fallback', structured: fallbackStructured })}\n\n`);
            res.end();
          }
        }
      } else {
        // Standard JSON response
        try {
          const structured = await geminiService.streamChatResponse({
            message: userMessage,
            history
          });
          return res.status(200).json({
            success: true,
            provider: 'gemini',
            structured,
            intent: mapToIntent(structured),
            html: generateSimpleHtml(structured),
            suggestions: structured.followups || [],
            response: structured.text,
            data: structured.data,
            followups: structured.followups
          });
        } catch (err) {
          console.warn('[chatController] Gemini failed, falling back:', err.message);
          const structured = fallbackService.getFallbackResponse(userMessage);
          return res.status(200).json({
            success: true,
            provider: 'fallback',
            structured,
            intent: mapToIntent(structured),
            html: generateSimpleHtml(structured),
            suggestions: structured.followups || [],
            response: structured.text,
            data: structured.data,
            followups: structured.followups
          });
        }
      }
    } catch (err) {
      next(err);
    }
  }

  static getSuggestions(req, res) {
    return res.status(200).json({
      success: true,
      suggestions: [
        'Show all projects',
        'Explain AgentFlow AI',
        'Give me GitHub link for SlotSync',
        'Which projects use Python?',
        'What technologies does Amruth know?',
        'What is Amruth currently learning?',
        'What certifications does Amruth have?',
        'Where does Amruth study?',
        'Show me his resume',
        'Is PulseForge completed?'
      ]
    });
  }
}

module.exports = ChatController;
