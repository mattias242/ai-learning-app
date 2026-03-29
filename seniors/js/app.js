// AI för Seniorer - Main Application Logic

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProgress();
  initQuiz();
  initServiceLinks();
});

// Theme Management
function initTheme() {
  const themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) return;

  // Check saved preference or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (systemDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcon(theme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;

  // Sun icon for dark mode (click to switch to light)
  // Moon icon for light mode (click to switch to dark)
  if (theme === 'dark') {
    toggle.innerHTML = `
      <svg viewBox="0 0 24 24" class="theme-icon">
        <circle cx="12" cy="12" r="5" fill="#ffffff"/>
        <line x1="12" y1="1" x2="12" y2="3" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <line x1="12" y1="21" x2="12" y2="23" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <line x1="1" y1="12" x2="3" y2="12" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <line x1="21" y1="12" x2="23" y2="12" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <span class="theme-label">Ljust läge</span>
    `;
  } else {
    toggle.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor" class="theme-icon">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
      </svg>
      <span class="theme-label">Mörkt läge</span>
    `;
  }
}

// Progress Management
function initProgress() {
  if (typeof Progress !== 'undefined') {
    Progress.updateUI();
  }

  // Mark step as complete when reaching bottom of page
  const stepNumber = getCurrentStepNumber();
  if (stepNumber > 0) {
    let hasMarkedComplete = false;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasMarkedComplete) {
          hasMarkedComplete = true;
          if (typeof Progress !== 'undefined') {
            Progress.completeStep(stepNumber);
          }
        }
      });
    }, { threshold: 0.5 });

    const stepNav = document.querySelector('.step-nav');
    if (stepNav) {
      observer.observe(stepNav);
    }
  }
}

function getCurrentStepNumber() {
  const path = window.location.pathname;
  const match = path.match(/steg-(\d+)/);
  return match ? parseInt(match[1]) : 0;
}

// Quiz Functionality
function initQuiz() {
  document.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', handleQuizAnswer);
  });
}

function handleQuizAnswer(e) {
  const option = e.currentTarget;
  const quiz = option.closest('.quiz-card');
  const options = quiz.querySelectorAll('.quiz-option');

  // Prevent multiple answers
  if (quiz.classList.contains('answered')) return;
  quiz.classList.add('answered');

  // Check answer
  const isCorrect = option.dataset.correct === 'true';
  option.classList.add(isCorrect ? 'correct' : 'incorrect');

  // Show correct answer if wrong
  if (!isCorrect) {
    options.forEach(opt => {
      if (opt.dataset.correct === 'true') {
        opt.classList.add('correct');
      }
    });
  }

  // Disable all options
  options.forEach(opt => {
    opt.style.pointerEvents = 'none';
  });
}

// Service Links - Track clicks
function initServiceLinks() {
  document.querySelectorAll('.btn-demo').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const serviceName = btn.dataset.service || 'unknown';
      console.log(`Opening service: ${serviceName}`);
    });
  });
}

// Utility: Smooth scroll to element
function scrollToElement(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
