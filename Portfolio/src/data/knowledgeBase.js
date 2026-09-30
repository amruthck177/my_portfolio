/**
 * Knowledge Base for Amruth AI Assistant
 * Provides structured semantic contexts, question-intent mappings, and prompt templates.
 */

const portfolioData = require('./portfolioData');

const knowledgeBase = {
  systemPrompt: `You are Amruth AI, the verified technical portfolio assistant for Amruth CK.
Amruth CK is an AI/ML student and software developer pursuing B.Tech in Artificial Intelligence & Machine Learning (2024-2028) at Yenepoya Institute of Technology with a 7.74/10 CGPA.
His key projects include AgentFlow AI, CampusRedressal, TradeDesk, SlotSync, and GroundTruth.
Answer questions accurately, technically, concisely, and with engineering precision.`,

  intents: [
    {
      id: 'projects_overview',
      keywords: ['project', 'projects', 'portfolio', 'built', 'work', 'show my projects', 'applications'],
      handler: () => ({
        type: 'projects_list',
        reply: "Amruth has engineered 5 featured software repositories across AI, optimization, and full-stack systems:",
        items: portfolioData.projects.map(p => ({
          id: p.id,
          title: p.title,
          tag: p.tag,
          techStack: p.techStack,
          summary: p.summary,
          github: p.githubUrl
        })),
        suggestions: [
          'Explain AgentFlow AI',
          'Tell me about SlotSync',
          'What is Amruth currently learning?'
        ]
      })
    },
    {
      id: 'agentflow',
      keywords: ['agentflow', 'agentic', 'langgraph', 'langchain', 'multi-agent', 'workflow builder'],
      handler: () => {
        const p = portfolioData.projects.find(item => item.id === 'agentflow');
        return {
          type: 'project_detail',
          project: p,
          reply: `AgentFlow AI (${p.tag}) is an agentic workflow platform that converts natural-language instructions into executable multi-agent execution graphs. It uses LangGraph for state persistence, Redis for asynchronous task queues, and WebSockets for real-time visualization of agent reasoning steps.`,
          tech: p.techStack,
          github: p.githubUrl,
          suggestions: ['Tell me about SlotSync', 'What tech stack does Amruth use?', 'View GitHub profile']
        };
      }
    },
    {
      id: 'slotsync',
      keywords: ['slotsync', 'timetable', 'or-tools', 'optimization', 'cp-sat', 'scheduling', 'constraint'],
      handler: () => {
        const p = portfolioData.projects.find(item => item.id === 'slotsync');
        return {
          type: 'project_detail',
          project: p,
          reply: `SlotSync (${p.tag}) is a constraint satisfaction timetable engine. It applies Google OR-Tools CP-SAT solver in Python to simultaneously resolve hard and soft constraints across faculty schedules, room capacities, and student batches, eliminating manual scheduling conflicts.`,
          tech: p.techStack,
          github: p.githubUrl,
          suggestions: ['Explain AgentFlow AI', 'What is GroundTruth?', 'Show all projects']
        };
      }
    },
    {
      id: 'campusredressal',
      keywords: ['campusredressal', 'campus redressal', 'grievance', 'complaints', 'college platform'],
      handler: () => {
        const p = portfolioData.projects.find(item => item.id === 'campusredressal');
        return {
          type: 'project_detail',
          project: p,
          reply: `CampusRedressal (${p.tag}) is an authenticated role-based campus grievance management system with administrative audit trails, SLA escalation queues, and real-time status notifications for student body issue resolution.`,
          tech: p.techStack,
          github: p.githubUrl,
          suggestions: ['Explain TradeDesk', 'Show my projects']
        };
      }
    },
    {
      id: 'tradedesk',
      keywords: ['tradedesk', 'trade desk', 'voice', 'field operations', 'invoicing'],
      handler: () => {
        const p = portfolioData.projects.find(item => item.id === 'tradedesk');
        return {
          type: 'project_detail',
          project: p,
          reply: `TradeDesk (${p.tag}) is an AI-assisted field operations platform with voice-driven data capture, automated estimates and invoicing, customer management, and technician service dispatch.`,
          tech: p.techStack,
          github: p.githubUrl,
          suggestions: ['Show all projects', 'View GitHub profile']
        };
      }
    },
    {
      id: 'groundtruth',
      keywords: ['groundtruth', 'ground truth', 'geospatial', 'crop', 'insurance', 'polygon'],
      handler: () => {
        const p = portfolioData.projects.find(item => item.id === 'groundtruth');
        return {
          type: 'project_detail',
          project: p,
          reply: `GroundTruth (${p.tag}) is a geospatial crop-insurance verification platform that validates coordinate bounding polygons and compares satellite/geospatial metadata against external yield benchmarks to audit agricultural claims.`,
          tech: p.techStack,
          github: p.githubUrl,
          suggestions: ['Explain AgentFlow AI', 'What is Amruth currently learning?']
        };
      }
    },
    {
      id: 'learning_track',
      keywords: ['learning', 'currently learning', 'focus', 'deep learning', 'machine learning', 'future', 'roadmap', 'next'],
      handler: () => ({
        type: 'learning',
        reply: `Amruth is currently strengthening mathematical foundations, neural architectures, and model training in Machine Learning and Deep Learning. Upcoming planned engineering systems in his queue include PulseForge (Emergency Ambulance Dispatch) and an AI-based Diabetic Retinopathy screening prototype.`,
        currentFocus: portfolioData.profile.currentLearning,
        roadmap: portfolioData.roadmap,
        suggestions: ['Show my projects', 'What are Amruth\'s skills?']
      })
    },
    {
      id: 'skills',
      keywords: ['skill', 'skills', 'stack', 'technology', 'technologies', 'languages', 'framework', 'database', 'tools'],
      handler: () => ({
        type: 'skills_matrix',
        reply: "Amruth's verified capability matrix covers:",
        matrix: portfolioData.skills,
        suggestions: ['Show my projects', 'What is Amruth currently learning?', 'What is his CGPA?']
      })
    },
    {
      id: 'education',
      keywords: ['education', 'college', 'cgpa', 'degree', 'school', 'marks', 'academic', 'gpa', 'university', 'yit', 'yenepoya'],
      handler: () => ({
        type: 'education',
        reply: `Amruth is pursuing B.Tech in Artificial Intelligence & Machine Learning (2024–2028) at Yenepoya Institute of Technology with a 7.74/10 CGPA. Prior academic achievements: Class XII (92.48%) and Class X (92.64%).`,
        education: portfolioData.education,
        suggestions: ['What certifications does Amruth hold?', 'Show my projects']
      })
    },
    {
      id: 'certifications',
      keywords: ['certification', 'certifications', 'certificate', 'credential', 'bravynex', 'tata', 'forage', 'nxtwave', 'spoken tutorial'],
      handler: () => ({
        type: 'certifications',
        reply: `Amruth holds verified credentials including AI Data Engineer Certification from Bravynex Engineering (Grade: A+), Tata GenAI Data Analytics Simulation, Generative AI Model Building (NxtWave), and Git & Version Control (IIT Bombay).`,
        items: portfolioData.certifications.featured,
        suggestions: ['What are Amruth\'s skills?', 'Show my projects']
      })
    },
    {
      id: 'contact_social',
      keywords: ['contact', 'email', 'reach', 'github', 'linkedin', 'leetcode', 'hire', 'message', 'social'],
      handler: () => ({
        type: 'contact',
        reply: `You can connect directly with Amruth via Email (amruthck123@gmail.com), GitHub (github.com/amruthck177), LinkedIn (linkedin.com/in/amruthck22), or LeetCode (leetcode.com/u/AMRUTHCK).`,
        links: portfolioData.profile.socialLinks,
        suggestions: ['Show my projects', 'Explain AgentFlow AI']
      })
    }
  ],

  fallback: (query) => ({
    type: 'general',
    reply: `I can help you explore Amruth's 5 engineering projects (AgentFlow AI, CampusRedressal, TradeDesk, SlotSync, GroundTruth), his academic background (7.74 CGPA at YIT), skill matrix (Python, React, Node.js, OR-Tools, MongoDB), or verified certifications.`,
    suggestions: [
      'Show my projects',
      'Explain AgentFlow AI',
      'What is Amruth currently learning?',
      'Give me GitHub link for SlotSync'
    ]
  })
};

module.exports = knowledgeBase;
