# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AI-Akademin is a static Swedish-language educational website teaching AI concepts in 10 steps. It's a vanilla HTML/CSS/JS project with no build system or package manager.

## Deployment

Deploy to Synology Web Station NAS:
```bash
./deploy.sh
```
The script uses rsync over SSH to sync files to `neomeda-nas.local`. Configuration variables are at the top of the script.

## Architecture

### File Structure
- `index.html` - Landing page with course overview
- `steps/step-XX.html` - Individual lesson pages (01-10, plus bonus step-05b-etik.html)
- `glossary.html` - AI terminology glossary
- `js/` - Client-side JavaScript modules
- `styles/main.css` - All CSS with CSS custom properties for theming

### JavaScript Modules
Three modules loaded in order on every page:
1. `js/progress.js` - `Progress` object handles localStorage-based course completion tracking
2. `js/sidebar.js` - `Sidebar` object dynamically injects navigation sidebar into all pages
3. `js/app.js` - Main app logic: theme toggle, quiz functionality, progress auto-marking

### Key Patterns
- **Progress tracking**: Steps auto-complete when user scrolls to bottom (IntersectionObserver on `.step-nav`)
- **Theme system**: CSS custom properties under `:root` and `[data-theme="dark"]`; preference stored in localStorage
- **Sidebar injection**: `Sidebar.injectSidebar()` dynamically creates navigation on page load; step list is hardcoded in `STEPS` array
- **Keyboard navigation**: Arrow keys navigate between steps, H goes home

### Adding New Steps
1. Create `steps/step-XX.html` following existing template structure
2. Add entry to `Sidebar.STEPS` array in `js/sidebar.js`
3. Update `Progress.TOTAL_STEPS` if adding beyond step 10
4. Update step grid in `index.html`
