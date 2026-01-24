# PR Tracker - Demo Repository

This document tracks all demo PRs created for showcasing the Review Flow extension.

## Status Legend
- 🔴 Not Started
- 🟡 In Progress
- 🟢 Completed
- ✅ Screenshots Taken

---

## Demo PRs

### 1. The Perfect Demo - Complete Feature Implementation
**Status**: 🟢 Completed
**Priority**: HIGHEST
**Branch**: `demo/perfect-demo`
**PR**: [#1](https://github.com/saarbotzer/review-flow-landing/pull/1)
**Scenario**: Feature PR - Large Multi-Component Change
**File Count**: 11 files

**Description**: A complete feature implementation showing all extension capabilities in one PR.

**Planned Groups**:
1. **UI Components** - React components for the feature
2. **API Layer** - Backend controllers, services, models
3. **Tests** - Frontend and backend tests
4. **Documentation** - API docs, user guides

**Features to Showcase**:
- Custom groups with names and notes
- Drag-drop file organization
- File count badges
- Main pane sync
- Click-to-scroll navigation
- Copy/paste configuration
- Search functionality
- Dark mode

**Planned Changes**:
- Frontend: New authentication components, login page, auth hooks
- Backend: Auth controller, JWT service, user model updates
- Tests: Component tests, API tests
- Docs: Auth API documentation

**Screenshot Goals**:
- Hero shot of organized PR
- Before/after organization
- Main pane sync view
- Navigation features

---

### 2. Large Refactor - Widespread Changes
**Status**: 🟢 Completed
**Priority**: HIGH
**Branch**: `demo/large-refactor`
**PR**: [#2](https://github.com/saarbotzer/review-flow-landing/pull/2)
**Scenario**: Refactoring PR - Widespread Changes
**File Count**: 18 files (505+ lines changed)

**Description**: Rename a major concept across the entire codebase.

**Planned Changes**: Rename "User" to "Account" throughout codebase
- Update all model references
- Update component names
- Update service methods
- Update API endpoints
- Update documentation
- Update test files

**Features to Showcase**:
- Search functionality for large PRs
- Grouping by concern vs directory
- Value of organization for many files

**Screenshot Goals**:
- Search in action
- Before/after with 25+ files

---

### 3. Team Collaboration - Shared Configuration
**Status**: 🔴 Not Started
**Priority**: HIGH
**Branch**: `demo/team-collab`
**Scenario**: Feature with team collaboration
**File Count Target**: 10-15 files

**Description**: Feature implementation with Review Flow config shared via PR comments.

**Planned Changes**: New notification system
- Frontend notification components
- Backend notification service
- WebSocket integration
- Tests and docs

**Features to Showcase**:
- Copy configuration button
- Config in PR comment (markdown format)
- Auto-load from comments
- Version tracking

**Screenshot Goals**:
- Copy button in action
- Config comment in PR
- Auto-load experience

---

### 4. Simple Bug Fix - Targeted Changes
**Status**: 🔴 Not Started
**Priority**: MEDIUM
**Branch**: `demo/simple-bugfix`
**Scenario**: Bug Fix PR - Targeted Changes
**File Count Target**: 3-7 files

**Description**: Focused bug fix showing the extension works well for small PRs too.

**Planned Bug**: Form validation not working on login page

**Planned Changes**:
- Fix validation logic in LoginPage component
- Add validation tests
- Update documentation about form validation

**Planned Groups**:
1. **The Fix** - Component with the actual fix
2. **Tests** - Test files
3. **Documentation** - Updated docs

**Features to Showcase**:
- Simple grouping for small PRs
- Notes explaining the bug trace
- Lightweight usage

**Screenshot Goals**:
- Small PR organized view
- Group notes with bug explanation

---

### 5. Complex Feature - Multi-Layer Implementation
**Status**: 🔴 Not Started
**Priority**: MEDIUM
**Branch**: `demo/complex-feature`
**Scenario**: Complex feature with deep nesting
**File Count Target**: 20+ files

**Description**: Multi-layer feature requiring careful review order.

**Planned Feature**: Real-time dashboard with charts and data streaming

**Planned Changes**:
- Frontend: Dashboard components, chart components, hooks
- Backend: Analytics service, data aggregation
- Infrastructure: WebSocket setup, caching
- Tests: E2E tests, unit tests
- Documentation: Feature guide

**Planned Groups** (with specific order):
1. **Infrastructure** - WebSocket, caching setup (review first)
2. **Backend Services** - Analytics, aggregation logic
3. **API Layer** - New endpoints
4. **Frontend Hooks** - Data fetching hooks
5. **UI Components** - Chart and dashboard components
6. **Tests** - All test files
7. **Documentation** - User guides

**Features to Showcase**:
- Group reordering to show review path
- Main pane sync with many groups
- Collapsible groups
- Navigation between groups

**Screenshot Goals**:
- Multiple groups with clear ordering
- Collapsible groups in main pane
- Group reordering

---

### 6. Design System Update (Future)
**Status**: 🔴 Not Started
**Priority**: LOW
**Branch**: `demo/design-system`
**Scenario**: Design System Update
**File Count Target**: 10-15 files

**Planned Changes**: Update button variants and styling system

---

### 7. Migration PR (Future)
**Status**: 🔴 Not Started
**Priority**: LOW
**Branch**: `demo/migration`
**Scenario**: Migration PR - Before/After Pattern
**File Count Target**: 15-20 files

**Planned Changes**: Migrate from CSS Modules to styled-components

---

## Screenshot Checklist

### Required Screenshots
- [ ] 1. Hero Shot - Full extension view with organized PR (light mode)
- [ ] 2. Hero Shot - Full extension view with organized PR (dark mode)
- [ ] 3. Before/After - Ungrouped vs organized
- [ ] 4. Drag-and-Drop - Visual drop indicator
- [ ] 5. Main Pane Sync - Groups in main view
- [ ] 6. Search - Filtered results
- [ ] 7. Copy/Share Config - Config in PR comment
- [ ] 8. Dark Mode - Complete showcase
- [ ] 9. File Chip Menu - "+" button and picker
- [ ] 10. Unsynced Indicator - Yellow indicator
- [ ] 11. Navigation - Click-to-scroll feature
- [ ] 12. Edit/Review Toggle - Mode switch

### Optional Screenshots
- [ ] Group notes editing
- [ ] File count badges
- [ ] Viewed file integration
- [ ] Mobile/responsive view (if applicable)

---

## Notes

- Keep PRs open (don't merge) for demo purposes
- Add realistic commit messages and descriptions
- Test all extension features on each PR before marking complete
- Take screenshots at consistent zoom level
- Capture both light and dark mode where relevant
- Add Review Flow configs as PR comments
