# Portfolio Page Implementation Plan

## Overview
Build a comprehensive Portfolio page with three sections: Student Work Showcase, Achievements & Badges, and Growth Timeline. Follows the existing page pattern (sd-layout, sd-topbar, sd-sidebar, sd-main).

## Files to Create/Modify

### 1. `src/data/portfolioData.ts` (NEW)
Mock data for the portfolio:
- **Projects**: 3 projects from ENG 603 (Wearable prototype v1, v2, Signal Processing Dashboard) with title, studio, week, date, description, tags, thumbnail placeholder, and status
- **Achievements**: 8 badges (e.g. "First Prototype", "Signal Master", "Peer Reviewer", "Lab Warrior", "Quiz Ace", "Systems Thinker", "Design Innovator", "Presentation Ready") with title, description, icon, earnedDate, and domain color
- **Timeline Events**: ~10 chronological milestones (submissions, quiz completions, peer reviews, presentations) with date, type, title, description, studio reference

### 2. `src/pages/Portfolio.tsx` (NEW)
Page structure:
- Same shell as Growth.tsx (topbar, sidebar with Portfolio nav active, sd-main)
- **Header**: "My Portfolio" title + student name subtitle
- **Section 1 — Projects**: Grid of project cards with image placeholder, title, studio badge, date, tags, status chip
- **Section 2 — Achievements**: Horizontal grid of badge cards with icon, title, description, earned date, domain color accent
- **Section 3 — Timeline**: Vertical timeline with date, event type icon, title, description; connected by a vertical line

### 3. `src/pages/Portfolio.css` (NEW)
Styles with `pf-*` prefix:
- `pf-header`, `pf-title`, `pf-subtitle`
- `pf-section`, `pf-section-title`
- Project cards: `pf-projects`, `pf-project-card`, `pf-project-thumb`, `pf-project-info`, `pf-project-tags`
- Achievement badges: `pf-achievements`, `pf-badge-card`, `pf-badge-icon`, `pf-badge-info`
- Timeline: `pf-timeline`, `pf-timeline-item`, `pf-timeline-dot`, `pf-timeline-line`, `pf-timeline-content`

### 4. `src/App.tsx` (MODIFY)
- Import Portfolio
- Add route: `<Route path="/portfolio" element={<Portfolio />} />`

### 5. Wire sidebar Portfolio button in ALL pages (MODIFY)
Update the Portfolio nav button in: Growth.tsx, MyStudios.tsx, StudentDashboard.tsx, ExploreStudios.tsx, StudioDetail.tsx, WeekDetail.tsx
- Add `onClick={() => navigate('/portfolio')}`
- Add `className={`sd-nav-item ${isActive('/portfolio') ? 'sd-nav-item--active' : ''}`}`

## Design
- Same glass-morphism card style (white bg + blur + subtle border)
- Color accents from domain system (indigo, amber, green, etc.)
- Responsive grid layout matching existing patterns
