---
title: "Futsal FC"
summary: "A Flutter-based futsal league application for managing leagues, recording match events in real time, and keeping standings and player stats organized."
details: "Organizers needed one place to run a league instead of scattered match sheets. I built the Flutter app around fast event recording, then tied scores, history, and leaderboards back to the same match data so records stay consistent."
stack: ["Flutter", "Dart", "REST APIs"]
role: "Mobile App Developer"
period: "2026"
order: 1
github: "https://github.com/Aayushrk13"
featured: true
highlights:
  - "Real-time match event recording (goals, actions, scores)"
  - "League, team, player and match management"
  - "Leaderboards and match history backed by REST APIs"
---

## Overview

Futsal FC is a mobile application built to take the mess out of running a futsal league. Instead of juggling paper sheets or scattered spreadsheets, organizers can manage matches, teams, and players from one place and record what happens on the pitch as it happens.

The app focuses on the workflows that actually matter during a league: setting up fixtures, tracking events during a match, and keeping a reliable record that can be referenced later.

## What I did

This is the main work I handled on the project:

- **Built the app in Flutter** as a futsal league recording application to streamline match management, event recording, and league tracking.
- **Implemented real-time match event recording** for goals, player actions, match events, and score tracking, reducing the need for manual record keeping.
- **Designed a structured data flow** for managing matches, players, teams, and league statistics so match data is easier to organize and retrieve.
- **Added league features** including score tracking, player/team management, match history, and leaderboards.
- **Integrated REST APIs and data storage** to support reliable tournament management and keep records consistent.

## Key features

- **Match event recording** — log goals, player actions, match events, and score changes during a game.
- **League management** — organize matches, teams, and players in a structured system.
- **Score tracking** — live score updates tied to recorded events.
- **Match history** — a clear record of past matches and outcomes.
- **Leaderboards** — standings and stats for teams and players across the league.

## Architecture & how it works

The app is built with **Flutter** for a single codebase targeting Android and iOS.

- **UI layer:** Flutter screens and widgets for league, match, team, and player flows, with forms/views designed for quick in-match recording.
- **Data layer:** REST API integration for tournament data storage and retrieval.
- **Domain model:** structured entities for leagues, matches, teams, players, and events so statistics can be derived from recorded match data.

The core design decision was to treat match events as the source of truth, so scores and stats follow from recorded events.

## Challenges & learnings

- **Designing for speed during live matches.** Recording an event has to be quick and clear, so the UI needed simple, obvious actions.
- **Modeling match data cleanly.** Separating matches, events, players, and teams made it easier to build leaderboards and history without duplicating state.
- **Working with APIs on mobile.** Integrating REST endpoints reinforced the importance of clear data contracts and handling loading/error states gracefully.

## Links

- Profile: [github.com/Aayushrk13](https://github.com/Aayushrk13)
