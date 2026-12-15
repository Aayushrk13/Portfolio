---
title: "Talkdemy"
summary: "A real-time chat application with low-latency messaging, built on a React/TypeScript front end and a Node.js + Redis backend."
details: "The goal was messaging that feels immediate without making the backend brittle. I paired a React client with Socket.io, then used Redis pub/sub and caching so concurrent users could communicate smoothly."
stack: ["React.js", "TypeScript", "Express.js", "Redis", "Docker", "Socket.io"]
role: "Full-Stack Developer"
period: "2026"
order: 2
github: "https://github.com/Aayushrk13"
featured: true
highlights:
  - "Low-latency real-time messaging over Socket.io"
  - "Redis pub/sub and caching for scalable concurrent communication"
  - "Containerized with Docker for consistent local setup"
---

## Overview

Talkdemy is a real-time chat application built to explore how messaging systems behave under the hood. The goal was to deliver a responsive chat experience where messages feel instant, while keeping the backend simple and scalable.

## Key features

- **Real-time messaging** — send and receive messages instantly using WebSocket-based communication.
- **Low-latency delivery** — efficient backend event handling so conversations stay responsive.
- **Concurrent users** — Redis pub/sub supports multiple users communicating at the same time.
- **Responsive UI** — a clean interface that works across screen sizes.
- **Stateful chat experience** — client-side state management for a smooth conversation flow.

## Architecture & how it works

Talkdemy is split into a React client and a Node.js server, connected through Socket.io.

- **Frontend (React + TypeScript):** handles the chat UI, message views, and client state. TypeScript keeps message and event shapes explicit.
- **Backend (Node.js + Express):** manages connections and message events, exposing the real-time layer through Socket.io.
- **Redis:** used for caching and as a pub/sub layer so message delivery scales beyond a single process.
- **Docker:** containerizes services for a reproducible local development setup.

**Message flow (simplified):** a client emits a message event → the server processes it → Redis pub/sub distributes it → connected clients receive the update in real time.

## Challenges & learnings

- **Thinking in events, not just requests.** Real-time chat requires modeling interactions as events and handling connection state carefully.
- **Using Redis for the right reasons.** Applying pub/sub and caching where they actually help (fan-out and speed) clarified how Redis fits into a messaging architecture.
- **Keeping the UI in sync.** Managing live-updating state on the client without messy re-renders was a good exercise in React state discipline.

## Links

- Profile: [github.com/Aayushrk13](https://github.com/Aayushrk13)
