// Sidebar Navigation Component

const Sidebar = {
  STEPS: [
    { num: 1, title: 'Vad är AI?', url: 'step-01.html' },
    { num: 2, title: 'Maskininlärning', url: 'step-02.html' },
    { num: 3, title: 'Stora språkmodeller', url: 'step-03.html' },
    { num: 4, title: 'AI-modeller idag', url: 'step-04.html' },
    { num: 5, title: 'AI-leverantörer', url: 'step-05.html' },
    { num: '⚖️', title: 'AI-etik & Risker', url: 'step-05b-etik.html', bonus: true },
    { num: 6, title: 'Chat & Text', url: 'step-06.html' },
    { num: 7, title: 'Bildgenerering', url: 'step-07.html' },
    { num: 8, title: 'Video & Animation', url: 'step-08.html' },
    { num: 9, title: 'Musik & Ljud', url: 'step-09.html' },
    { num: 10, title: 'Programmering', url: 'step-10.html' },
    { num: '🇸🇪', title: 'Svenska AI-tjänster', url: 'step-11-svenska-ai.html', bonus: true },
    { num: '🛠️', title: 'Utvecklarverktyg', url: 'step-12-utvecklarverktyg.html', bonus: true },
    { num: '🔒', title: 'Risker & Integritet', url: 'step-13-risker-integritet.html', bonus: true }
  ],

  init() {
    this.injectSidebar();
    this.setupToggle();
    this.updateProgress();
    this.setupKeyboardShortcuts();
  },

  // Get the base path for URLs depending on current page
  getBasePath() {
    const path = window.location.pathname;
    if (path.includes('/steps/')) {
      return '';
    }
    return 'steps/';
  },

  // Get home path
  getHomePath() {
    const path = window.location.pathname;
    if (path.includes('/steps/')) {
      return '../index.html';
    }
    return 'index.html';
  },

  // Get glossary path
  getGlossaryPath() {
    const path = window.location.pathname;
    if (path.includes('/steps/')) {
      return '../glossary.html';
    }
    return 'glossary.html';
  },

  // Get about page path
  getAboutPath() {
    const path = window.location.pathname;
    if (path.includes('/steps/')) {
      return '../om.html';
    }
    return 'om.html';
  },

  // Get current step number from URL
  getCurrentStep() {
    const path = window.location.pathname;
    const match = path.match(/step-(\d+)/);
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
    const percentage = Math.round((completedCount / 10) * 100);
    const remainingSteps = 10 - completedCount;
    const remainingTime = remainingSteps * 5;

    const currentUrl = window.location.pathname;

    let stepsHTML = this.STEPS.map(step => {
      // Check if this step is active (either by step number or by URL match)
      const isActive = step.bonus
        ? currentUrl.includes(step.url)
        : step.num === currentStep;
      const isCompleted = !step.bonus && completedSteps.includes(step.num);
      let classes = 'sidebar-nav-link';
      if (isActive) classes += ' active';
      if (isCompleted) classes += ' completed';
      if (step.bonus) classes += ' bonus';

      return `
        <li class="sidebar-nav-item">
          <a href="${basePath}${step.url}" class="${classes}" data-step="${step.num}">
            <span class="sidebar-step-number ${step.bonus ? 'bonus-icon' : ''}"><span>${step.num}</span></span>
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
            <strong>${completedCount}/10</strong> steg genomförda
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
            <li>
              <a href="${this.getGlossaryPath()}" class="sidebar-footer-link">
                <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                <span>Ordlista</span>
              </a>
            </li>
            <li>
              <a href="${this.getAboutPath()}" class="sidebar-footer-link">
                <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                <span>Om AI-Akademin</span>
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
    const percentage = Math.round((completedCount / 10) * 100);
    const remainingSteps = 10 - completedCount;
    const remainingTime = remainingSteps * 5;

    const summaryText = document.querySelector('.progress-summary-text strong');
    const summaryFill = document.querySelector('.progress-summary-fill');
    const summaryTime = document.querySelector('.progress-summary-time');

    if (summaryText) summaryText.textContent = `${completedCount}/10`;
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
          if (currentStep > 0 && currentStep < 10) {
            e.preventDefault();
            window.location.href = `${basePath}step-${String(currentStep + 1).padStart(2, '0')}.html`;
          }
          break;

        case 'ArrowLeft':
          // Previous step
          if (currentStep > 1) {
            e.preventDefault();
            window.location.href = `${basePath}step-${String(currentStep - 1).padStart(2, '0')}.html`;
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
