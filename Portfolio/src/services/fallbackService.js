// src/services/fallbackService.js
// Keyword-based fallback when Gemini is unavailable.
// Answers directly from profile.json so the assistant never looks broken.
'use strict';

const { profile } = require('./geminiService');

const F = (type, text, data, followups) => ({ type, text, data: data || {}, followups: followups || [] });

const DEFAULT_FOLLOWUPS = [
  'Show all projects',
  'What technologies does Amruth know?',
  'What is Amruth currently learning?',
  'What certifications does Amruth have?'
];

// ── Project keyword index ────────────────────────────────────────────────────
const PROJECT_KEYWORDS = {
  agentflow:       ['agentflow', 'agentic', 'langgraph', 'langchain', 'multi-agent', 'agent flow'],
  campusredressal: ['campusredressal', 'campus redressal', 'campus', 'grievance', 'redressal'],
  tradedesk:       ['tradedesk', 'trade desk', 'voice', 'field operations', 'invoice', 'technician'],
  slotsync:        ['slotsync', 'slot sync', 'timetable', 'scheduling', 'or-tools', 'cp-sat', 'slot'],
  groundtruth:     ['groundtruth', 'ground truth', 'geospatial', 'crop', 'insurance', 'coordinates']
};

function findProject(q) {
  for (const [id, kws] of Object.entries(PROJECT_KEYWORDS)) {
    if (kws.some(kw => q.includes(kw))) {
      return (profile.projects || []).find(p => p.id === id);
    }
  }
  return null;
}

// ── Main fallback resolver ───────────────────────────────────────────────────
function getFallbackResponse(query) {
  const q = (query || '').toLowerCase();

  // ── Planned / not-completed projects ──────────────────────────────────────
  if (['pulseforge', 'diabetic', 'retinopathy', 'planned', 'building next', 'upcoming', 'future project'].some(kw => q.includes(kw))) {
    const planned = profile.planned || [];
    const mentioned = planned.find(p =>
      q.includes(p.title.toLowerCase()) || q.includes(p.id)
    );
    if (mentioned) {
      return F('text',
        `${mentioned.title} is NOT completed. It is a "Planned / Building Next" project.\n\nDescription: ${mentioned.description}\n\nCurrent progress: ${mentioned.progress}.`,
        {},
        ['Show completed projects', 'What is Amruth currently learning?', 'Show all projects']
      );
    }
    const list = planned.map(p => `• ${p.title} — ${p.status}`).join('\n');
    return F('text',
      `Amruth has 2 planned projects he is building next (NOT completed):\n${list}`,
      {},
      ['Show completed projects', 'What is Amruth currently learning?']
    );
  }

  // ── GitHub repo for specific project ──────────────────────────────────────
  if (['github', 'repo', 'repository', 'source code', 'link'].some(kw => q.includes(kw))) {
    const projectForRepo = findProject(q);
    if (projectForRepo) {
      return F('repo',
        `Here is the GitHub repository for ${projectForRepo.title}:`,
        { repo: { title: projectForRepo.title, url: projectForRepo.github, handle: projectForRepo.githubHandle } },
        ['Show all projects', `Explain ${projectForRepo.title}`, 'Show my skills']
      );
    }
    // General GitHub profile
    return F('text',
      `Amruth's GitHub is github.com/amruthck177. He has 5 repositories:\n• AgentFlow AI\n• CampusRedressal\n• TradeDesk\n• SlotSync\n• GroundTruth`,
      {},
      ['Give me GitHub link for SlotSync', 'Show all projects', 'What technologies does Amruth know?']
    );
  }

  // ── Specific project detail ────────────────────────────────────────────────
  const foundProject = findProject(q);
  if (foundProject && (q.includes('explain') || q.includes('detail') || q.includes('tell me') || q.includes('about') || q.includes('how') || q.includes('what is') || Object.values(PROJECT_KEYWORDS).flat().some(kw => q.includes(kw)))) {
    return F('project_detail',
      `Here are the details for ${foundProject.title}:`,
      { project: foundProject },
      [
        `What technologies were used in ${foundProject.title}?`,
        `Give me the GitHub link for ${foundProject.title}`,
        'Show all projects',
        'Show another project'
      ]
    );
  }

  // ── Python / tech filter ───────────────────────────────────────────────────
  if (q.includes('python')) {
    const py = (profile.projects || []).filter(p =>
      p.techStack.some(t => t.toLowerCase().includes('python'))
    );
    return F('projects',
      `${py.length} project${py.length !== 1 ? 's' : ''} use Python:`,
      { projects: py },
      ['Explain SlotSync', 'What other languages does Amruth know?', 'Show all projects']
    );
  }

  // ── All projects ───────────────────────────────────────────────────────────
  if (['project', 'show my projects', 'show projects', 'all projects', 'portfolio', 'what has', 'what did', 'built', 'made', 'developed'].some(kw => q.includes(kw))) {
    return F('projects',
      `Amruth has built ${(profile.projects || []).length} completed projects:`,
      { projects: profile.projects || [] },
      ['Explain AgentFlow AI', 'Which projects use Python?', 'Give me GitHub links', 'Show project details']
    );
  }

  // ── Skills / technologies ──────────────────────────────────────────────────
  if (['skill', 'technology', 'technologies', 'tech stack', 'know', 'language', 'framework', 'database', 'what can'].some(kw => q.includes(kw))) {
    return F('skills',
      "Here is Amruth's verified technical skill set:",
      { skills: profile.skills || {} },
      ['Which projects use Python?', 'What is Amruth currently learning?', 'Show all projects']
    );
  }

  // ── Currently learning ─────────────────────────────────────────────────────
  if (['learning', 'currently', 'studying', 'focus', 'now'].some(kw => q.includes(kw))) {
    return F('text',
      "Amruth is currently learning Machine Learning and Deep Learning — strengthening mathematical foundations, neural network architectures, and model training techniques. These are active learning tracks, not yet claimed areas of expertise.",
      {},
      ["What are Amruth's skills?", 'Show planned projects', 'Show all projects']
    );
  }

  // ── Education ─────────────────────────────────────────────────────────────
  if (['education', 'college', 'university', 'cgpa', 'gpa', 'marks', 'academic', 'degree', 'yenepoya', 'btech', 'b.tech', 'study', 'where does'].some(kw => q.includes(kw))) {
    return F('education',
      "Here is Amruth's academic background:",
      { education: profile.education || [] },
      ["What is Amruth's CGPA?", 'What is he currently learning?', "Show Amruth's skills"]
    );
  }

  // ── Certifications ────────────────────────────────────────────────────────
  if (['certification', 'certificate', 'certified', 'credential', 'course', 'qualification'].some(kw => q.includes(kw))) {
    return F('certifications',
      `Amruth has earned ${(profile.certifications || []).length} certifications:`,
      { certifications: profile.certifications || [] },
      ['Tell me about the AI Data Engineer cert', "What are Amruth's skills?", 'Show all projects']
    );
  }

  // ── Resume ────────────────────────────────────────────────────────────────
  if (['resume', 'cv', 'download', 'document', 'pdf'].some(kw => q.includes(kw))) {
    return F('resume',
      "You can download Amruth's resume here:",
      { resume: profile.resume || { filename: 'Amruth_CK_Resume.docx', url: '/Amruth_CK_Resume.docx' } },
      ['Show all projects', "What are Amruth's skills?", 'How to contact Amruth?']
    );
  }

  // ── Contact ───────────────────────────────────────────────────────────────
  if (['contact', 'email', 'linkedin', 'leetcode', 'reach', 'hire', 'connect'].some(kw => q.includes(kw))) {
    const l = profile.person?.links || {};
    return F('text',
      `You can reach Amruth at:\n• Email: amruthck123@gmail.com\n• GitHub: github.com/amruthck177\n• LinkedIn: linkedin.com/in/amruthck22\n• LeetCode: leetcode.com/u/AMRUTHCK/`,
      {},
      ['Show all projects', 'Download resume', 'Show skills']
    );
  }

  // ── Achievements ──────────────────────────────────────────────────────────
  if (['achievement', 'hackathon', 'award', 'openloop', 'competition', 'won'].some(kw => q.includes(kw))) {
    const a = profile.achievements?.[0];
    return F('text',
      a
        ? `${a.title} at ${a.organizer} — ${a.date}. This is the only verified achievement listed in Amruth's profile.`
        : "No achievements are listed in Amruth's profile beyond the OpenLoop 2026 Hackathon participation.",
      {},
      ['Show all projects', 'Where does Amruth study?', 'Show skills']
    );
  }

  // ── Default catch-all ─────────────────────────────────────────────────────
  return F('text',
    `I can tell you about Amruth's 5 completed projects (AgentFlow AI, CampusRedressal, TradeDesk, SlotSync, GroundTruth), his technical skills, certifications, education (7.74 CGPA at Yenepoya Institute of Technology), and more. What would you like to know?`,
    {},
    DEFAULT_FOLLOWUPS
  );
}

module.exports = { getFallbackResponse };
