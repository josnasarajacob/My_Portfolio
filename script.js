/* ==========================================================================
   JOSNA SARA JACOB - PORTFOLIO INTERACTION ENGINE
   Author: Josna Sara Jacob (Google-Caliber UI/UX Architecture)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Set Copyright Year
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Initialize Modules
  initNeuralCanvas();
  initTypewriter();
  initCounters();
  initSkillsFilter();
  initProjectFilterAndModal();
  initAILab();
  initContactFormAndCopy();
  initMobileMenu();
  initScrollSpy();
});

/* ==========================================================================
   1. Dynamic Neural Canvas Particle Network
   ========================================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 35 : 75;
  const maxDistance = 140;

  const mouse = {
    x: null,
    y: null,
    radius: 160
  };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 2 + 1;
      const palette = ['#3b82f6', '#60a5fa', '#d97706', '#94a3b8'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = 0.55;
      ctx.fill();
    }
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#3b82f6';
          ctx.globalAlpha = (1 - dist / maxDistance) * 0.22;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  resize();
  createParticles();
  animate();
}

/* ==========================================================================
   2. Hero Role Typewriter Effect
   ========================================================================== */
function initTypewriter() {
  const target = document.getElementById('typewriterText');
  if (!target) return;

  const roles = [
    'Generative AI & RAG Pipelines',
    'Computer Vision (YOLOv8) Systems',
    'Deep Learning & NLP Models',
    'Django & React Full-Stack Apps',
    'Intelligent Escalation Platforms'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let speed = 90;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      speed = 45;
    } else {
      target.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      speed = 90;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      isDeleting = true;
      speed = 1800; // Pause at full text
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400; // Pause before new word
    }

    setTimeout(type, speed);
  }

  type();
}

/* ==========================================================================
   3. Animated Stat Counters
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-count');
          const isPercent = counter.innerHTML.includes('%');
          const isPlus = counter.innerHTML.includes('+');
          let count = 0;
          const duration = 1600;
          const stepTime = 30;
          const increment = target / (duration / stepTime);

          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              count = target;
              clearInterval(timer);
            }
            let suffix = '';
            if (isPercent) suffix = '<span>%</span>';
            else if (isPlus) suffix = '<span>+</span>';
            counter.innerHTML = Math.floor(count) + suffix;
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.hero-stats-grid');
  if (statsSection) observer.observe(statsSection);
}

/* ==========================================================================
   4. Skills Filter & Real-Time Search
   ========================================================================== */
function initSkillsFilter() {
  const tabs = document.querySelectorAll('.skill-tab');
  const cards = document.querySelectorAll('.skill-group-card');
  const searchInput = document.getElementById('skillSearchInput');
  const countLabel = document.getElementById('skillSearchCount');

  let activeFilter = 'all';
  let searchTerm = '';

  function applyFilters() {
    let visiblePillCount = 0;

    cards.forEach(card => {
      const category = card.getAttribute('data-category');
      const matchesCategory = (activeFilter === 'all' || category.includes(activeFilter));
      
      const pills = card.querySelectorAll('.skill-pill');
      let cardHasMatchingPills = false;

      pills.forEach(pill => {
        const text = (pill.getAttribute('data-name') || pill.textContent).toLowerCase();
        const matchesSearch = text.includes(searchTerm.toLowerCase());

        if (matchesSearch) {
          pill.style.display = 'inline-flex';
          visiblePillCount++;
          cardHasMatchingPills = true;
        } else {
          pill.style.display = 'none';
        }
      });

      if (matchesCategory && (searchTerm === '' || cardHasMatchingPills)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${visiblePillCount} skills`;
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim();
      applyFilters();
    });
  }
}

/* ==========================================================================
   5. Projects Filtering & Interactive Modal Showcase
   ========================================================================== */
const projectData = {
  'ems-rag': {
    title: 'Employee Management System with AI Chatbot (RAG-Based)',
    category: 'Generative AI • RAG • Django Full-Stack',
    desc: 'An enterprise-ready HR suite integrated with FAISS vector retrieval and LLMs to provide real-time policy answers, calculate automated payslips, and handle employee inquiries.',
    tags: ['Python', 'Django', 'FAISS', 'RAG', 'Vector Embeddings', 'SQLite', 'JavaScript', 'Bootstrap'],
    highlights: [
      'Engineered a RAG pipeline utilizing FAISS vector indexing on company HR regulations for 0% hallucination responses.',
      'Automated payroll calculation, payslip PDF generation, employee attendance & admin notification systems.',
      'Integrated real-time database querying directly from the chatbot interface for instant employee record retrieval.',
      'Built secure role-based access control (RBAC) protecting sensitive personnel salary data.'
    ],
    architecture: `
[User Question] -> [Transformer Embeddings (dim=768)]
                     |
                     v
             [FAISS Vector Index (HR Policies)]
                     |
             (Top-k Context Chunks)
                     v
    [LLM Generator] + [Django SQLite DB Context]
                     |
                     v
      [Accurate Grounded Response + Payslip Data]
    `
  },
  'smartassist': {
    title: 'SmartAssist – Automated AI & Human Escalation Platform',
    category: 'Google Gemini 1.5 Flash • Sentiment Scoring • React',
    desc: 'A full-stack intelligent customer support ecosystem that leverages Google Gemini 1.5 Flash for high-speed resolution, augmented by a real-time sentiment scoring engine that triggers priority human agent intervention.',
    tags: ['Google Gemini 1.5 Flash API', 'Django REST Framework', 'React.js', 'NLP Sentiment Engine', 'SQLite', 'Tailored Prompt Engineering'],
    highlights: [
      'Leveraged Google Gemini 1.5 Flash API with custom system prompts for grounded, low-latency customer inquiries.',
      'Built an automated NLP sentiment pipeline scoring emotional friction (-1.0 to +1.0) on every user turn.',
      'Configured automatic escalation webhooks that instantly route irritated or complex issues to human tier-2 agents.',
      'Designed a dynamic React dashboard featuring real-time ticketing metrics and agent intervention controls.'
    ],
    architecture: `
[User Support Query] 
        |
        +---> [Gemini 1.5 Flash Response Generator]
        |
        +---> [Sentiment & Friction Analyzer]
                     |
        (Friction > 0.70 or Negative Sentiment?)
        /                                      \\
      [YES]                                   [NO]
        |                                       |
[Trigger Human Escalation]            [Serve AI Grounded Answer]
[Route to Live Agent Hub]
    `
  },
  'retail-auditor': {
    title: 'Retail Shelf Auditor – Deep Learning Computer Vision',
    category: 'YOLOv8 • Computer Vision • PyTorch • Streamlit',
    desc: 'An advanced computer vision system tailored for retail inventory management. Performs dense object detection, SKU counting, and automatic out-of-stock gap detection using transfer learning on SKU110K.',
    tags: ['YOLOv8', 'PyTorch', 'OpenCV', 'CNNs', 'Transfer Learning', 'SKU110K Dataset', 'Streamlit'],
    highlights: [
      'Trained and fine-tuned a custom YOLOv8 model on the dense SKU110K retail dataset with high mAP.',
      'Engineered bounding box spatial clustering algorithms to identify empty shelf space (stockouts).',
      'Developed an interactive Streamlit UI allowing retail staff to upload camera feeds and review real-time inventory counts.',
      'Optimized model inference speed to 9.2ms per frame for smooth continuous video processing.'
    ],
    architecture: `
[Shelf Image / Video Feed] -> [OpenCV Frame Preprocessing]
                                      |
                                      v
                      [YOLOv8 Dense Detection Network]
                                      |
                 +--------------------+--------------------+
                 |                                         |
                 v                                         v
   [SKU Classification & Counts]           [Spatial Gap Analysis (Empty)]
                 \\                                         /
                  +-------------------+-------------------+
                                      |
                                      v
                   [Real-Time Streamlit Audit Dashboard]
    `
  },
  'heart-disease': {
    title: 'Heart Disease Diagnostic Prediction System',
    category: 'Machine Learning • Scikit-Learn • Streamlit',
    desc: 'A clinical decision support tool applying statistical preprocessing, SMOTE class balancing, and model comparison to evaluate cardiovascular disease risk with 96.8% accuracy.',
    tags: ['Python', 'Scikit-Learn', 'SMOTE', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Streamlit'],
    highlights: [
      'Conducted extensive EDA and feature selection across clinical cardiovascular biomarkers.',
      'Applied Synthetic Minority Over-sampling Technique (SMOTE) to eliminate severe class imbalance.',
      'Trained and benchmarked Random Forest, Logistic Regression, SVM, and Gradient Boosting.',
      'Built a physician-friendly Streamlit web app with interactive risk sliders and probability meters.'
    ],
    architecture: `
[Patient Clinical Markers] -> [Standard Scaler & Feature Selection]
                                            |
                                            v
                        [SMOTE-Balanced Ensemble Classifier]
                                            |
                                            v
                 [Risk Probability Score (%) + Feature Importance]
    `
  },
  'bigmart': {
    title: 'BigMart – Full-Stack Django E-Commerce Platform',
    category: 'Django • Razorpay Gateway • Full-Stack Web',
    desc: 'A robust e-commerce web platform engineered with Python and Django, featuring an admin store management portal, customer authentication, dynamic cart, and secure Razorpay payment processing.',
    tags: ['Python', 'Django', 'Razorpay API', 'SQLite', 'JavaScript', 'Bootstrap', 'HTML5/CSS3'],
    highlights: [
      'Integrated Razorpay API payment gateway with signature verification for secure monetary transactions.',
      'Designed relational schema for users, products, categories, orders, and cart items using Django ORM.',
      'Built custom admin management views for inventory management and order dispatch tracking.',
      'Implemented responsive, accessible frontend layouts with intuitive checkout flows.'
    ],
    architecture: `
[Customer Cart] -> [Order Creation] -> [Razorpay Payment Gateway]
                                                |
                                                v
                                  [Webhook / Signature Verification]
                                                |
                               +----------------+---------------+
                               |                                |
                               v                                v
                 [Order State -> PAID]               [Automated Invoice PDF]
    `
  }
};

function initProjectFilterAndModal() {
  const filterBtns = document.querySelectorAll('.proj-filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Modal Triggers
  document.querySelectorAll('.open-demo-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projKey = btn.getAttribute('data-project');
      const data = projectData[projKey];
      if (!data) return;

      modalBody.innerHTML = `
        <div class="modal-header-block">
          <span class="proj-category">${data.category}</span>
          <h2 class="modal-proj-title">${data.title}</h2>
          <p class="modal-proj-desc">${data.desc}</p>
        </div>

        <div class="modal-section-title"><i data-lucide="check-circle-2"></i> Key Engineering Highlights</div>
        <ul class="modal-highlights-list">
          ${data.highlights.map(h => `<li><i data-lucide="chevron-right"></i> <span>${h}</span></li>`).join('')}
        </ul>

        <div class="modal-section-title"><i data-lucide="git-branch"></i> System Architecture Flow</div>
        <pre class="modal-arch-code"><code>${data.architecture}</code></pre>

        <div class="modal-section-title"><i data-lucide="cpu"></i> Technologies & Libraries</div>
        <div class="modal-tags-row">
          ${data.tags.map(t => `<span class="tech-chip">${t}</span>`).join('')}
        </div>

        <div class="modal-cta-row">
          <a href="https://github.com/josnasarajacob" target="_blank" rel="noopener noreferrer" class="btn-primary-sm glow-btn">
            <i data-lucide="github"></i> View GitHub Repository
          </a>
          <a href="#contact" class="btn-secondary" onclick="document.getElementById('projectModal').classList.remove('open');">
            <i data-lucide="send"></i> Discuss This Project
          </a>
        </div>
      `;

      if (window.lucide) window.lucide.createIcons();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close Modal
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  function closeModal() {
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }
}

/* ==========================================================================
   6. Interactive AI Sandbox Lab
   ========================================================================== */
function initAILab() {
  // Tabs switching
  const labTabs = document.querySelectorAll('.lab-tab-btn');
  const labPanels = document.querySelectorAll('.lab-panel');

  labTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      labTabs.forEach(t => t.classList.remove('active'));
      labPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // RAG Pipeline Simulation
  const ragQueryChips = document.querySelectorAll('#rag-sim .query-chip');
  const ragInput = document.getElementById('ragCustomInput');
  const runRagBtn = document.getElementById('runRagBtn');
  const ragOutput = document.getElementById('ragOutputDisplay');

  const ragResponses = {
    'leave': {
      chunk: '[Retrieved Context Chunk #42 - Relevance: 98.4%]\n"Employees are entitled to 18 paid annual leaves per calendar year. A maximum of 6 unused leaves can be carried over to the next financial year."',
      response: 'According to the company HR policy, full-time employees receive 18 days of paid annual leave annually. Up to 6 accrued unused days automatically carry forward to the subsequent financial year.'
    },
    'salary': {
      chunk: '[Retrieved Context Chunk #19 - Relevance: 97.2%]\n"Salary calculations occur on the 28th of every month. Automatic deductions include standard provident fund (PF) and statutory professional tax."',
      response: 'Monthly salaries and payslips are generated on the 28th. The platform auto-computes basic pay, allowances, PF contributions, and tax withholdings with instant PDF payslip downloads.'
    },
    'health': {
      chunk: '[Retrieved Context Chunk #88 - Relevance: 96.1%]\n"Comprehensive health insurance covers employee and direct dependents up to ₹5,00,000. Maternity benefits provide 26 weeks paid leave."',
      response: 'Company group medical coverage provides ₹5 Lakhs sum insured for employee + dependents. 26 weeks of fully paid maternity benefits are provided as per statutory guidelines.'
    }
  };

  ragQueryChips.forEach(chip => {
    chip.addEventListener('click', () => {
      ragQueryChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const q = chip.getAttribute('data-query');
      if (ragInput) ragInput.value = q;
      executeRagSimulation(q);
    });
  });

  if (runRagBtn) {
    runRagBtn.addEventListener('click', () => {
      const q = ragInput ? ragInput.value : '';
      executeRagSimulation(q);
    });
  }

  function executeRagSimulation(query) {
    if (!ragOutput) return;

    let key = 'leave';
    if (query.toLowerCase().includes('salary') || query.toLowerCase().includes('payslip')) key = 'salary';
    else if (query.toLowerCase().includes('health') || query.toLowerCase().includes('insurance')) key = 'health';

    const data = ragResponses[key];

    ragOutput.innerHTML = `
      <div class="rag-step"><span class="step-num">Step 1:</span> Generating Dense Embeddings for "${query.substring(0, 35)}..."</div>
      <div class="rag-step"><span class="step-num">Step 2:</span> Searching FAISS Vector Index (HR & Payroll Knowledge Base)...</div>
      <div class="rag-retrieved-card">
        <strong>${data.chunk.split('\n')[0]}</strong>
        <p>${data.chunk.split('\n')[1]}</p>
      </div>
      <div class="rag-response">
        <strong>Synthesized AI Response:</strong>
        <p>${data.response}</p>
      </div>
    `;
  }

  // Sentiment Escalation Simulation
  const sentimentChips = document.querySelectorAll('#sentiment-sim .query-chip');
  const sentimentInput = document.getElementById('sentimentInput');
  const runSentimentBtn = document.getElementById('runSentimentBtn');
  const sentimentScoreText = document.getElementById('sentimentScoreText');
  const escalationStatusBadge = document.getElementById('escalationStatusBadge');
  const sentimentProgressBar = document.getElementById('sentimentProgressBar');
  const sentimentBadge = document.getElementById('sentimentBadge');

  const sentimentProfiles = {
    'positive': {
      score: '+0.92 (Satisfied / Enthusiastic)',
      friction: 'Friction: LOW (0.08)',
      status: '✅ AUTO-RESOLVED BY AI (NO ESCALATION)',
      barClass: 'bar-success',
      width: '15%',
      text: 'Routine resolution successfully logged. Customer satisfaction probability: 98%.'
    },
    'neutral': {
      score: '0.00 (Neutral / Informational)',
      friction: 'Friction: MODERATE (0.35)',
      status: '🤖 STANDARD AI AGENT QUERY',
      barClass: 'bar-neutral',
      width: '45%',
      text: 'Informational status query handled by Gemini 1.5 Flash grounded assistant.'
    },
    'negative': {
      score: '-0.88 (Angry / High Frustration)',
      friction: 'Friction: CRITICAL (0.94)',
      status: '🚨 ESCALATE TO SENIOR HUMAN AGENT',
      barClass: 'bar-danger',
      width: '94%',
      text: 'Bypassed bot. High friction detected. Routed priority ticket #8491 directly to Tier-2 Support Specialist with context summary.'
    }
  };

  sentimentChips.forEach(chip => {
    chip.addEventListener('click', () => {
      sentimentChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const text = chip.getAttribute('data-text');
      const type = chip.getAttribute('data-sentiment');
      if (sentimentInput) sentimentInput.value = text;
      applySentiment(type);
    });
  });

  if (runSentimentBtn) {
    runSentimentBtn.addEventListener('click', () => {
      const text = sentimentInput ? sentimentInput.value.toLowerCase() : '';
      let type = 'neutral';
      if (text.includes('ridiculous') || text.includes('angry') || text.includes('incorrect') || text.includes('!')) {
        type = 'negative';
      } else if (text.includes('thank') || text.includes('excellent') || text.includes('great')) {
        type = 'positive';
      }
      applySentiment(type);
    });
  }

  function applySentiment(type) {
    const data = sentimentProfiles[type] || sentimentProfiles['neutral'];
    if (sentimentScoreText) sentimentScoreText.textContent = data.score;
    if (escalationStatusBadge) escalationStatusBadge.textContent = data.status;
    if (sentimentBadge) sentimentBadge.innerHTML = `<i data-lucide="alert-circle"></i> ${data.friction}`;
    if (sentimentProgressBar) {
      sentimentProgressBar.className = `progress-bar ${data.barClass}`;
      sentimentProgressBar.style.width = data.width;
    }
    const routingBox = document.querySelector('.escalation-routing-box p');
    if (routingBox) {
      routingBox.innerHTML = `<strong>Routing Decision:</strong> ${data.text}`;
    }
    if (window.lucide) window.lucide.createIcons();
  }

  // YOLOv8 Shelf Simulation
  const cvChips = document.querySelectorAll('#cv-sim .query-chip');
  const runCvScanBtn = document.getElementById('runCvScanBtn');
  const cvScreen = document.getElementById('cvScreen');
  const cvObjectCount = document.getElementById('cvObjectCount');
  const cvGapCount = document.getElementById('cvGapCount');

  cvChips.forEach(chip => {
    chip.addEventListener('click', () => {
      cvChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const shelfType = chip.getAttribute('data-cv');
      runCvScan(shelfType);
    });
  });

  if (runCvScanBtn) {
    runCvScanBtn.addEventListener('click', () => {
      const activeChip = document.querySelector('#cv-sim .query-chip.active');
      const type = activeChip ? activeChip.getAttribute('data-cv') : 'shelf1';
      runCvScan(type);
    });
  }

  function runCvScan(type) {
    if (!cvScreen) return;

    if (type === 'shelf1') {
      cvScreen.innerHTML = `
        <div class="cv-detected-item cv-item-1"><span class="cv-label">SKU #812 (98.9%)</span></div>
        <div class="cv-detected-item cv-item-2"><span class="cv-label">SKU #813 (96.5%)</span></div>
        <div class="cv-detected-item cv-item-3"><span class="cv-label">SKU #814 (97.8%)</span></div>
        <div class="cv-detected-item" style="width:70px; height:90px; top:40px; left:300px;"><span class="cv-label">SKU #815 (95.1%)</span></div>
      `;
      if (cvObjectCount) cvObjectCount.textContent = '24 Items';
      if (cvGapCount) cvGapCount.textContent = '0 (Fully Stocked)';
    } else if (type === 'shelf2') {
      cvScreen.innerHTML = `
        <div class="cv-detected-item cv-item-1"><span class="cv-label">Soda Can (99.2%)</span></div>
        <div class="cv-detected-item cv-item-2"><span class="cv-label">Juice Bottle (98.1%)</span></div>
        <div class="cv-detected-item cv-gap"><span class="cv-label-gap">OUT OF STOCK (Gap)</span></div>
      `;
      if (cvObjectCount) cvObjectCount.textContent = '14 Items';
      if (cvGapCount) cvGapCount.textContent = '2 Stock Gaps';
    } else {
      cvScreen.innerHTML = `
        <div class="cv-detected-item cv-item-1"><span class="cv-label">SKU110K #41 (94.2%)</span></div>
        <div class="cv-detected-item cv-item-2"><span class="cv-label">SKU110K #42 (95.7%)</span></div>
        <div class="cv-detected-item cv-item-3"><span class="cv-label">SKU110K #43 (96.3%)</span></div>
        <div class="cv-detected-item cv-gap" style="left:300px;"><span class="cv-label-gap">GAP DETECTED</span></div>
      `;
      if (cvObjectCount) cvObjectCount.textContent = '48 Dense SKUs';
      if (cvGapCount) cvGapCount.textContent = '1 Gap Flagged';
    }
  }
}

/* ==========================================================================
   7. Contact Form, Copy to Clipboard & Resume View
   ========================================================================== */
function initContactFormAndCopy() {
  // Copy to clipboard
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`, 'success');
        }).catch(() => {
          showToast('Failed to copy', 'info');
        });
      }
    });
  });

  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitFormBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('userName').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const subject = document.getElementById('userSubject').value.trim();
      const message = document.getElementById('userMessage').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill in all required fields.', 'info');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i data-lucide="loader-2" class="spin"></i> Sending message...`;
        if (window.lucide) window.lucide.createIcons();
      }

      // Check if WordPress AJAX endpoint is available
      if (window.josnaPortfolioAjax && window.josnaPortfolioAjax.ajaxUrl) {
        const formData = new FormData();
        formData.append('action', 'josna_submit_enquiry');
        formData.append('nonce', window.josnaPortfolioAjax.nonce);
        formData.append('name', name);
        formData.append('email', email);
        formData.append('subject', subject);
        formData.append('message', message);

        fetch(window.josnaPortfolioAjax.ajaxUrl, {
          method: 'POST',
          body: formData
        })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            showToast(data.data.message || `Thank you ${name}! Your enquiry has been sent.`, 'success');
            contactForm.reset();
          } else {
            showToast(data.data && data.data.message ? data.data.message : 'Error sending message. Please try again.', 'info');
          }
        })
        .catch(err => {
          console.error(err);
          showToast('Failed to send enquiry. Please check your connection.', 'info');
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i data-lucide="send"></i> <span>Send Message</span>`;
            if (window.lucide) window.lucide.createIcons();
          }
        });
      } else {
        // Fallback simulation for static standalone preview
        setTimeout(() => {
          showToast(`Thank you ${name}! Your message has been received. I'll get back to you promptly.`, 'success');
          contactForm.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i data-lucide="send"></i> <span>Send Message</span>`;
            if (window.lucide) window.lucide.createIcons();
          }
        }, 1200);
      }
    });
  }

  // Resume Download / View Simulation
  const resumeBtn = document.getElementById('downloadResumeBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   8. Mobile Drawer Menu
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   9. Scroll Spy & Active Nav Link Highlight
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset + 120;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

/* ==========================================================================
   10. Toast Notification System
   ========================================================================== */
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-msg toast-${type}`;
  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
