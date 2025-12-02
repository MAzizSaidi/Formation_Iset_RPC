# Rock Paper Scissors Game Refactoring Project

## 📋 Project Overview
This project involves refactoring an existing Rock Paper Scissors game by removing all custom CSS classes and replacing them with Bootstrap/Tailwind CSS, while adding new game rules and features.

## 🎯 Investigation Objectives

### 1. **Current State Analysis**
- **HTML Structure**: 150+ lines with semantic elements
- **CSS Custom Classes**: 70+ custom CSS classes in `rps-styles.css`
- **JavaScript**: 300+ lines with game logic, state management, and animations
- **Current Features**: Basic RPS gameplay, score tracking, history, auto-play

### 2. **Refactoring Goals**
- ✅ Remove ALL custom CSS classes from HTML
- ✅ Replace with Bootstrap 5 OR Tailwind CSS
- ✅ Maintain all existing functionality
- ✅ Improve responsive design
- ✅ Add new game features and rules

## 🛠️ Implementation Plan

### Phase 1: Clone and Analyze
```bash
# Clone the project
mkdir rps-refactor
cd rps-refactor
# Copy the three original files here
```

### Phase 2: Choose CSS Framework

**Option A: Bootstrap 5**
```html
<!-- Bootstrap CDN -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
```

**Option B: Tailwind CSS**
```html
<!-- Tailwind Play CDN (for development) -->
<script src="https://cdn.tailwindcss.com"></script>
```

**Recommended**: Bootstrap 5 for quicker implementation with pre-built components.

### Phase 3: CSS Class Removal Strategy

#### Current CSS Classes to Remove:
```
.container, header, .subtitle, .game-stats, .stat-card, .stat-icon
.stat-details, .stat-value, .game-area, .player-section, .computer-section
.choice-display, .choice-placeholder, .choice-icon, .choice-buttons
.choice-btn, .rock-btn, .paper-btn, .scissors-btn, .vs-section
.vs-circle, .game-result, .round-counter, .computer-thinking
.thinking-dots, .game-controls, .btn, .play-btn, .reset-btn
.auto-btn, .game-history, .history-list, .history-empty
.history-item, .history-choice, .history-result, .game-rules
.rules-content, .rule, .rule-icon, .rock-rule, .paper-rule
.scissors-rule, footer
```

#### Replacement Approach:
```html
<!-- BEFORE: Custom classes -->
<div class="stat-card">
    <div class="stat-icon">
        <i class="fas fa-trophy"></i>
    </div>
</div>

<!-- AFTER: Bootstrap classes -->
<div class="card bg-dark border-success border-2 p-3">
    <div class="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style="width: 60px; height: 60px;">
        <i class="fas fa-trophy fs-4 text-success"></i>
    </div>
</div>
```

### Phase 4: New Features to Add

#### 1. **Extended Game Rules (Rock Paper Scissors Lizard Spock)**
```javascript
// Add to gameState.choices
choices: ['rock', 'paper', 'scissors', 'lizard', 'spock']

// New winning combinations:
winningRules = {
    rock: ['scissors', 'lizard'],
    paper: ['rock', 'spock'],
    scissors: ['paper', 'lizard'],
    lizard: ['paper', 'spock'],
    spock: ['rock', 'scissors']
}
```

#### 2. **Difficulty Levels**
```javascript
difficultyLevels = {
    easy: 0.3,    // 30% chance computer makes optimal move
    medium: 0.6,  // 60% chance
    hard: 0.9     // 90% chance
}
```

#### 3. **Tournament Mode**
- Best of 3, 5, or 7 games
- Tournament bracket display
- Winner celebration

#### 4. **Power-ups & Special Moves**
- Double points round
- Shield (cancel opponent's win once)
- Reveal opponent's next move

#### 5. **Player Profiles**
- Save player names
- Track win streaks
- Achievement badges

#### 6. **Advanced Statistics**
- Win rate percentage
- Most used move
- Time-based statistics
- Hot streaks tracking

#### 7. **Multiplayer Features**
- Local multiplayer (2 players on same device)
- Player vs Player mode
- Turn timer

#### 8. **Themes & Customization**
- Dark/light mode toggle
- Custom color schemes
- Animated backgrounds

#### 9. **Sound Effects**
- Different sounds for win/lose/draw
- Move selection sounds
- Background music toggle

#### 10. **Advanced Animations**
- 3D card flip animations
- Particle effects for wins
- Victory screens with confetti

### Phase 5: Implementation Steps

#### Step 1: Setup Bootstrap/Tailwind
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RPS Refactored</title>
    
    <!-- Bootstrap 5 -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- OR Tailwind (choose one) -->
    <!-- <script src="https://cdn.tailwindcss.com"></script> -->
    
    <style>
        /* Minimal custom CSS for animations only */
        @keyframes popIn {
            /* Keep animation keyframes */
        }
    </style>
</head>
```

#### Step 2: Refactor HTML Structure
- Replace container divs with Bootstrap container classes
- Use Bootstrap grid system (`row`, `col`)
- Replace buttons with Bootstrap button classes
- Use Bootstrap cards for stat displays
- Implement Bootstrap responsive utilities

#### Step 3: Update JavaScript
- Modify choice buttons to work with new classes
- Update DOM selectors to match new structure
- Add new feature implementations
- Enhance game state management

#### Step 4: Add New Features
1. **Difficulty Selector**:
```html
<select class="form-select" id="difficulty">
    <option value="easy">Easy</option>
    <option value="medium" selected>Medium</option>
    <option value="hard">Hard</option>
</select>
```

2. **Extended Game Mode Toggle**:
```html
<div class="form-check form-switch">
    <input class="form-check-input" type="checkbox" id="extendedMode">
    <label class="form-check-label" for="extendedMode">Rock Paper Scissors Lizard Spock</label>
</div>
```

3. **Tournament Controls**:
```html
<div class="btn-group" role="group">
    <input type="radio" class="btn-check" name="tournament" id="bo3" autocomplete="off">
    <label class="btn btn-outline-primary" for="bo3">Best of 3</label>
    <input type="radio" class="btn-check" name="tournament" id="bo5" autocomplete="off" checked>
    <label class="btn btn-outline-primary" for="bo5">Best of 5</label>
    <input type="radio" class="btn-check" name="tournament" id="bo7" autocomplete="off">
    <label class="btn btn-outline-primary" for="bo7">Best of 7</label>
</div>
```

### Phase 6: Testing Checklist

- [ ] All original functionality works
- [ ] No custom CSS classes in HTML
- [ ] Bootstrap/Tailwind classes properly applied
- [ ] Responsive design on all screen sizes
- [ ] New features integrated
- [ ] Game rules correctly implemented
- [ ] Animations preserved or enhanced
- [ ] No JavaScript errors in console
- [ ] Score tracking works correctly
- [ ] History feature functions properly

## 📁 Project Structure After Refactoring

```
rps-refactored/
├── index.html              # Bootstrap/Tailwind version
├── script.js               # Enhanced JavaScript
├── README.md               # This file
└── assets/
    ├── sounds/             # Sound effects
    └── icons/              # Additional icons if needed
```

## 🎨 Design System with Bootstrap

### Color Scheme (Using Bootstrap Theme Colors)
- Primary: `btn-primary` (Blue)
- Success: `btn-success` (Green) - for wins
- Danger: `btn-danger` (Red) - for losses
- Warning: `btn-warning` (Yellow) - for draws
- Info: `btn-info` (Cyan) - for information
- Dark: `bg-dark` - for background

### Component Mapping
- Stat cards → Bootstrap Cards
- Choice buttons → Bootstrap Button Groups
- Game area → Bootstrap Grid + Cards
- Controls → Bootstrap Button Toolbar
- History → Bootstrap List Group
- Modals → For rules/instructions

## 🎯 Final Deliverables

1. **Fully refactored HTML** with only Bootstrap/Tailwind classes
2. **Enhanced JavaScript** with new features
3. **Zero custom CSS file** (or minimal for animations only)
4. **Working game** with all original + new features
5. **Documentation** of changes and new features

This project will transform a custom-coded game into a modern, maintainable web application using industry-standard frameworks while significantly enhancing gameplay features.
