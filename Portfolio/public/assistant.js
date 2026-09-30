// public/assistant.js
// Amruth AI - Interactive Portfolio Assistant
// Handles chat panel state, SSE streaming, structured rich components, sessionStorage, and accessibility.
'use strict';

(function () {
  const STORAGE_KEY = 'amruth_ai_chat_session';
  const MAX_HISTORY_TURNS = 10;

  let assistantOpen = false;
  let isGenerating = false;
  let lastFailedMessage = null;
  let previousActiveElement = null;

  // In-memory conversation history for context: [{ role: 'user'|'model', text: string }]
  let conversationHistory = [];

  // ── Escape HTML helper ───────────────────────────────────────────────────────
  function escapeHTML(str) {
    if (!str) return '';
    return String(str).replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  // ── Session Storage Management ──────────────────────────────────────────────
  function saveSession(htmlContent) {
    try {
      const data = {
        html: htmlContent,
        history: conversationHistory.slice(-MAX_HISTORY_TURNS * 2)
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {
      // Storage quota or private browsing limitation
    }
  }

  function loadSession() {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (!saved) return false;
      const data = JSON.parse(saved);
      if (data && data.html) {
        const stream = document.getElementById('ai-chat-stream');
        if (stream) {
          stream.innerHTML = data.html;
          conversationHistory = Array.isArray(data.history) ? data.history : [];
          stream.scrollTop = stream.scrollHeight;
          return true;
        }
      }
    } catch (_) {
      // Corrupt session data
    }
    return false;
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
    conversationHistory = [];
  }

  // ── Panel Open / Close & Focus Trap ─────────────────────────────────────────
  function toggleAssistant() {
    assistantOpen = !assistantOpen;
    const panel = document.getElementById('ai-panel');
    const launcher = document.getElementById('ai-launcher');
    const input = document.getElementById('ai-input');

    if (!panel) return;

    if (assistantOpen) {
      previousActiveElement = document.activeElement;
      panel.classList.remove('scale-95', 'opacity-0', 'pointer-events-none');
      panel.classList.add('scale-100', 'opacity-100', 'pointer-events-auto');
      panel.setAttribute('aria-hidden', 'false');
      if (launcher) launcher.setAttribute('aria-expanded', 'true');

      // Scroll chat to bottom
      const stream = document.getElementById('ai-chat-stream');
      if (stream) stream.scrollTop = stream.scrollHeight;

      if (input) {
        setTimeout(() => input.focus(), 100);
      }
    } else {
      panel.classList.remove('scale-100', 'opacity-100', 'pointer-events-auto');
      panel.classList.add('scale-95', 'opacity-0', 'pointer-events-none');
      panel.setAttribute('aria-hidden', 'true');
      if (launcher) launcher.setAttribute('aria-expanded', 'false');

      if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
        previousActiveElement.focus();
      }
    }
  }

  function openAssistant(prefillPrompt) {
    if (!assistantOpen) {
      toggleAssistant();
    }
    if (prefillPrompt) {
      sendUserMessage(prefillPrompt);
    }
  }

  function clearAssistantChat() {
    clearSession();
    const stream = document.getElementById('ai-chat-stream');
    if (!stream) return;

    stream.innerHTML = `
      <div class="flex flex-col gap-1 items-start">
        <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm max-w-[90%]">
          Hi! I'm Amruth's portfolio assistant. Ask me about his projects, skills, certifications, education, or GitHub repositories.
        </div>
        <span class="font-label-sm text-[9px] text-outline ml-1">Amruth AI &middot; Ready</span>
      </div>
      <div id="ai-suggestion-chips" class="flex flex-col gap-1.5 pt-1">
        <span class="font-label-sm text-[10px] text-outline uppercase tracking-wider">Suggested Queries</span>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="sendQuickPrompt('Show all projects')" class="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 hover:border-secondary/50 text-on-surface font-label-sm text-label-sm transition-all text-left">
            Show all projects
          </button>
          <button type="button" onclick="sendQuickPrompt('Explain AgentFlow AI')" class="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 hover:border-primary/50 text-on-surface font-label-sm text-label-sm transition-all text-left">
            Explain AgentFlow AI
          </button>
          <button type="button" onclick="sendQuickPrompt('Give me GitHub link for SlotSync')" class="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 hover:border-secondary/50 text-on-surface font-label-sm text-label-sm transition-all text-left">
            Give me GitHub link for SlotSync
          </button>
          <button type="button" onclick="sendQuickPrompt('What is Amruth currently learning?')" class="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 hover:border-primary/50 text-on-surface font-label-sm text-label-sm transition-all text-left">
            What is Amruth currently learning?
          </button>
          <button type="button" onclick="sendQuickPrompt('Show me his resume')" class="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 hover:border-secondary/50 text-on-surface font-label-sm text-label-sm transition-all text-left">
            Show me his resume
          </button>
        </div>
      </div>
      <div id="ai-typing" class="hidden flex items-center gap-1.5 p-2.5 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 w-16">
        <span class="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce"></span>
        <span class="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce [animation-delay:0.2s]"></span>
        <span class="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce [animation-delay:0.4s]"></span>
      </div>
    `;

    const input = document.getElementById('ai-input');
    if (input) input.focus();
  }

  function sendQuickPrompt(promptText) {
    if (!promptText || isGenerating) return;
    sendUserMessage(promptText);
  }

  function handleAssistantSubmit(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (isGenerating) return;

    const input = document.getElementById('ai-input');
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;
    input.value = '';
    sendUserMessage(val);
  }

  function retryLastMessage() {
    if (!lastFailedMessage || isGenerating) return;
    const msg = lastFailedMessage;
    lastFailedMessage = null;

    // Remove the error box
    const errBox = document.getElementById('ai-error-box');
    if (errBox) errBox.remove();

    sendUserMessage(msg, true);
  }

  // ── Set Generating State ─────────────────────────────────────────────────────
  function setGenerating(generating) {
    isGenerating = generating;
    const input = document.getElementById('ai-input');
    const submitBtn = document.querySelector('#ai-panel button[type="submit"]');

    if (input) {
      input.disabled = generating;
      if (!generating) input.focus();
    }
    if (submitBtn) {
      submitBtn.disabled = generating;
      submitBtn.classList.toggle('opacity-50', generating);
      submitBtn.classList.toggle('cursor-not-allowed', generating);
    }
  }

  // ── Rich Component Renderers ─────────────────────────────────────────────────

  function renderProjectsComponent(projects) {
    if (!Array.isArray(projects) || projects.length === 0) return '';
    const items = projects.map(p => {
      const techChips = (p.techStack || []).slice(0, 3).map(t =>
        `<span class="px-1.5 py-0.5 rounded bg-surface-container-high border border-outline-variant/30 text-[10px] text-on-surface-variant font-mono">${escapeHTML(t)}</span>`
      ).join('');

      return `
        <div class="p-2.5 rounded-lg bg-surface-container border border-outline-variant/30 flex flex-col gap-1.5 hover:border-secondary/40 transition-colors">
          <div class="flex items-center justify-between gap-1">
            <span class="font-headline-sm text-[13px] font-bold text-on-surface">${escapeHTML(p.title)}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded ${p.status === 'Completed' ? 'bg-secondary/15 text-secondary' : 'bg-primary/10 text-primary'} font-label-sm">${escapeHTML(p.status || p.tag)}</span>
          </div>
          <p class="text-[11px] text-on-surface-variant leading-snug line-clamp-2">${escapeHTML(p.overview || p.summary)}</p>
          <div class="flex flex-wrap gap-1 mt-0.5">
            ${techChips}
          </div>
          <div class="flex items-center justify-between pt-1.5 mt-1 border-t border-outline-variant/20 text-[11px]">
            <button type="button" onclick="openProjectModal('${escapeHTML(p.id)}')" class="inline-flex items-center gap-1 text-secondary hover:underline font-medium">
              <span class="material-symbols-outlined text-[14px]">visibility</span>
              <span>Inspect</span>
            </button>
            ${p.github ? `
              <a href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface font-mono">
                <span>GitHub</span>
                <span class="material-symbols-outlined text-[12px]">open_in_new</span>
              </a>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="flex flex-col gap-2 mt-2 w-full">
        ${items}
      </div>
    `;
  }

  function renderProjectDetailComponent(project) {
    if (!project) return '';
    const techBadges = (project.techStack || []).map(t =>
      `<span class="px-2 py-0.5 rounded bg-surface-container-high border border-outline-variant/30 text-[11px] text-on-surface-variant font-mono">${escapeHTML(t)}</span>`
    ).join(' ');

    const features = Array.isArray(project.keyFeatures) ? project.keyFeatures.map(f =>
      `<li class="text-[11px] text-on-surface-variant">&bull; ${escapeHTML(f)}</li>`
    ).join('') : '';

    return `
      <div class="mt-2 p-3 rounded-lg bg-surface-container border border-secondary/30 flex flex-col gap-2 w-full">
        <div class="flex items-center justify-between">
          <h5 class="font-bold text-[14px] text-primary">${escapeHTML(project.title)}</h5>
          <span class="text-[10px] px-2 py-0.5 rounded bg-secondary/15 text-secondary font-label-sm">${escapeHTML(project.tag || 'Project')}</span>
        </div>
        <p class="text-[12px] text-on-surface leading-relaxed">${escapeHTML(project.overview || project.summary)}</p>
        
        ${project.problem ? `
          <div class="text-[11px] bg-surface-container-low p-2 rounded border border-outline-variant/20">
            <strong class="text-secondary block mb-0.5">Problem Solved:</strong>
            <span class="text-on-surface-variant">${escapeHTML(project.problem)}</span>
          </div>
        ` : ''}

        ${features ? `
          <div class="mt-1">
            <span class="text-[11px] font-semibold text-on-surface block mb-1">Key Highlights:</span>
            <ul class="space-y-0.5 pl-1">
              ${features}
            </ul>
          </div>
        ` : ''}

        <div class="flex flex-wrap gap-1 mt-1">
          ${techBadges}
        </div>

        <div class="flex items-center justify-between pt-2 mt-1 border-t border-outline-variant/20 text-[12px]">
          <button type="button" onclick="openProjectModal('${escapeHTML(project.id)}')" class="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-secondary/15 text-secondary hover:bg-secondary/25 transition-colors font-medium">
            <span class="material-symbols-outlined text-[14px]">open_in_full</span>
            <span>Open in Deep Modal</span>
          </button>
          ${project.github ? `
            <a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-primary hover:underline font-mono">
              <span>View Code</span>
              <span class="material-symbols-outlined text-[13px]">open_in_new</span>
            </a>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderRepoComponent(repo) {
    if (!repo) return '';
    return `
      <div class="mt-2 p-3 rounded-lg bg-surface-container border border-secondary/40 flex items-center justify-between w-full">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-surface-container-high border border-outline-variant/40 flex items-center justify-center text-primary">
            <span class="material-symbols-outlined text-[18px]">code</span>
          </div>
          <div>
            <div class="font-bold text-[13px] text-on-surface">${escapeHTML(repo.title || 'Repository')}</div>
            <div class="font-mono text-[11px] text-outline">${escapeHTML(repo.handle || repo.url)}</div>
          </div>
        </div>
        <a href="${escapeHTML(repo.url)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary hover:bg-secondary-fixed text-[11px] font-medium inline-flex items-center gap-1 transition-colors">
          <span>Open</span>
          <span class="material-symbols-outlined text-[12px]">open_in_new</span>
        </a>
      </div>
    `;
  }

  function renderSkillsComponent(skills) {
    if (!skills) return '';
    const group = (label, list, isLearning) => {
      if (!Array.isArray(list) || list.length === 0) return '';
      const chips = list.map(item =>
        `<span class="px-2 py-0.5 rounded text-[11px] font-mono ${isLearning ? 'bg-secondary/20 text-secondary border border-secondary/40 font-semibold' : 'bg-surface-container-high border border-outline-variant/30 text-on-surface'}">${escapeHTML(item)}</span>`
      ).join(' ');
      return `
        <div>
          <span class="text-[10px] uppercase tracking-wider font-semibold ${isLearning ? 'text-secondary' : 'text-outline'} block mb-1">${escapeHTML(label)}:</span>
          <div class="flex flex-wrap gap-1">${chips}</div>
        </div>
      `;
    };

    return `
      <div class="mt-2 p-3 rounded-lg bg-surface-container border border-outline-variant/30 flex flex-col gap-2.5 w-full">
        ${group('Languages', skills.languages)}
        ${group('Web & Backend', skills.webFrameworks)}
        ${group('Databases', skills.databases)}
        ${group('Developer Tools', skills.tools)}
        ${group('Active Learning Focus (Not Claimed as Expert)', skills.currentlyLearning, true)}
      </div>
    `;
  }

  function renderCertificationsComponent(certs) {
    if (!Array.isArray(certs) || certs.length === 0) return '';
    const items = certs.map(c => `
      <div class="p-2 rounded bg-surface-container border border-outline-variant/30 flex items-center justify-between text-[11px]">
        <div class="flex flex-col">
          <span class="font-medium text-on-surface">${escapeHTML(c.title)}</span>
          <span class="text-outline text-[10px]">${escapeHTML(c.issuer || 'Professional Issuer')}</span>
        </div>
        <span class="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-label-sm shrink-0">Verified</span>
      </div>
    `).join('');

    return `
      <div class="mt-2 flex flex-col gap-1.5 w-full max-h-48 overflow-y-auto pr-1">
        ${items}
      </div>
    `;
  }

  function renderEducationComponent(edu) {
    if (!Array.isArray(edu) || edu.length === 0) return '';
    const items = edu.map(e => `
      <div class="p-2.5 rounded-lg bg-surface-container border border-outline-variant/30 flex flex-col gap-1">
        <div class="flex items-center justify-between">
          <span class="font-bold text-[12px] text-on-surface">${escapeHTML(e.level)}</span>
          <span class="px-1.5 py-0.5 rounded bg-secondary/15 text-secondary text-[10px] font-semibold">${escapeHTML(e.score)}</span>
        </div>
        ${e.institution ? `<span class="text-[11px] text-on-surface-variant">${escapeHTML(e.institution)}</span>` : ''}
        ${e.period ? `<span class="text-[10px] text-outline font-mono">${escapeHTML(e.period)}</span>` : ''}
      </div>
    `).join('');

    return `
      <div class="mt-2 flex flex-col gap-2 w-full">
        ${items}
      </div>
    `;
  }

  function renderResumeComponent(resume) {
    const url = (resume && resume.url) || '/Amruth_CK_Resume.docx';
    const filename = (resume && resume.filename) || 'Amruth_CK_Resume.docx';
    return `
      <div class="mt-2 p-3 rounded-lg bg-surface-container border border-secondary/40 flex items-center justify-between w-full">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-secondary/15 border border-secondary/40 flex items-center justify-center text-secondary">
            <span class="material-symbols-outlined text-[18px]">description</span>
          </div>
          <div>
            <div class="font-bold text-[12px] text-on-surface">${escapeHTML(filename)}</div>
            <div class="text-[10px] text-outline">Verified Engineering Resume · DOCX</div>
          </div>
        </div>
        <a href="${escapeHTML(url)}" download="${escapeHTML(filename)}" class="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary hover:bg-secondary-fixed text-[11px] font-medium inline-flex items-center gap-1 transition-colors">
          <span class="material-symbols-outlined text-[13px]">download</span>
          <span>Download</span>
        </a>
      </div>
    `;
  }

  function renderFollowups(followups) {
    if (!Array.isArray(followups) || followups.length === 0) return '';
    const chips = followups.slice(0, 4).map(f =>
      `<button type="button" onclick="sendQuickPrompt('${escapeHTML(f).replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 hover:border-secondary/50 text-on-surface font-label-sm text-[11px] transition-all text-left">
        ${escapeHTML(f)}
      </button>`
    ).join(' ');

    return `
      <div class="flex flex-col gap-1.5 pt-2 mt-2 border-t border-outline-variant/20 w-full">
        <span class="font-label-sm text-[9px] text-outline uppercase tracking-wider">Suggested Follow-ups</span>
        <div class="flex flex-wrap gap-1.5">
          ${chips}
        </div>
      </div>
    `;
  }

  // Build the complete bot response bubble from structured object
  function buildStructuredHtml(structured, provider) {
    const textHtml = structured.text ? `<p class="leading-relaxed whitespace-pre-line text-on-surface text-[12px]">${escapeHTML(structured.text)}</p>` : '';
    let componentHtml = '';

    if (structured.type === 'projects' && structured.data?.projects) {
      componentHtml = renderProjectsComponent(structured.data.projects);
    } else if (structured.type === 'project_detail' && structured.data?.project) {
      componentHtml = renderProjectDetailComponent(structured.data.project);
    } else if (structured.type === 'repo' && structured.data?.repo) {
      componentHtml = renderRepoComponent(structured.data.repo);
    } else if (structured.type === 'skills' && structured.data?.skills) {
      componentHtml = renderSkillsComponent(structured.data.skills);
    } else if (structured.type === 'certifications' && structured.data?.certifications) {
      componentHtml = renderCertificationsComponent(structured.data.certifications);
    } else if (structured.type === 'education' && structured.data?.education) {
      componentHtml = renderEducationComponent(structured.data.education);
    } else if (structured.type === 'resume' && structured.data?.resume) {
      componentHtml = renderResumeComponent(structured.data.resume);
    }

    const followupsHtml = renderFollowups(structured.followups);
    const providerBadge = provider === 'gemini' ? 'Amruth AI &middot; Gemini Powered' : 'Amruth AI &middot; Verified Engine';

    return `
      <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
        ${textHtml}
        ${componentHtml}
        ${followupsHtml}
      </div>
      <span class="font-label-sm text-[9px] text-outline ml-1">${providerBadge}</span>
    `;
  }

  // ── Core Send Message Routine ────────────────────────────────────────────────
  async function sendUserMessage(msgText, isRetry = false) {
    const stream = document.getElementById('ai-chat-stream');
    const typing = document.getElementById('ai-typing');
    if (!stream || !typing) return;

    // Remove existing suggestion chips from previous turn
    const oldChips = document.getElementById('ai-suggestion-chips');
    if (oldChips) oldChips.remove();

    // Remove any previous retry box
    const oldErr = document.getElementById('ai-error-box');
    if (oldErr) oldErr.remove();

    if (!isRetry) {
      // Append User Message Bubble
      const userWrap = document.createElement('div');
      userWrap.className = 'flex flex-col gap-1 items-end';
      userWrap.innerHTML = `
        <div class="p-2.5 px-3 rounded-xl rounded-tr-sm bg-primary text-on-primary font-body-sm text-body-sm max-w-[85%] break-words">
          ${escapeHTML(msgText)}
        </div>
        <span class="font-label-sm text-[9px] text-outline mr-1">You</span>
      `;
      stream.insertBefore(userWrap, typing);
      conversationHistory.push({ role: 'user', text: msgText });
    }

    // Show Typing indicator
    typing.classList.remove('hidden');
    stream.scrollTop = stream.scrollHeight;
    setGenerating(true);

    let botWrap = null;
    let textContainer = null;
    let accumulatedText = '';
    let parsedStructured = null;
    let activeProvider = 'gemini';

    try {
      // Attempt SSE streaming call first
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/event-stream'
        },
        body: JSON.stringify({
          message: msgText,
          history: conversationHistory.slice(-MAX_HISTORY_TURNS)
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      const contentType = response.headers.get('content-type') || '';

      if (contentType.includes('text/event-stream') && response.body) {
        // SSE Streaming reader
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n\n');
          buffer = lines.pop(); // keep remainder

          for (const block of lines) {
            if (!block.trim()) continue;
            let eventType = 'chunk';
            let dataStr = '';

            const rawLines = block.split('\n');
            for (const line of rawLines) {
              if (line.startsWith('event:')) {
                eventType = line.slice(6).trim();
              } else if (line.startsWith('data:')) {
                dataStr = line.slice(5).trim();
              }
            }

            if (!dataStr) continue;

            try {
              const parsed = JSON.parse(dataStr);
              if (eventType === 'chunk') {
                if (!botWrap) {
                  typing.classList.add('hidden');
                  botWrap = document.createElement('div');
                  botWrap.className = 'flex flex-col gap-1 items-start w-full';
                  botWrap.innerHTML = `
                    <div class="p-3 rounded-xl rounded-tl-sm bg-surface-container-low border border-outline-variant/30 text-on-surface-variant font-body-sm text-body-sm w-full">
                      <p id="ai-stream-text" class="leading-relaxed whitespace-pre-line text-on-surface text-[12px]"></p>
                    </div>
                    <span class="font-label-sm text-[9px] text-outline ml-1">Amruth AI &middot; Streaming...</span>
                  `;
                  stream.insertBefore(botWrap, typing);
                  textContainer = botWrap.querySelector('#ai-stream-text');
                }

                accumulatedText += (parsed.text || '');
                if (textContainer) {
                  textContainer.textContent = accumulatedText;
                }
                stream.scrollTop = stream.scrollHeight;
              } else if (eventType === 'done') {
                activeProvider = parsed.provider || 'gemini';
                parsedStructured = parsed.structured || null;
              }
            } catch (_) {
              // ignore malformed SSE block
            }
          }
        }
      } else {
        // JSON fallback response
        const payload = await response.json();
        if (payload && (payload.structured || payload.response)) {
          parsedStructured = payload.structured || {
            type: 'text',
            text: payload.response,
            data: payload.data || {},
            followups: payload.followups || []
          };
          activeProvider = payload.provider || 'gemini';
        }
      }

      // Finalize UI with structured components
      typing.classList.add('hidden');

      if (!parsedStructured) {
        // Build fallback if stream ended without structured block
        parsedStructured = {
          type: 'text',
          text: accumulatedText || 'I processed your request.',
          data: {},
          followups: ['Show all projects', 'What is Amruth currently learning?']
        };
      }

      const finalHtml = buildStructuredHtml(parsedStructured, activeProvider);

      if (botWrap) {
        botWrap.innerHTML = finalHtml;
      } else {
        botWrap = document.createElement('div');
        botWrap.className = 'flex flex-col gap-1 items-start w-full';
        botWrap.innerHTML = finalHtml;
        stream.insertBefore(botWrap, typing);
      }

      conversationHistory.push({ role: 'model', text: parsedStructured.text || accumulatedText });
      stream.scrollTop = stream.scrollHeight;
      saveSession(stream.innerHTML);

    } catch (err) {
      console.warn('[assistant.js] Request failed, trying backup JSON endpoint:', err.message);
      try {
        // Backup request to /api/ai/chat
        const backupRes = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: msgText })
        });
        if (backupRes.ok) {
          const payload = await backupRes.json();
          typing.classList.add('hidden');
          const structured = payload.structured || {
            type: 'text',
            text: payload.response || 'Here is the information from Amruth\'s profile.',
            data: payload.data || {},
            followups: payload.followups || []
          };
          const finalHtml = buildStructuredHtml(structured, payload.provider || 'fallback');
          if (botWrap) {
            botWrap.innerHTML = finalHtml;
          } else {
            botWrap = document.createElement('div');
            botWrap.className = 'flex flex-col gap-1 items-start w-full';
            botWrap.innerHTML = finalHtml;
            stream.insertBefore(botWrap, typing);
          }
          conversationHistory.push({ role: 'model', text: structured.text });
          stream.scrollTop = stream.scrollHeight;
          saveSession(stream.innerHTML);
          return;
        }
      } catch (_) {}

      // Terminal error state: show friendly message with Retry button
      typing.classList.add('hidden');
      lastFailedMessage = msgText;

      const errWrap = document.createElement('div');
      errWrap.id = 'ai-error-box';
      errWrap.className = 'flex flex-col gap-1 items-start w-full';
      errWrap.innerHTML = `
        <div class="p-3 rounded-xl rounded-tl-sm bg-error/10 border border-error/30 text-on-surface font-body-sm text-[12px] w-full flex flex-col gap-2">
          <div class="flex items-center gap-1.5 text-error font-medium">
            <span class="material-symbols-outlined text-[16px]">error_outline</span>
            <span>Could not reach Amruth AI</span>
          </div>
          <p class="text-on-surface-variant text-[11px]">There was a temporary connection hiccup. Would you like to try sending your message again?</p>
          <div class="flex gap-2">
            <button type="button" onclick="retryLastMessage()" class="px-2.5 py-1 rounded bg-secondary text-on-secondary font-label-sm text-[11px] hover:bg-secondary-fixed transition-colors inline-flex items-center gap-1">
              <span class="material-symbols-outlined text-[13px]">refresh</span>
              <span>Retry</span>
            </button>
            <button type="button" onclick="sendQuickPrompt('Show all projects')" class="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/40 text-on-surface font-label-sm text-[11px]">
              Show Projects Instead
            </button>
          </div>
        </div>
      `;
      stream.insertBefore(errWrap, typing);
      stream.scrollTop = stream.scrollHeight;

    } finally {
      setGenerating(false);
    }
  }

  // ── Keyboard & Accessibility Listeners ───────────────────────────────────────
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && assistantOpen) {
      toggleAssistant();
      return;
    }

    // Focus trap inside #ai-panel when open
    if (assistantOpen && e.key === 'Tab') {
      const panel = document.getElementById('ai-panel');
      if (!panel) return;
      const focusable = panel.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (focusable.length === 0) return;

      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    }
  });

  // ── Initialize on DOM Load ──────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    loadSession();

    // Attach enter key handling to input
    const input = document.getElementById('ai-input');
    if (input) {
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          handleAssistantSubmit(e);
        }
      });
    }
  });

  // ── Export globals for existing HTML inline onclick bindings ─────────────────
  window.toggleAssistant = toggleAssistant;
  window.openAssistant = openAssistant;
  window.clearAssistantChat = clearAssistantChat;
  window.sendQuickPrompt = sendQuickPrompt;
  window.handleAssistantSubmit = handleAssistantSubmit;
  window.retryLastMessage = retryLastMessage;
})();
