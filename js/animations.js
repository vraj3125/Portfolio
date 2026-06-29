/* ═══════════════════════════════════════════════════════════
   DYNAMIC CONTENT RENDERING
   ═══════════════════════════════════════════════════════════ */

function renderSkills() {
  const skills = [
    {
      title: 'Artificial Intelligence',
      items: ['Large Language Models', 'Retrieval-Augmented Generation', 'Agentic AI', 'AI Agents', 'Prompt Engineering']
    },
    {
      title: 'LLM Frameworks',
      items: ['LangChain', 'LangGraph', 'CrewAI', 'Model Context Protocol (MCP)']
    },
    {
      title: 'Machine Learning',
      items: ['PyTorch', 'Scikit-learn', 'Transformers', 'XGBoost', 'LightGBM', 'SHAP']
    },
    {
      title: 'Backend Development',
      items: ['FastAPI', 'REST APIs', 'Async Programming', 'WebSockets', 'Node.js', 'Express.js']
    },
    {
      title: 'Databases & Vector Search',
      items: ['MongoDB', 'Redis', 'MySQL', 'FAISS', 'Pinecone', 'Sentence Transformers', 'OpenAI Embeddings', 'Hugging Face Embeddings']
    },
    {
      title: 'DevOps & Deployment',
      items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Linux', 'Nginx', 'Jenkins', 'MLflow', 'Prometheus', 'Grafana']
    },
    {
      title: 'AI Assisted Development',
      items: ['Cursor', 'Claude Code', 'ChatGPT', 'Antigravity', 'GitHub Copilot', 'VS Code', 'Postman', 'Jupyter Notebook']
    }
  ];

  const grid = document.getElementById('skillsGrid');
  if (!grid) return;

  grid.innerHTML = skills.map((s, i) => `
    <div class="skill-card reveal reveal-d${(i % 4) + 1}">
      <h3 class="skill-card__title">${s.title}</h3>
      <div class="skill-card__list">
        ${s.items.map(item => `<div class="skill-card__item">${item}</div>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const projects = [
    {
      title: 'Multi-Agent Agentic Travel Planner',
      desc: 'Multiple AI agents collaborate using LangGraph, RAG, semantic search, weather integration, and explainable AI to generate highly personalized travel plans.',
      tech: ['LangGraph', 'RAG', 'Semantic Search', 'Weather API', 'Explainable AI'],
      outcome: 'Fully autonomous end-to-end trip planning with human-like reasoning.',
      gradient: 'linear-gradient(135deg, #7C5CFF 0%, #4EA8FF 100%)'
    },
    {
      title: 'AI-Driven Solar Inverter Failure Prediction',
      desc: 'Built a predictive maintenance platform with FastAPI microservices, Kafka streaming, Redis caching, SHAP explainability, and real-time inference capabilities.',
      tech: ['FastAPI', 'Kafka', 'Redis', 'SHAP', 'XGBoost'],
      outcome: 'Improved fault prediction accuracy and real-time system monitoring.',
      gradient: 'linear-gradient(135deg, #4EA8FF 0%, #00D9FF 100%)'
    },
    {
      title: 'Used Car Price Prediction',
      desc: 'Developed an end-to-end MLOps pipeline featuring Docker containerization, MLflow experiment tracking, Jenkins CI/CD, robust monitoring, and FastAPI deployment.',
      tech: ['MLOps', 'Docker', 'MLflow', 'Jenkins', 'FastAPI'],
      outcome: 'Automated model retraining and seamless production deployment.',
      gradient: 'linear-gradient(135deg, #00D9FF 0%, #34D399 100%)'
    },
    {
      title: 'Supply Chain Management System',
      desc: 'Architected a scalable microservices backend with RabbitMQ messaging, Redis caching, JWT authentication, an API Gateway, and Docker-based deployment.',
      tech: ['Microservices', 'RabbitMQ', 'Redis', 'JWT', 'API Gateway'],
      outcome: 'Ensured high availability and fast processing of supply chain logistics.',
      gradient: 'linear-gradient(135deg, #7C5CFF 0%, #F43F5E 100%)'
    },
    {
      title: 'Gesture Pilot',
      desc: 'Implemented Edge AI hand gesture recognition using MediaPipe, OpenCV, Jetson Nano, and CUDA acceleration for real-time, touchless desktop control.',
      tech: ['Edge AI', 'MediaPipe', 'OpenCV', 'CUDA', 'Jetson Nano'],
      outcome: 'Created a highly responsive virtual mouse and presentation controller.',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)'
    },
    {
      title: 'Deep Learning Based Crop Classification',
      desc: 'Applied a HybridSN architecture combining 3D CNN and 2D CNN models to accurately classify crops from multispectral and hyperspectral satellite imagery.',
      tech: ['3D CNN', '2D CNN', 'HybridSN', 'Satellite Imagery'],
      outcome: 'Advanced precision agriculture by improving classification accuracy.',
      gradient: 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)'
    },
    {
      title: 'EEG Based Seizure Detection',
      desc: 'Leveraged ensemble machine learning techniques, specifically Random Forest and XGBoost, to analyze EEG signals and predict epileptic seizures accurately.',
      tech: ['Ensemble ML', 'Random Forest', 'XGBoost', 'EEG Signals'],
      outcome: 'Developed a reliable medical AI tool for early seizure intervention.',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)'
    }
  ];

  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = projects.map((p, i) => `
    <div class="project-card reveal reveal-d${(i % 2) + 1}">
      <div class="project-card__body">
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.desc}</p>
        
        <div class="project-card__outcome-block">
          <span class="outcome-label">Key Outcome:</span> ${p.outcome}
        </div>
        
        <button class="project-card__toggle-skills" onclick="this.nextElementSibling.classList.toggle('active'); this.classList.toggle('active')">
          Skills Used
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <div class="project-card__skills">
          <div class="project-card__tech">
            ${p.tech.map(t => `<span class="project-card__chip">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderBeyond() {
  const beyond = [
    { icon: '📸', title: 'Photography', desc: 'Capturing stories through photographs and preserving memorable moments.' },
    { icon: '✈️', title: 'Travelling', desc: 'Exploring new places, cultures, and perspectives.' },
    { icon: '📚', title: 'Reading', desc: 'Learning through books related to technology, leadership, productivity, and personal growth.' },
    { icon: '🏏', title: 'Cricket', desc: 'A game that constantly teaches teamwork, patience, consistency, and discipline.' }
  ];

  const grid = document.getElementById('beyondGrid');
  if (!grid) return;

  grid.innerHTML = beyond.map((b, i) => `
    <div class="beyond-card reveal reveal-d${(i % 3) + 1}">
      <div class="beyond-card__icon">${b.icon}</div>
      <h3 class="beyond-card__title">${b.title}</h3>
      <p class="beyond-card__text">${b.desc}</p>
    </div>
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
