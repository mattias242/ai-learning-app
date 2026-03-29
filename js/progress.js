// Progress tracking with localStorage (persists across sessions)

const Progress = {
  STORAGE_KEY: 'ai-learning-progress',
  TOTAL_STEPS: 10,

  // Get all progress data
  getData() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : { completedSteps: [], currentStep: 1 };
    } catch {
      return { completedSteps: [], currentStep: 1 };
    }
  },

  // Save progress data
  saveData(data) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Could not save progress:', e);
    }
  },

  // Mark a step as completed
  completeStep(stepNumber) {
    const data = this.getData();
    if (!data.completedSteps.includes(stepNumber)) {
      data.completedSteps.push(stepNumber);
      data.completedSteps.sort((a, b) => a - b);
    }
    if (stepNumber >= data.currentStep && stepNumber < this.TOTAL_STEPS) {
      data.currentStep = stepNumber + 1;
    }
    this.saveData(data);
    this.updateUI();
  },

  // Check if a step is completed
  isCompleted(stepNumber) {
    return this.getData().completedSteps.includes(stepNumber);
  },

  // Get completion percentage
  getPercentage() {
    const data = this.getData();
    return Math.round((data.completedSteps.length / this.TOTAL_STEPS) * 100);
  },

  // Get current step
  getCurrentStep() {
    return this.getData().currentStep;
  },

  // Reset all progress
  reset() {
    localStorage.removeItem(this.STORAGE_KEY);
    this.updateUI();
  },

  // Update UI elements
  updateUI() {
    // Update progress bar
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
      progressFill.style.width = `${this.getPercentage()}%`;
    }

    // Update step cards
    document.querySelectorAll('.step-card').forEach((card, index) => {
      const stepNum = index + 1;
      if (this.isCompleted(stepNum)) {
        card.classList.add('completed');
      } else {
        card.classList.remove('completed');
      }
    });
  }
};

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Progress;
}
