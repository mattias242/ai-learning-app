// Sidebar Navigation Component - Senior Version (5 steg)

const Sidebar = {
  STEPS: [
    { num: 1, title: 'Vad är AI?', url: 'steg-01.html' },
    { num: 2, title: 'Prata med AI', url: 'steg-02.html' },
    { num: 3, title: 'Skapa bilder', url: 'steg-03.html' },
    { num: 4, title: 'Musik och röst', url: 'steg-04.html' },
    { num: 5, title: 'Tips och säkerhet', url: 'steg-05.html' }
  ],

  TOTAL_STEPS: 5,

  init() {
    this.injectSidebar();
    this.setupToggle();
    this.updateProgress();
    this.setupKeyboardShortcuts();
  },

  // Get the base path for URLs depending on current page
  getBasePath() {
    const path = window.location.pathname;
    if (path.includes('/steg/')) {
      return '';
    }
    return 'steg/';
  },

  // Get home path
  getHomePath() {
    const path = window.location.pathname;
    if (path.includes('/steg/')) {
      return '../index.html';
    }
    return 'index.html';
  },

  // Get current step number from URL
  getCurrentStep() {
    const path = window.location.pathname;
    const match = path.match(/steg-(\d+)/);
    return match ? parseInt(match[1]) : 0;
  },

  // Inject sidebar HTML into the page
  injectSidebar() {
    const body = document.body;
    const header = document.querySelector('.header');

    // Add layout class to body
    body.classList.add('layout-with-sidebar');

    // Add hamburger button to header
    const headerContainer = header.querySelector('.container');
    const themeToggle = header.querySelector('.theme-toggle');

    const hamburgerBtn = document.createElement('button');
    hamburgerBtn.className = 'sidebar-toggle';
    hamburgerBtn.setAttribute('aria-label', 'Öppna meny');
    hamburgerBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
      </svg>
    `;
    headerContainer.insertBefore(hamburgerBtn, themeToggle);

    // Create sidebar overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    body.appendChild(overlay);

    // Create sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.innerHTML = this.getSidebarHTML();
    body.appendChild(sidebar);
  },

  // Generate sidebar HTML
  getSidebarHTML() {
    const basePath = this.getBasePath();
    const homePath = this.getHomePath();
    const currentStep = this.getCurrentStep();
    const completedSteps = typeof Progress !== 'undefined' ? Progress.getData().completedSteps : [];
    const completedCount = completedSteps.length;
    const percentage = Math.round((completedCount / this.TOTAL_STEPS) * 100);
    const remainingSteps = this.TOTAL_STEPS - completedCount;
    const remainingTime = remainingSteps * 5;

    let stepsHTML = this.STEPS.map(step => {
      const isActive = step.num === currentStep;
      const isCompleted = completedSteps.includes(step.num);
      let classes = 'sidebar-nav-link';
      if (isActive) classes += ' active';
      if (isCompleted) classes += ' completed';

      return `
        <li class="sidebar-nav-item">
          <a href="${basePath}${step.url}" class="${classes}" data-step="${step.num}">
            <span class="sidebar-step-number"><span>${step.num}</span></span>
            <span>${step.title}</span>
          </a>
        </li>
      `;
    }).join('');

    return `
      <div class="sidebar-content">
        <div class="sidebar-header">
          <span class="sidebar-title">Kursinnehåll</span>
        </div>

        <div class="progress-summary">
          <div class="progress-summary-text">
            <strong>${completedCount}/${this.TOTAL_STEPS}</strong> steg genomförda
          </div>
          <div class="progress-summary-bar">
            <div class="progress-summary-fill" style="width: ${percentage}%"></div>
          </div>
          <div class="progress-summary-time">
            ⏱️ ~${remainingTime} min kvar
          </div>
        </div>

        <nav>
          <ul class="sidebar-nav">
            ${stepsHTML}
          </ul>
        </nav>

        <div class="sidebar-footer">
          <ul class="sidebar-footer-links">
            <li>
              <a href="${homePath}" class="sidebar-footer-link">
                <svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                <span>Startsidan</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    `;
  },

  // Setup toggle functionality
  setupToggle() {
    const toggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    if (!toggle || !sidebar) return;

    const openSidebar = () => {
      sidebar.classList.add('open');
      overlay.classList.add('visible');
      toggle.setAttribute('aria-expanded', 'true');
    };

    const closeSidebar = () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('visible');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });

    overlay.addEventListener('click', closeSidebar);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        closeSidebar();
      }
    });
  },

  // Update progress display
  updateProgress() {
    if (typeof Progress === 'undefined') return;

    const completedSteps = Progress.getData().completedSteps;
    const links = document.querySelectorAll('.sidebar-nav-link');

    links.forEach(link => {
      const stepNum = parseInt(link.dataset.step);
      if (completedSteps.includes(stepNum)) {
        link.classList.add('completed');
      }
    });

    // Update summary
    const completedCount = completedSteps.length;
    const percentage = Math.round((completedCount / this.TOTAL_STEPS) * 100);
    const remainingSteps = this.TOTAL_STEPS - completedCount;
    const remainingTime = remainingSteps * 5;

    const summaryText = document.querySelector('.progress-summary-text strong');
    const summaryFill = document.querySelector('.progress-summary-fill');
    const summaryTime = document.querySelector('.progress-summary-time');

    if (summaryText) summaryText.textContent = `${completedCount}/${this.TOTAL_STEPS}`;
    if (summaryFill) summaryFill.style.width = `${percentage}%`;
    if (summaryTime) summaryTime.textContent = `⏱️ ~${remainingTime} min kvar`;
  },

  // Setup keyboard shortcuts
  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Don't trigger if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      const currentStep = this.getCurrentStep();
      const basePath = this.getBasePath();

      switch (e.key) {
        case 'ArrowRight':
          // Next step
          if (currentStep > 0 && currentStep < this.TOTAL_STEPS) {
            e.preventDefault();
            window.location.href = `${basePath}steg-${String(currentStep + 1).padStart(2, '0')}.html`;
          }
          break;

        case 'ArrowLeft':
          // Previous step
          if (currentStep > 1) {
            e.preventDefault();
            window.location.href = `${basePath}steg-${String(currentStep - 1).padStart(2, '0')}.html`;
          } else if (currentStep === 1) {
            e.preventDefault();
            window.location.href = this.getHomePath();
          }
          break;

        case 'h':
        case 'H':
          // Go home
          if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            window.location.href = this.getHomePath();
          }
          break;
      }
    });
  }
};

// Initialize sidebar when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  Sidebar.init();
});
