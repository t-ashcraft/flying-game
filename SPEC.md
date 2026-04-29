# Project Specification (Living Document)

## Overview
We are building a top-down shooter game where the player controls an upgradable rocket ship. The game runs locally from a file using JavaScript, HTML, and CSS.

## Core Gameplay
- Perspective: top-down shooter.
- Player movement: left/right and up/down.
- Enemies spawn from the top and move in patterns.
- Enemies travel toward the bottom of the screen.
- Collision rules:
  - If an enemy hits the ship, the player loses health based on enemy type.
  - If an enemy reaches the bottom, the player loses health based on enemy type.
- Enemies have health and display very thin health bars.
- Enemies are not one-shot kills unless the player has many upgrades.
- Enemy types:
  - Light and fast.
  - Slow and tanky.

## Levels and Progression
- 5 total levels.
- Levels are locked in sequence; only level 1 is unlocked at the start.
- Each level lasts about 30 seconds.
- Difficulty increases each level.
- Level 5 is a boss battle.
- The boss spawns enemies and the battle continues until the boss is defeated.

## Economy and Replayability
- Players can replay any unlocked level as many times as they want.
- Players earn money based on the number of enemies killed in a level.

## Menus and Flow
- Between levels, there is:
  - Level select.
  - Shop for upgrades.

## Upgrades
- Buy additional guns: 2nd, 3rd, and 4th gun.
- Movement speed increase.
- Increased rate of fire.
- Increased damage.
- More health.

## Weapon Firing Rules
- Gun 1 shoots straight up.
- Gun 2 shoots straight up, side by side with gun 1.
- Gun 3 shoots at a 30 degree angle.
- Gun 4 shoots at a 30 degree angle (opposite side of gun 3).

## Visuals and Backgrounds (Unsplash API)
- Use the Unsplash API for level backgrounds.
- Each level has a theme; the background is the image returned by the API for the theme search.
- Level themes (in order):
  1. Jungle
  2. City
  3. Desert
  4. Icy
  5. Castle

## Technical Constraints
- Built with JavaScript, HTML, and CSS.
- Must run locally from a file (no server required).

## Open Questions (to fill in later)
- Control scheme details (keyboard layout, optional mouse support).
- Exact enemy movement patterns per level.
- Upgrade costs and balance values.
- Health and damage scaling per level.
- Boss behavior and attack patterns.
- Audio and visual effects direction.
