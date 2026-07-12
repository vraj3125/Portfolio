/* ═══════════════════════════════════════════════════════════
   DYNAMIC CONTENT RENDERING
   ═══════════════════════════════════════════════════════════ */

function renderSkills() {
  const skills = [
    {
      title: 'Artificial Intelligence',
      icon: '🧠',
      items: ['Large Language Models', 'Retrieval-Augmented Generation', 'Agentic AI', 'AI Agents', 'Prompt Engineering']
    },
    {
      title: 'LLM Frameworks',
      icon: '🔗',
      items: ['LangChain', 'LangGraph', 'CrewAI', 'Model Context Protocol (MCP)']
    },
    {
      title: 'Machine Learning',
      icon: '📊',
      items: ['PyTorch', 'Scikit-learn', 'Transformers', 'XGBoost', 'LightGBM', 'SHAP']
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      items: ['FastAPI', 'REST APIs', 'Async Programming', 'WebSockets', 'Node.js', 'Express.js']
    },
    {
      title: 'Databases & Vector Search',
      icon: '🗄️',
      items: ['MongoDB', 'Redis', 'MySQL', 'FAISS', 'Pinecone', 'Sentence Transformers', 'OpenAI Embeddings', 'Hugging Face Embeddings']
    },
    {
      title: 'DevOps & Deployment',
      icon: '🚀',
      items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Linux', 'Nginx', 'Jenkins', 'MLflow', 'Prometheus', 'Grafana']
    },
    {
      title: 'AI Assisted Development',
      icon: '✨',
      items: ['Cursor', 'Claude Code', 'ChatGPT', 'Antigravity', 'GitHub Copilot', 'VS Code', 'Postman', 'Jupyter Notebook']
    }
  ];

  const grid = document.getElementById('skillsGrid');
  if (!grid) return;

  grid.innerHTML = skills.map((s, i) => `
    <div class="skill-card reveal reveal-d${(i % 4) + 1}">
      <div class="skill-card__head">
        <span class="skill-card__icon">${s.icon || '⚡'}</span>
        <h3 class="skill-card__title">${s.title}</h3>
      </div>
      <div class="skill-card__tags">
        ${s.items.map(item => `<span class="skill-card__tag">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const projects = [
    {
      title: 'Multi-Agent Agentic Travel Planner',
      category: 'Agentic AI · LangGraph',
      icon: '🧭',
      desc: 'Multiple AI agents collaborate using LangGraph, RAG, semantic search, weather integration, and explainable AI to generate highly personalized travel plans.',
      tech: ['LangGraph', 'RAG', 'Semantic Search', 'Weather API', 'Explainable AI'],
      outcome: 'Fully autonomous end-to-end trip planning with human-like reasoning.',
      github: 'https://github.com/Rachit15/TripPlanner',
      gradient: 'linear-gradient(135deg, #7C5CFF 0%, #4EA8FF 100%)'
    },
    {
      title: 'Agentic Customer Support Triage System',
      category: 'Agentic AI · RAG',
      icon: '🎧',
      desc: 'Production-oriented multi-agent LangGraph system that triages support tickets, routes each to a specialist AI agent, investigates using controlled backend tools and RAG over pgvector, self-evaluates every grounded draft, and escalates to a human for low-confidence or financially sensitive actions like refunds.',
      tech: ['LangGraph', 'RAG', 'FastAPI', 'pgvector', 'Human-in-the-Loop'],
      outcome: 'Grounded, observable support automation with an offline eval harness measuring routing accuracy, escalation precision/recall, and fabrication safety.',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #00F5FF 100%)'
    },
    {
      title: 'DocuMind AI — Document Q&A Assistant',
      category: 'RAG · Document Q&A',
      icon: '📄',
      desc: 'Full-stack RAG application to upload a document (PDF, TXT, or DOCX incl. tables) and ask natural-language questions. A cross-encoder re-ranker sharpens retrieval, and answers are grounded strictly in the document with the exact source chunks and page numbers cited.',
      tech: ['FastAPI', 'LangChain', 'Groq Llama 3.3', 'ChromaDB', 'Cross-Encoder'],
      outcome: 'High-precision, source-cited answers that refuse to hallucinate beyond the uploaded document.',
      github: 'https://github.com/vraj3125/documind-ai',
      gradient: 'linear-gradient(135deg, #00D9FF 0%, #34D399 100%)'
    },
    {
      title: 'Supply Chain Management System',
      category: 'Microservices · Backend',
      icon: '🔗',
      desc: 'Architected a scalable microservices backend with RabbitMQ messaging, Redis caching, JWT authentication, an API Gateway, and Docker-based deployment.',
      tech: ['Microservices', 'RabbitMQ', 'Redis', 'JWT', 'API Gateway'],
      outcome: 'Ensured high availability and fast processing of supply chain logistics.',
      github: 'https://github.com/vraj3125/Supply-Chain-Microservices',
      gradient: 'linear-gradient(135deg, #7C5CFF 0%, #F43F5E 100%)'
    },
    {
      title: 'Gesture Pilot',
      category: 'Edge AI · Computer Vision',
      icon: '✋',
      desc: 'Implemented Edge AI hand gesture recognition using MediaPipe, OpenCV, Jetson Nano, and CUDA acceleration for real-time, touchless desktop control.',
      tech: ['Edge AI', 'MediaPipe', 'OpenCV', 'CUDA', 'Jetson Nano'],
      outcome: 'Created a highly responsive virtual mouse and presentation controller.',
      github: 'https://github.com/JayKalbi/Gesture-Pilot',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)'
    },
    {
      title: 'Deep Learning Based Crop Classification',
      category: 'Deep Learning · Remote Sensing',
      icon: '🌾',
      desc: 'Applied a HybridSN architecture combining 3D CNN and 2D CNN models to accurately classify crops from multispectral and hyperspectral satellite imagery.',
      tech: ['3D CNN', '2D CNN', 'HybridSN', 'Satellite Imagery'],
      outcome: 'Advanced precision agriculture by improving classification accuracy.',
      gradient: 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)'
    }
  ];

  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const ghIcon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.94 3.2 9.13 7.64 10.61.56.1.77-.24.77-.54 0-.27-.01-1.15-.02-2.09-3.11.68-3.77-1.32-3.77-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.41.11-2.95 0 0 .94-.3 3.07 1.15a10.7 10.7 0 0 1 2.8-.38c.95 0 1.91.13 2.8.38 2.13-1.45 3.07-1.15 3.07-1.15.61 1.54.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08 0 1.5-.01 2.71-.01 3.08 0 .3.2.65.78.54A11.26 11.26 0 0 0 23.25 11.75C23.25 5.48 18.27.5 12 .5Z"/></svg>`;

  grid.innerHTML = projects.map((p, i) => `
    <article class="project-card reveal reveal-d${(i % 2) + 1}">
      ${p.github ? `<a class="project-card__github" href="${p.github}" target="_blank" rel="noopener noreferrer" aria-label="View ${p.title} on GitHub" title="View on GitHub">${ghIcon}</a>` : ''}
      <div class="project-card__banner" style="--grad:${p.gradient}">
        <div class="project-card__banner-bg"></div>
        <span class="project-card__banner-icon">${p.icon || '🚀'}</span>
      </div>
      <div class="project-card__body">
        <span class="project-card__eyebrow">${p.category || 'Project'}</span>
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.desc}</p>
        <div class="project-card__outcome-block">
          <span class="outcome-label">Key Outcome:</span> ${p.outcome}
        </div>
        <div class="project-card__tech">
          ${p.tech.map(t => `<span class="project-card__chip">${t}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');
}

function renderProfiles() {
  const profiles = [
    { name: 'LeetCode', user: 'Vraj_3125', url: 'https://leetcode.com/u/Vraj_3125/', icon: 'LeetCode.png' },
    { name: 'GeeksforGeeks', user: 'vraj2531', url: 'https://www.geeksforgeeks.org/profile/vraj2531', icon: 'GeeksForGeeks.png' },
    { name: 'CodeChef', user: 'vraj3125', url: 'https://www.codechef.com/users/vraj3125', icon: 'CodeChef.png' },
    { name: 'HackerRank', user: 'vvprajapati3101', url: 'https://www.hackerrank.com/profile/vvprajapati3101', icon: 'HackerRank.png' }
  ];

  const grid = document.getElementById('profilesGrid');
  if (!grid) return;

  grid.innerHTML = profiles.map((p, i) => `
    <div class="profile-card reveal reveal-d${(i % 2) + 1}">
      <div class="profile-card__logo" style="background: transparent;">
        <img src="assets/${p.icon}" alt="${p.name}" style="width: 100%; height: 100%; object-fit: contain;" />
      </div>
      <div class="profile-card__info">
        <div class="profile-card__name">${p.name}</div>
        <div class="profile-card__user">@${p.user}</div>
      </div>
      <a href="${p.url}" target="_blank" class="btn btn-ghost" style="font-size: var(--fs-xs);">
        Visit Profile 
        <svg style="width: 14px; height: 14px; margin-left: 4px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
      </a>
    </div>
  `).join('');
}

/* ── Init Scroll Reveal ── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
