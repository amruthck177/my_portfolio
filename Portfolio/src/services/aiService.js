const knowledgeBase = require('../data/knowledgeBase');
const portfolioData = require('../data/portfolioData');
const config = require('../config/env');

class AiService {
  /**
   * Process a natural language query for Amruth AI
   */
  static async processQuery(queryText) {
    if (!queryText || typeof queryText !== 'string') {
      return {
        success: false,
        error: 'Query parameter must be a non-empty string'
      };
    }

    const cleanQuery = queryText.trim().toLowerCase();

    // Check if external LLM is configured
    if (config.ai.geminiApiKey) {
      try {
        const externalResponse = await this._callGeminiAPI(queryText);
        if (externalResponse) {
          return {
            success: true,
            provider: 'gemini',
            query: queryText,
            response: externalResponse,
            html: this._formatAsHtml(externalResponse),
            timestamp: new Date().toISOString()
          };
        }
      } catch (err) {
        console.warn('Gemini API call failed, falling back to built-in knowledge engine:', err.message);
      }
    }

    // Built-in intelligent intent engine
    const matchedIntent = this._matchIntent(cleanQuery);
    const data = matchedIntent ? matchedIntent.handler() : knowledgeBase.fallback(cleanQuery);

    return {
      success: true,
      provider: 'knowledge-engine',
      intent: matchedIntent ? matchedIntent.id : 'fallback',
      query: queryText,
      data: data,
      html: this._renderRichHtml(data),
      suggestions: data.suggestions || [
        'Show my projects',
        'Explain AgentFlow AI',
        'What is Amruth currently learning?'
      ],
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Intent scoring algorithm based on keyword token matches
   */
  static _matchIntent(query) {
    let bestMatch = null;
    let highestScore = 0;

    for (const intent of knowledgeBase.intents) {
      let score = 0;
      for (const keyword of intent.keywords) {
        if (query.includes(keyword.toLowerCase())) {
          // Weight multi-word keyword matches higher
          const weight = keyword.split(' ').length;
          score += weight * 2;
        }
      }

      if (score > highestScore) {
        highestScore = score;
        bestMatch = intent;
      }
    }

    // Only return if at least one keyword was matched
    return highestScore > 0 ? bestMatch : null;
  }

  /**
   * Render rich responsive HTML styled for the portfolio theme
   */
  static _renderRichHtml(result) {
    if (!result) return '';

    if (result.type === 'projects_list') {
      const itemsHtml = (result.items || []).map(p => `
        <div class="p-2 rounded bg-surface-container border border-outline-variant/30 flex items-center justify-between">
          <div>
            <span class="text-primary font-bold">${this._escape(p.title)}</span>
            <span class="text-[11px] text-outline block">${this._escape(p.tag)}</span>
          </div>
          <button onclick="openProjectModal('${p.id}')" class="text-secondary text-[12px] underline hover:text-secondary-fixed transition-colors">Inspect</button>
        </div>
      `).join('');

      return `
        <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
          <p class="mb-2 text-on-surface font-medium">${this._escape(result.reply)}</p>
          <div class="flex flex-col gap-2">
            ${itemsHtml}
          </div>
          <div class="mt-2.5 pt-2 border-t border-outline-variant/20 flex flex-wrap gap-1">
            <button onclick="sendQuickPrompt('Explain AgentFlow AI')" class="text-[11px] px-2 py-0.5 rounded bg-surface-container text-secondary border border-secondary/30">Explain AgentFlow</button>
            <button onclick="sendQuickPrompt('Give me GitHub link for SlotSync')" class="text-[11px] px-2 py-0.5 rounded bg-surface-container text-primary border border-primary/30">SlotSync Repo</button>
          </div>
        </div>
      `;
    }

    if (result.type === 'project_detail') {
      const techChips = (result.tech || []).map(t =>
        `<span class="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">${this._escape(t)}</span>`
      ).join(' ');

      return `
        <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-primary font-bold">${this._escape(result.project ? result.project.title : 'Project Details')}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-secondary/15 text-secondary">${this._escape(result.project ? result.project.status : '')}</span>
          </div>
          <p class="text-body-sm mb-2">${this._escape(result.reply)}</p>
          <div class="flex flex-wrap gap-1 mb-2">
            ${techChips}
          </div>
          ${result.github ? `
            <div class="p-2 rounded bg-surface-container border border-outline-variant/30 flex items-center justify-between">
              <span class="text-[11px] text-outline font-mono truncate max-w-[200px]">${this._escape(result.github.replace('https://', ''))}</span>
              <a href="${result.github}" target="_blank" rel="noopener noreferrer" class="text-secondary text-[11px] font-semibold flex items-center gap-0.5 hover:underline">Open ↗</a>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (result.type === 'learning') {
      return `
        <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
          <span class="text-secondary font-bold block mb-1">Active Learning Track:</span>
          <p>${this._escape(result.reply)}</p>
          <div class="mt-2 text-outline text-[11px] border-t border-outline-variant/20 pt-1.5">Queued Systems: PulseForge (Emergency Dispatch) &amp; Diabetic Retinopathy CV Screening.</div>
        </div>
      `;
    }

    if (result.type === 'skills_matrix') {
      return `
        <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
          <p class="font-medium text-on-surface mb-1.5">Amruth's verified skill matrix:</p>
          <ul class="space-y-1 text-[12px]">
            <li>&bull; <strong class="text-primary">Languages:</strong> ${portfolioData.skills.programming.join(', ')}</li>
            <li>&bull; <strong class="text-primary">Web &amp; Backend:</strong> ${portfolioData.skills.webDevelopment.join(', ')}</li>
            <li>&bull; <strong class="text-primary">Databases:</strong> ${portfolioData.skills.databases.join(', ')}</li>
            <li>&bull; <strong class="text-primary">Tools:</strong> ${portfolioData.skills.toolsAndVersioning.join(', ')}</li>
            <li>&bull; <strong class="text-secondary">Currently Learning:</strong> ${portfolioData.skills.currentlyLearning.join(', ')}</li>
          </ul>
        </div>
      `;
    }

    if (result.type === 'education') {
      return `
        <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
          <p class="font-medium text-on-surface mb-1">Academic Credentials:</p>
          <p class="text-[12px] mb-1"><strong>B.Tech AI &amp; ML:</strong> Yenepoya Institute of Technology (2024-2028) &bull; <span class="text-primary font-bold">7.74 CGPA</span></p>
          <p class="text-[12px] text-outline">Class XII: 92.48% &bull; Class X: 92.64%</p>
        </div>
      `;
    }

    // Default / Fallback
    return `
      <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
        ${this._escape(result.reply)}
        <div class="mt-2 pt-2 border-t border-outline-variant/20 flex flex-wrap gap-1">
          <button onclick="sendQuickPrompt('Show my projects')" class="text-[11px] px-2 py-0.5 rounded bg-surface-container text-secondary">Projects</button>
          <button onclick="sendQuickPrompt('What is Amruth currently learning?')" class="text-[11px] px-2 py-0.5 rounded bg-surface-container text-primary">Learning Track</button>
        </div>
      </div>
    `;
  }

  static _formatAsHtml(text) {
    return `
      <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
        ${this._escape(text)}
      </div>
    `;
  }

  static _escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  /**
   * Optional Gemini API integration via HTTP fetch
   */
  static async _callGeminiAPI(userQuery) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.ai.geminiApiKey}`;
    const payload = {
      contents: [
        {
          role: 'user',
          parts: [
            { text: `${knowledgeBase.systemPrompt}\n\nContext:\n${JSON.stringify(portfolioData)}\n\nUser Question: ${userQuery}` }
          ]
        }
      ]
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Gemini API responded with status ${response.status}`);
    }

    const data = await response.json();
    const candidate = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return candidate || null;
  }
}

module.exports = AiService;
