/**
 * AKASH RAI // CINEMATIC INTERACTIVE ENGINE
 * Features: Web Audio SFX, Draggable Split Slider, Project Modals,
 * Particle Simulation, ASHWA AI Terminal Easter Egg, and WhatsApp Pre-fill.
 */

// ================= 1. WEB AUDIO SFX SYNTHESIZER =================
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.initContext();
  }

  initContext() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    } catch (e) {
      console.warn("Web Audio API not supported", e);
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playHoverTick() {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(780, this.ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.02, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }

  playClick() {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playWhoosh() {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(320, this.ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.03, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.12);
  }
}

const audio = new AudioEngine();

// Sound toggle button
const soundToggle = document.getElementById('soundToggle');
const soundLabel = document.getElementById('soundLabel');
if (soundToggle) {
  soundToggle.addEventListener('click', () => {
    audio.enabled = !audio.enabled;
    soundLabel.textContent = audio.enabled ? 'SFX: ON' : 'SFX: OFF';
    soundToggle.style.opacity = audio.enabled ? '1' : '0.5';
    if (audio.enabled) audio.playClick();
  });
}

// Attach hover sound to links and buttons
document.querySelectorAll('a, button, .project-card, .metric-card').forEach(el => {
  el.addEventListener('mouseenter', () => audio.playHoverTick());
  el.addEventListener('click', () => audio.playClick());
});

// ================= 2. CUSTOM CURSOR TRACKER =================
const cursorDot = document.getElementById('cursorDot');
const cursorFollower = document.getElementById('cursorFollower');

if (cursorDot && cursorFollower && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followerX = mouseX;
  let followerY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderCursor() {
    followerX += (mouseX - followerX) * 0.18;
    followerY += (mouseY - followerY) * 0.18;
    cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;
    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);

  document.querySelectorAll('a, button, input, textarea, .slider-comparison-box').forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursorFollower.style.width = '54px';
      cursorFollower.style.height = '54px';
      cursorFollower.style.borderColor = '#ff2a3b';
      cursorFollower.style.backgroundColor = 'rgba(229, 9, 20, 0.08)';
    });
    item.addEventListener('mouseleave', () => {
      cursorFollower.style.width = '34px';
      cursorFollower.style.height = '34px';
      cursorFollower.style.borderColor = 'rgba(229, 9, 20, 0.5)';
      cursorFollower.style.backgroundColor = 'transparent';
    });
  });
}

// ================= 3D INTERACTIVE HERO PARALLAX ENGINE =================
const hero3DStage = document.getElementById('hero3DStage');
const heroPortraitStage = document.getElementById('heroPortraitStage');
const heroWatermark = document.getElementById('heroWatermark');
const heroSpotlight = document.getElementById('heroSpotlight');

if (hero3DStage && heroPortraitStage) {
  let targetTiltX = 0, targetTiltY = 0;
  let currentTiltX = 0, currentTiltY = 0;
  let watermarkX = 0, watermarkY = 0;
  let targetWatermarkX = 0, targetWatermarkY = 0;
  let spotlightX = 0, spotlightY = 0;
  let targetSpotlightX = 0, targetSpotlightY = 0;

  window.addEventListener('mousemove', (e) => {
    const rect = hero3DStage.getBoundingClientRect();
    const stageCenterX = rect.left + rect.width / 2;
    const stageCenterY = rect.top + rect.height / 2;

    // Normalized relative offset (-1 to 1)
    const nx = (e.clientX - stageCenterX) / (window.innerWidth / 2);
    const ny = (e.clientY - stageCenterY) / (window.innerHeight / 2);

    // 3D Tilt angles (in degrees)
    targetTiltY = Math.max(-22, Math.min(22, nx * 24));
    targetTiltX = Math.max(-22, Math.min(22, -ny * 24));

    // Reverse Parallax on background watermark text
    targetWatermarkX = -nx * 40;
    targetWatermarkY = -ny * 22;

    // Ambient spotlight follow
    targetSpotlightX = nx * 50;
    targetSpotlightY = ny * 35;
  });

  function animate3DHero() {
    // Smooth lerp damping
    currentTiltX += (targetTiltX - currentTiltX) * 0.12;
    currentTiltY += (targetTiltY - currentTiltY) * 0.12;
    watermarkX += (targetWatermarkX - watermarkX) * 0.08;
    watermarkY += (targetWatermarkY - watermarkY) * 0.08;
    spotlightX += (targetSpotlightX - spotlightX) * 0.1;
    spotlightY += (targetSpotlightY - spotlightY) * 0.1;

    // Apply 3D perspective rotation to portrait stage
    heroPortraitStage.style.transform = `perspective(1200px) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg) scale3d(1.05, 1.05, 1.05)`;

    // Apply parallax translation to background typography
    if (heroWatermark) {
      heroWatermark.style.transform = `translate(-50%, 0) translate3d(${watermarkX.toFixed(1)}px, ${watermarkY.toFixed(1)}px, -60px)`;
    }

    // Dynamic spotlight glow
    if (heroSpotlight) {
      heroSpotlight.style.transform = `translate(-50%, 0) translate(${spotlightX.toFixed(1)}px, ${spotlightY.toFixed(1)}px)`;
    }

    requestAnimationFrame(animate3DHero);
  }
  requestAnimationFrame(animate3DHero);

  // Return to center when mouse leaves window
  document.addEventListener('mouseleave', () => {
    targetTiltX = 0;
    targetTiltY = 0;
    targetWatermarkX = 0;
    targetWatermarkY = 0;
    targetSpotlightX = 0;
    targetSpotlightY = 0;
  });
}

// ================= 3. MOBILE MENU TOGGLE =================
const mobileNavToggle = document.getElementById('mobileNavToggle');
const navMenu = document.getElementById('navMenu');
if (mobileNavToggle && navMenu) {
  mobileNavToggle.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-open');
  });
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('mobile-open');
    });
  });
}

// ================= 4. CATEGORY FILTER (SELECTED WORK) =================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const cardCategory = card.dataset.category;
      if (filter === 'all' || cardCategory === filter) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.transition = 'opacity 0.3s ease, transform 0.35s ease';
          card.style.opacity = '1';
        }, 10);
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ================= 5. INTERACTIVE SPLIT SLIDER ("FROM RAW. TO REAL.") =================
const sliderBox = document.getElementById('sliderComparisonBox');
const sliderRealLayer = document.getElementById('sliderRealLayer');
const sliderRealInner = document.getElementById('sliderRealInner');
const sliderHandle = document.getElementById('sliderHandle');

if (sliderBox && sliderRealLayer && sliderHandle) {
  let isDragging = false;

  function syncSliderInnerWidth() {
    if (sliderRealInner && sliderBox.clientWidth > 0) {
      sliderRealInner.style.width = `${sliderBox.clientWidth}px`;
    }
  }
  syncSliderInnerWidth();
  window.addEventListener('resize', syncSliderInnerWidth);

  function updateSliderPosition(clientX) {
    const rect = sliderBox.getBoundingClientRect();
    let offsetX = clientX - rect.left;
    let percentage = (offsetX / rect.width) * 100;
    percentage = Math.max(5, Math.min(95, percentage));

    sliderRealLayer.style.width = `${percentage}%`;
    sliderHandle.style.left = `${percentage}%`;
  }

  sliderBox.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSliderPosition(e.clientX);
    audio.playWhoosh();
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) isDragging = false;
  });

  // Touch Support
  sliderBox.addEventListener('touchstart', (e) => {
    isDragging = true;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });
}

// ================= 6. PROJECT DETAIL MODAL DATA =================
const projectData = {
  ashwa: {
    title: "ASHWA AI // Windows Desktop Personal Assistant",
    category: "Dedicated Windows App • PySide6 • ElevenLabs Voice • Gemini API",
    image: "assets/projects/ashwa_ai_hud.jpg",
    description: "Dedicated Windows desktop application & background service created by Akash Rai. Powered by PySide6 hardware acceleration, ElevenLabs neural voice synthesis, Google Gemini API multimodal reasoning, and OpenCV gesture tracking.",
    highlights: [
      "Native PySide6 Windows desktop app with background system tray residency",
      "ElevenLabs voice engine with real-time speech synthesis & microphone listener",
      "Google Gemini API integration for instant multimodal reasoning & problem solving",
      "Direct Windows OS automation: volume, brightness, process management & Code Red security",
      "Futuristic Ashwatthama cyan HUD with live telemetry and voice waveform visualizer"
    ],
    tech: ["Python 3", "PySide6", "ElevenLabs API", "Google Gemini API", "OpenCV Vision", "Windows API"],
    actions: [
      { label: "Watch Architecture Video Reel ▶", url: "javascript:openShowreelModal()", primary: true },
      { label: "Discuss Architecture ↗", url: "#contact", primary: false }
    ]
  },
  weather: {
    title: "ASHWA Weather AI // Atmospheric Intelligence",
    category: "Live Web App • Geolocation HUD",
    image: "assets/projects/ashwa_weather.jpg",
    description: "Live atmospheric intelligence web app deployed on Netlify. Solves quick local weather lookup with GPS auto-detection, Indian city/state search, UV index analysis, wind direction compass, and AI-styled daily condition summaries.",
    highlights: [
      "Direct integration with Open-Meteo Atmospheric API (no API key limits)",
      "Automatic HTML5 browser geolocation detection with instant city search fallback",
      "Dynamic 24-hour and 7-day temperature & precipitation forecasts",
      "Responsive HUD design live on ashwa-weather.netlify.app"
    ],
    tech: ["JavaScript ES6", "Open-Meteo API", "HTML5 Geolocation", "CSS3", "Netlify"],
    actions: [
      { label: "Launch Live Web App ↗", url: "https://ashwa-weather.netlify.app/", primary: true }
    ]
  },
  gyaanzo: {
    title: "Gyaanzo // Student Super-App (In Development)",
    category: "EdTech Platform • AI Study Assistant",
    image: "assets/projects/gyaanzo_superapp.jpg",
    description: "Built for Indian university students to solve fragmented and outdated study materials by mapping structured course units directly to official syllabus references alongside AI-assisted study Q&A.",
    highlights: [
      "Complete Curriculum Tree: Education Level → Institution → Programme → Term → Subject → Official Units",
      "Structured syllabus unit verification paired with official university references",
      "Interactive AI Study Assistant powered by Google Gemini API (@google/genai)",
      "Supabase PostgreSQL backend with Next.js App Router, Tailwind CSS & jsPDF exports"
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "@google/genai", "Tailwind CSS"],
    actions: [
      { label: "Request Live Walkthrough", url: "#contact", primary: true }
    ]
  },
  legal: {
    title: "The Legal Forum // Legal Tech Portal (Prototype)",
    category: "Legal Tech • Admin & Consultancy UI",
    image: "assets/projects/the_legal_forum.jpg",
    description: "Digital consultancy portal prototype designed for practicing High Court advocates and business advisors to organize statutory compliance services, contracts, and business case workflows.",
    highlights: [
      "Dedicated legal consultancy modules tailored for retail businesses & SMEs",
      "Structured litigation case status and documentation layout",
      "Clean, high-contrast typography engineered for legal document readability",
      "Built on Next.js and Tailwind CSS responsive architecture"
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    actions: [
      { label: "Request Walkthrough", url: "#contact", primary: true }
    ]
  },
  technova: {
    title: "Technova Studio // Official Platform",
    category: "Software Studio • Brand Engineering",
    image: "assets/projects/technova_studio.jpg",
    description: "Official web platform of Technova Studio — Akash Rai's software architecture and digital technology venture. Focused on building high-performance modern business applications, landing experiences, and AI solutions.",
    highlights: [
      "Open-source repository available on GitHub",
      "Modern server-side rendered frontend with instant hydration",
      "Custom brand aesthetics and dynamic lead intake system",
      "Full integration with official social channels and client portfolios"
    ],
    tech: ["Next.js", "GitHub", "Supabase", "Tailwind CSS", "Vercel"],
    actions: [
      { label: "Open GitHub Repository ↗", url: "https://github.com/akash745791/technova-studio-web.git", primary: true }
    ]
  }
};

const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

function openProjectModal(key) {
  const data = projectData[key];
  if (!data || !modalBody || !projectModal) return;

  modalBody.innerHTML = `
    <div style="margin-bottom:1.5rem;">
      <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--red-bright); text-transform:uppercase;">${data.category}</span>
      <h2 style="font-family:var(--font-heading); font-size:1.8rem; color:#fff; margin-top:4px;">${data.title}</h2>
    </div>

    <div style="width:100%; height:260px; border-radius:var(--radius-md); overflow:hidden; margin-bottom:1.5rem; border:1px solid var(--border-subtle); background:#000;">
      <img src="${data.image}" alt="${data.title}" style="width:100%; height:100%; object-fit:cover;">
    </div>

    <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.7; margin-bottom:1.5rem;">
      ${data.description}
    </p>

    <h4 style="font-family:var(--font-mono); font-size:0.85rem; color:#fff; text-transform:uppercase; margin-bottom:0.75rem;">Key Architecture Highlights:</h4>
    <ul style="list-style:none; padding:0; margin-bottom:1.5rem; display:flex; flex-direction:column; gap:8px;">
      ${data.highlights.map(h => `
        <li style="display:flex; gap:10px; font-size:0.9rem; color:#cfcfe0;">
          <span style="color:var(--red-neon); font-weight:bold;">&bull;</span>
          <span>${h}</span>
        </li>
      `).join('')}
    </ul>

    <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:2rem;">
      ${data.tech.map(t => `<span class="tech-tag" style="background:rgba(229,9,20,0.1); border-color:var(--border-red); color:#fff;">${t}</span>`).join('')}
    </div>

    <div style="display:flex; gap:1rem; border-top:1px solid var(--border-subtle); padding-top:1.25rem;">
      ${data.actions.map(a => `
        <a href="${a.url}" ${a.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : 'onclick="closeProjectModal()"'} class="${a.primary ? 'btn-primary-hero' : 'btn-secondary-hero'}" style="font-size:0.82rem; padding:10px 20px;">
          ${a.label}
        </a>
      `).join('')}
    </div>
  `;

  projectModal.classList.add('open');
  audio.playClick();
}

function closeProjectModal() {
  if (projectModal) {
    projectModal.classList.remove('open');
    audio.playClick();
  }
}

if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });
}

// ================= SHOWREEL MODAL =================
const showreelModal = document.getElementById('showreelModal');
const ashwaVideoPlayer = document.getElementById('ashwaVideoPlayer');

function openShowreelModal() {
  if (projectModal && projectModal.classList.contains('open')) {
    projectModal.classList.remove('open');
  }
  if (showreelModal) {
    showreelModal.classList.add('open');
    if (ashwaVideoPlayer) {
      ashwaVideoPlayer.currentTime = 0;
      ashwaVideoPlayer.play().catch(() => {});
    }
    audio.playClick();
  }
}

function closeShowreelModal() {
  if (ashwaVideoPlayer) {
    ashwaVideoPlayer.pause();
  }
  if (showreelModal) {
    showreelModal.classList.remove('open');
    audio.playClick();
  }
}

if (showreelModal) {
  showreelModal.addEventListener('click', (e) => {
    if (e.target === showreelModal) closeShowreelModal();
  });
}

const triggerShowreel = document.getElementById('triggerShowreelModal');
if (triggerShowreel) {
  triggerShowreel.addEventListener('click', () => {
    openShowreelModal();
  });
}

// ================= CREDENTIAL VERIFICATION MODAL =================
const credentialModal = document.getElementById('credentialModal');
const credentialModalBody = document.getElementById('credentialModalBody');

const credentialData = {
  data_operator: {
    title: "Government Hospital Certified Data Operator",
    tag: "OFFICIAL TECHNICAL CERTIFICATION",
    year: "2024 — 2025",
    authority: "Government Hospital Technical Systems & Patient Records Division",
    description: "Formally certified in managing patient databases, digital record validation, clinical reporting, and computer systems operations with consistent accuracy.",
    competencies: [
      "Structured patient data entry & real-time digital record reconciliation",
      "Confidential patient database handling under strict administrative privacy protocols",
      "Operating hospital hardware systems, backup routines, and digital reporting",
      "Consistent accuracy across clinical and administrative record workflows"
    ],
    status: "Verified Official Record"
  },
  shuats_bca: {
    title: "Bachelor of Computer Applications (BCA)",
    tag: "UNIVERSITY HIGHER EDUCATION RECORD",
    year: "2026 — Present (1st Semester)",
    authority: "SHUATS / VIAET (Sam Higginbottom University of Agriculture, Technology & Sciences), Prayagraj, UP",
    description: "Currently in 1st Semester of Computer Applications at VIAET, focusing on algorithms, object-oriented programming in Python, database engineering, and artificial intelligence fundamentals.",
    competencies: [
      "Data Structures & Algorithmic Foundations",
      "Python Software Engineering & Computer Vision Implementation",
      "Relational Database Management Systems (RDBMS & SQL)",
      "Web Architecture, Modern Frameworks & Full-Stack Deployment"
    ],
    status: "1st Semester In Progress"
  },
  class_monitor: {
    title: "Elected Class Monitor & Student Leadership",
    tag: "SCHOOL LEADERSHIP & RESPONSIBILITY RECORD",
    year: "9th – 11th Standard",
    authority: "Janta Inter College, Ramkola, Kushinagar (UP Board)",
    description: "Served continuously as elected Class Monitor across 9th, 10th, and 11th standards. Entrusted with student discipline, institutional coordination, attendance records, and bridging communication between faculty and peers.",
    competencies: [
      "Consistent 3-year elected peer leadership and class administration",
      "Conflict resolution and student team organization",
      "Liaison between senior teachers, principal office, and classroom students",
      "Self-directed learning in technology and computer basics alongside academics"
    ],
    status: "Verified School Leadership Record"
  },
  up_board: {
    title: "UP Board Intermediate & High School Certifications",
    tag: "SECONDARY & HIGHER SECONDARY BOARD CREDENTIALS",
    year: "UPMSP Completed",
    authority: "Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP) & Janta Inter College, Ramkola",
    description: "Completed High School (10th Standard) and Intermediate (12th Standard) board education with foundations in mathematics, Hindi, English, and sciences prior to pursuing BCA.",
    competencies: [
      "High School (10th) & Intermediate (12th) Board Completion (UPMSP)",
      "Foundational analytical reasoning, mathematics, and communication",
      "Transitioned directly into technical operations & higher computer education"
    ],
    status: "Completed & Board Certified"
  }
};

function openCredentialModal(key) {
  const c = credentialData[key];
  if (!c || !credentialModal || !credentialModalBody) return;

  credentialModalBody.innerHTML = `
    <div style="margin-bottom:1.5rem;">
      <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--red-neon); text-transform:uppercase; letter-spacing:0.08em;">${c.tag} &bull; ${c.year}</span>
      <h2 style="font-family:var(--font-heading); font-size:1.8rem; color:#fff; margin-top:4px;">${c.title}</h2>
      <div style="font-family:var(--font-mono); font-size:0.85rem; color:#a0a0b5; margin-top:4px;">${c.authority}</div>
    </div>

    <div style="background:rgba(229,9,20,0.08); border:1px solid var(--border-red); border-radius:var(--radius-sm); padding:1rem 1.25rem; margin-bottom:1.5rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; font-family:var(--font-mono); font-size:0.78rem;">
        <span style="color:#fff;">STATUS: <strong>${c.status}</strong></span>
        <span style="color:var(--red-bright);">100% AUTHENTIC RECORD</span>
      </div>
    </div>

    <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6; margin-bottom:1.5rem;">
      ${c.description}
    </p>

    <h4 style="font-family:var(--font-mono); font-size:0.82rem; color:#fff; text-transform:uppercase; margin-bottom:0.75rem;">Verified Competencies &amp; Responsibilities:</h4>
    <ul style="list-style:none; padding:0; margin-bottom:1.75rem; display:flex; flex-direction:column; gap:8px;">
      ${c.competencies.map(comp => `
        <li style="display:flex; gap:10px; font-size:0.9rem; color:#d0d0e0;">
          <span style="color:var(--red-neon); font-weight:bold;">✓</span>
          <span>${comp}</span>
        </li>
      `).join('')}
    </ul>

    <div style="display:flex; justify-content:flex-end; border-top:1px solid var(--border-subtle); padding-top:1.25rem;">
      <button class="btn-primary-hero" onclick="closeCredentialModal()" style="font-size:0.82rem; padding:10px 22px;">
        CLOSE VERIFICATION
      </button>
    </div>
  `;

  credentialModal.classList.add('open');
  audio.playClick();
}

function closeCredentialModal() {
  if (credentialModal) {
    credentialModal.classList.remove('open');
    audio.playClick();
  }
}

if (credentialModal) {
  credentialModal.addEventListener('click', (e) => {
    if (e.target === credentialModal) closeCredentialModal();
  });
}

// ================= 7. PARTICLE SIMULATION (MAKE IT FEEL REAL) =================
const particleCanvas = document.getElementById('particles-canvas');
if (particleCanvas) {
  const ctx = particleCanvas.getContext('2d');
  let width = (particleCanvas.width = particleCanvas.offsetWidth);
  let height = (particleCanvas.height = particleCanvas.offsetHeight);

  window.addEventListener('resize', () => {
    if (particleCanvas.offsetWidth > 0 && particleCanvas.offsetHeight > 0) {
      width = particleCanvas.width = particleCanvas.offsetWidth;
      height = particleCanvas.height = particleCanvas.offsetHeight;
    }
  });

  const particles = [];
  const particleCount = 45;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      size: Math.random() * 2.5 + 1,
      alpha: Math.random() * 0.6 + 0.2
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.fillStyle = `rgba(255, 42, 59, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 75) {
          ctx.strokeStyle = `rgba(229, 9, 20, ${0.2 * (1 - dist / 75)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

// ================= 8. CONTACT FORM HANDLERS =================
function sendViaWhatsApp() {
  const name = document.getElementById('userName').value.trim() || "Visitor";
  const email = document.getElementById('userEmail').value.trim() || "Not provided";
  const type = document.getElementById('projectType').value;
  const message = document.getElementById('userMessage').value.trim();

  if (!message) {
    alert("Please enter your project brief or message before sending.");
    return;
  }

  const text = `*New Project Inquiry from akashraiportfolio.in*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Type:* ${encodeURIComponent(type)}%0A*Brief:* ${encodeURIComponent(message)}`;
  const waUrl = `https://wa.me/917457912227?text=${text}`;
  window.open(waUrl, '_blank');
}

function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('userName').value.trim();
  const email = document.getElementById('userEmail').value.trim();
  const type = document.getElementById('projectType').value;
  const message = document.getElementById('userMessage').value.trim();

  const subject = encodeURIComponent(`[Portfolio Inquiry] ${type} from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${type}\n\nProject Brief:\n${message}`);
  
  window.location.href = `mailto:akashrairai9198852680@gmail.com?subject=${subject}&body=${body}`;
}

// ================= 9. ASHWA AI HUD TERMINAL EASTER EGG =================
const ashwaTerminalModal = document.getElementById('ashwaTerminalModal');
const terminalInput = document.getElementById('terminalInput');
const terminalOutput = document.getElementById('terminalOutput');

function toggleAshwaTerminal() {
  if (!ashwaTerminalModal) return;
  const isOpen = ashwaTerminalModal.classList.contains('open');
  if (isOpen) {
    ashwaTerminalModal.classList.remove('open');
  } else {
    ashwaTerminalModal.classList.add('open');
    if (terminalInput) {
      setTimeout(() => terminalInput.focus(), 100);
    }
  }
  audio.playClick();
}

// Keyboard shortcut (Press ~ or ` to toggle)
window.addEventListener('keydown', (e) => {
  if (e.key === '`' || e.key === '~') {
    e.preventDefault();
    toggleAshwaTerminal();
  }
  if (e.key === 'Escape') {
    if (ashwaTerminalModal && ashwaTerminalModal.classList.contains('open')) {
      toggleAshwaTerminal();
    }
    if (projectModal && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
    if (showreelModal && showreelModal.classList.contains('open')) {
      closeShowreelModal();
    }
    if (credentialModal && credentialModal.classList.contains('open')) {
      closeCredentialModal();
    }
  }
});

function handleTerminalCommand(e) {
  if (e.key !== 'Enter') return;
  const cmd = terminalInput.value.trim().toLowerCase();
  terminalInput.value = '';

  const addLine = (text) => {
    const div = document.createElement('div');
    div.innerHTML = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  addLine(`<span style="color:#64748b;">akash@portfolio:~$</span> ${cmd}`);

  switch (cmd) {
    case 'help':
      addLine(`
        AVAILABLE COMMANDS:<br>
        &bull; <span style="color:#fff;">projects</span> - List all 5 built platforms with URLs<br>
        &bull; <span style="color:#fff;">skills</span> - Technical capabilities and proficiency<br>
        &bull; <span style="color:#fff;">about</span> - Developer overview and university credentials<br>
        &bull; <span style="color:#fff;">contact</span> - Direct phone, WhatsApp, email coordinates<br>
        &bull; <span style="color:#fff;">ashwa</span> - Core neural concept specification<br>
        &bull; <span style="color:#fff;">matrix</span> - Toggle Hacker Matrix theme mode<br>
        &bull; <span style="color:#fff;">clear</span> - Wipe terminal output buffer
      `);
      break;

    case 'projects':
      addLine(`
        CORE PROJECTS (5):<br>
        1. ASHWA AI Desktop System (Desktop Build: Python, PySide6, ElevenLabs, Gemini API)<br>
        2. ASHWA Weather AI (Live App: https://ashwa-weather.netlify.app/)<br>
        3. Gyaanzo Student Super-App (In Development: Next.js, Supabase, @google/genai)<br>
        4. The Legal Forum (Prototype: Next.js, Tailwind CSS Legal Portal)<br>
        5. Technova Studio Web (Open-Source: https://github.com/akash745791/technova-studio-web.git)
      `);
      break;

    case 'skills':
      addLine(`
        TECHNICAL MATRIX:<br>
        &bull; Languages: Python 3, JavaScript (ES6+), TypeScript, HTML5, CSS3, SQL<br>
        &bull; Frameworks: Next.js (App Router), React, Tailwind CSS, PySide6<br>
        &bull; Databases: PostgreSQL, Supabase, SQLite<br>
        &bull; AI & Vision: Google Gemini API (@google/genai), OpenCV, ElevenLabs Voice AI
      `);
      break;

    case 'about':
      addLine(`
        AKASH RAI // BIO:<br>
        &bull; BCA Student (1st Semester in Progress), SHUATS / VIAET Prayagraj<br>
        &bull; Founder at Technova Studio<br>
        &bull; Certified Data Operator (Government Hospital Systems, 2024–2025)<br>
        &bull; Location: Prayagraj, Uttar Pradesh, India
      `);
      break;

    case 'contact':
      addLine(`
        COMMUNICATION CHANNELS:<br>
        &bull; Email: akashrairai9198852680@gmail.com<br>
        &bull; WhatsApp / Phone: +91 7457912227<br>
        &bull; LinkedIn: https://www.linkedin.com/in/akash-rai-04a779297<br>
        &bull; GitHub: https://github.com/akash745791
      `);
      break;

    case 'ashwa':
      addLine(`
        ASHWA NEURAL CONCEPT:<br>
        Inspired by the immortal legend of Ashwatthama. An ongoing initiative exploring autonomous systems, computer vision, local model fine-tuning, and desktop orchestration.
      `);
      break;

    case 'matrix':
      document.body.classList.toggle('matrix-theme');
      addLine(`[STATUS]: Matrix Theme toggled.`);
      break;

    case 'clear':
      terminalOutput.innerHTML = '';
      break;

    default:
      addLine(`<span style="color:#ef4444;">Command not recognized: '${cmd}'. Type 'help' for matrix commands.</span>`);
  }
}
