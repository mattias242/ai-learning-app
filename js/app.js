// AI Learning App - Main Application Logic

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProgress();
  initQuiz();
  initServiceLinks();
  initLastModified();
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

  toggle.innerHTML = theme === 'dark'
    ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"/></svg>';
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
  const match = path.match(/step-(\d+)/);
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
      // Could add analytics here
    });
  });
}

// Copy to clipboard
function copyPrompt(btn) {
  const card = btn.closest('.prompt-card');
  const code = card.querySelector('code');
  const text = code.textContent;

  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = 'Kopierad!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Kopiera';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// Last Modified Date Stamp
function initLastModified() {
  const stepNav = document.querySelector('.step-nav');
  if (!stepNav) return;

  const date = new Date(document.lastModified);
  const formatted = date.toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' });

  const stamp = document.createElement('p');
  stamp.className = 'page-updated';
  stamp.textContent = `Uppdaterad: ${formatted}`;
  stepNav.insertAdjacentElement('afterend', stamp);
}

// Utility: Smooth scroll to element
function scrollToElement(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Utility: Format numbers
function formatNumber(num) {
  if (num >= 1000000000) return (num / 1000000000).toFixed(1) + 'B';
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}
