# Review Flow Extension - Demo Use Cases Plan

This document outlines the strategy for creating demo PRs and screenshots for the extension landing page and store listing.

## Overview

Create a demo repository with realistic PRs that showcase all extension features and various use case scenarios. This will help users understand the extension and provide material for screenshots.

---

## PR Variation Scenarios

Different types of PRs to create in the demo repository:

### 1. Feature PR - Large Multi-Component Change (15-25 files)
- **Scenario**: New authentication system
- **Files**: Mix of frontend, backend, tests, config
- **Showcases**:
  - Grouping files by layer (UI/API/Tests)
  - Reordering groups
  - Notes per group explaining review order

### 2. Refactoring PR - Widespread Changes (20-30 files)
- **Scenario**: Rename a major concept across codebase
- **Files**: Many small changes in multiple directories
- **Showcases**:
  - Search functionality to find specific files
  - Grouping by concern vs directory structure
  - Value of organization for large PRs

### 3. Bug Fix PR - Targeted Changes (3-7 files)
- **Scenario**: Fix with root cause + tests + docs
- **Files**: Small focused set
- **Showcases**:
  - Simple grouping (Fix/Tests/Docs)
  - Notes explaining the bug trace
  - Extension works well for small PRs too

### 4. Design System Update (10-15 files)
- **Scenario**: Component library changes with stories
- **Files**: CSS/styling updates across components
- **Showcases**:
  - Grouping by component
  - File count badges
  - Drag-drop reordering
  - Visual organization

### 5. Migration PR - Before/After Pattern (15-20 files)
- **Scenario**: Migrate from one library to another
- **Files**: Deletions + additions
- **Showcases**:
  - Group files by "Old files (being removed)" vs "New files" vs "Updated files"
  - Clear migration narrative
  - Temporal organization

### 6. Monorepo PR - Cross-Package Changes (12-18 files)
- **Scenario**: Changes spanning multiple packages/modules
- **Files**: Updates across package boundaries
- **Showcases**:
  - Grouping by package
  - Reordering to show review flow path
  - Managing complexity

### 7. Documentation + Implementation PR (8-12 files)
- **Scenario**: Feature with comprehensive docs
- **Files**: Code + markdown docs
- **Showcases**:
  - Separate "Implementation" vs "Documentation" vs "Tests" groups
  - Logical review order
  - Clear separation of concerns

---

## Extension Feature Demonstrations

Core capabilities to highlight across demo PRs:

### Core Organization
- ✅ Create custom groups with names + notes
- ✅ Drag files into groups
- ✅ Drag files between groups
- ✅ Drag files back to ungrouped
- ✅ Reorder files within groups
- ✅ Reorder entire groups
- ✅ File chip "+" button for quick group assignment
- ✅ File count badges on groups
- ✅ Delete groups (hover-only button)

### Navigation & Sync
- ✅ Main pane sync (show groups in main PR view)
- ✅ Click file chips to scroll + highlight
- ✅ Click group headers to scroll to group
- ✅ Unsynced indicator (when changes need re-sync)
- ✅ Collapsible groups in main pane
- ✅ Auto-expand collapsed groups on navigation

### Search & Filter
- ✅ Search files/groups in sidebar
- ✅ Empty state when no results
- ✅ Disable drag-drop while searching
- ✅ Normalized matching

### Collaboration
- ✅ Copy configuration button
- ✅ Paste config in PR comment
- ✅ Auto-load from PR comments for other users
- ✅ Version + timestamp tracking
- ✅ Markdown-collapsed format in comments

### UI/UX
- ✅ Dark mode support (comprehensive)
- ✅ Edit/Review mode toggle (iOS-style switch)
- ✅ Octicons integration
- ✅ File status badges (added/modified/deleted)
- ✅ Viewed file tracking integration
- ✅ Icon-only buttons with tooltips
- ✅ Accessibility (aria-labels)

---

## Demo Repository Structure

The demo-app directory contains a realistic web app:

```
demo-app/
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Utility functions
│   │   ├── services/      # API services
│   │   └── styles/        # CSS/styling
│   ├── tests/             # Frontend tests
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── models/        # Data models
│   │   ├── services/      # Business logic
│   │   ├── middleware/    # Express middleware
│   │   └── utils/         # Backend utilities
│   ├── tests/             # Backend tests
│   └── package.json
├── docs/                  # Documentation
│   ├── API.md
│   ├── ARCHITECTURE.md
│   └── CONTRIBUTING.md
└── config/                # Configuration files
```

---

## Priority PRs to Create

Create these PRs in order, with increasing complexity:

### 1. "The Perfect Demo" PR (Priority: HIGHEST)
- **Files**: 12-15 files
- **Content**: Complete feature with all layers
- **Groups**:
  - UI Components
  - API Layer
  - Tests
  - Documentation
- **Purpose**: Full workflow demonstration from start to finish
- **Screenshot material**: Primary hero shots, all features in action

### 2. "Large Refactor" PR (Priority: HIGH)
- **Files**: 25+ files
- **Content**: Rename/restructure major concept
- **Purpose**: Show search + organization value for large PRs
- **Screenshot material**: Before/after organization, search functionality

### 3. "Team Collaboration" PR (Priority: HIGH)
- **Files**: 10-15 files
- **Content**: Feature with shared configuration
- **Purpose**: Demonstrate copy/paste config workflow
- **Screenshot material**: Config in comment, auto-load experience

### 4. "Simple Bug Fix" PR (Priority: MEDIUM)
- **Files**: 3-5 files
- **Content**: Targeted bug fix with tests
- **Groups**: The Fix, Tests, Docs
- **Purpose**: Show extension isn't overkill for small PRs
- **Screenshot material**: Lightweight usage

### 5. "Complex Feature" PR (Priority: MEDIUM)
- **Files**: 20+ files with deep nesting
- **Content**: Multi-layer feature implementation
- **Purpose**: Multiple group reordering, main pane sync
- **Screenshot material**: Navigation features, complex organization

---

## Screenshot Checklist for Extension Store

Must-have screenshots for the extension listing:

1. **Hero Shot**: Full extension view with organized PR (light + dark mode)
2. **Before/After**: Ungrouped files vs organized groups
3. **Drag-and-Drop**: In action with visual drop indicator
4. **Main Pane Sync**: Groups rendered in main PR view
5. **Search Functionality**: Search bar with filtered results
6. **Copy/Share Config**: Config workflow in PR comments
7. **Dark Mode**: Full dark mode showcase
8. **File Chip Menu**: "+" button and group picker
9. **Unsynced Indicator**: Yellow indicator + sync animation
10. **Navigation**: Click-to-scroll-highlight feature
11. **Group Features**: File count badges, notes, reordering
12. **Edit/Review Toggle**: iOS-style mode switch

---

## Implementation Timeline

### Phase 1: Repository Setup ✅
1. ✅ Create demo repository with realistic structure
2. ✅ Add initial codebase (basic web app)
3. Set up Git history for realistic PRs

### Phase 2: Core Demo PRs
1. Create "The Perfect Demo" PR
2. Create "Large Refactor" PR
3. Create "Team Collaboration" PR
4. Add review flow configurations to each

### Phase 3: Additional PRs
1. Create "Simple Bug Fix" PR
2. Create "Complex Feature" PR
3. Create remaining scenario PRs

### Phase 4: Screenshots & Documentation
1. Take all required screenshots (light + dark)
2. Create step-by-step guide using demo PRs
3. Add captions and annotations
4. Prepare extension store listing content

---

## Notes

- Demo repository should be public for easy access
- PRs should remain open (not merged) for demo purposes
- Each PR should have realistic commits and descriptions
- Consider adding realistic PR discussions/comments
- Test all features on each demo PR before screenshots
- Ensure dark mode looks good in all screenshots
- Use consistent browser zoom level for screenshots
