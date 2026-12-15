---
title: "Bus Ticket Booking"
summary: "A full-stack web app for browsing routes, picking seats from an interactive layout, and paying securely online through Khalti."
details: "Booking needed a clearer flow than manual seat requests. I built an interactive seat map in React, handled trips and bookings in PHP, and connected checkout to Khalti so a seat is confirmed only after payment succeeds."
stack: ["React.js", "PHP", "Khalti Payment Gateway"]
role: "Full-Stack Developer"
period: "2024"
order: 3
github: "https://github.com/Aayushrk13"
featured: true
highlights:
  - "Interactive seat-layout selection"
  - "End-to-end booking flow from search to confirmation"
  - "Secure online payments via Khalti integration"
---

## Overview

Bus Ticket Booking is a full-stack web application that lets users book bus tickets online and choose their seats themselves. It replaces the awkward back-and-forth of manual booking with a clear flow: find a trip, pick a seat, pay, and get confirmed.

## Key features

- **Seat selection** — an interactive seat layout interface so users can see what's available and pick the exact seat they want.
- **Booking flow** — a straightforward end-to-end journey from browsing to a confirmed booking.
- **Online payments** — integrated with the **Khalti** payment gateway for secure checkout.
- **Full-stack implementation** — React front end backed by a PHP backend handling booking logic and payment coordination.

## Architecture & how it works

- **Frontend (React.js):** renders the route/bus views and the interactive seat map. Seat state (available / selected / booked) is reflected in the UI so users get immediate feedback.
- **Backend (PHP):** handles endpoints for trips, seats, and bookings, and coordinates the payment step with Khalti.
- **Payment (Khalti):** the checkout flow hands off to Khalti for secure payment processing, with the booking confirmed on success.

**Booking flow (simplified):** user selects a route and seat → booking is created → payment is initiated via Khalti → on successful verification the seat is confirmed.

## Challenges & learnings

- **Designing an intuitive seat map.** The seat layout had to communicate availability at a glance and make selection feel obvious on both desktop and mobile.
- **Handling payment states safely.** Integrating a real payment gateway meant thinking carefully about success, failure, and verification so a seat is only confirmed when payment is.
- **Connecting front end and back end cleanly.** Building the full flow end-to-end sharpened how I structure APIs around real user actions.

## Links

- Profile: [github.com/Aayushrk13](https://github.com/Aayushrk13)
