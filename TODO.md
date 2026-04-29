# TODO

## Core Setup
- [x] Create index.html with canvas and UI containers
- [x] Add base styles for layout, HUD, menus
- [x] Wire up script loading order

## Game Loop
- [x] Implement main loop (update/draw)
- [x] Add game state machine (menu, level, shop, select, gameover)
- [x] Add fixed timestep / frame timing guard

## Player and Combat
- [x] Player movement and bounds
- [x] Bullet spawning and firing rate
- [x] Multi-gun support (2nd, 3rd, 4th gun)
- [x] Damage and health system

## Enemies
- [x] Define light/fast and slow/tanky types
- [x] Movement patterns and spawn logic
- [x] Enemy health bars (thin)
- [x] Collision and damage rules

## Levels
- Level data with themes and difficulty scaling
- 5 levels with 30s timers
- [x] Boss level logic and boss behavior
- Enemy spawn waves per level

## Economy and Upgrades
- [x] Money earned from kills
- [x] Upgrade shop UI
- [x] Upgrade rules: rate of fire, damage, health, extra guns

## Menus and Flow
- [x] Level select with locked/unlocked states
- [x] Between-level flow (select -> shop -> level)
- [x] Game over and retry options

## Unsplash Backgrounds
- [x] Unsplash API fetch by theme
- [x] Background image caching
- [x] Apply background at level start

## Persistence
- Save money, unlocked levels, upgrades to localStorage
- Load and validate save data on boot

## Polish
- Basic hit effects and feedback
- Balance pass for enemy health and damage
- Verify difficulty curve across levels
