# The Global Positioning System (GPS) — React & TypeScript Navigation App

**Author:** Norma Long  
**Date:** December 1, 2026  
**Course:** Innovative Web Development — Week 6 Assignment: Navigation  

## Project Overview

The application is a multi-page web application built using both React and TypeScript for the front-end to demonstrate the **Global Positioning System (GPS)** as an invention, in its historical development and its technology. The application was developed using Vite, React Router, TypeScript and Bootstrap 5. It also shows how you can use client-side routing on multiple pages to show user interaction across three different views, and how to write reusable code using modular components.

## Features & Architecture

- **Client-Side Routing (`react-router-dom`):** Seamless navigation without full page reloads across three routes:
  - `/` (**Overview**): Introduces GPS and highlights key milestones using reusable card components.
  - `/history` (**History & Pioneers**): Presents a chronological timeline of major breakthroughs, including Dr. Gladys West's geoid modeling, Dr. Bradford Parkinson, and the 2000 removal of Selective Availability.
  - `/how-it-works` (**How GPS Works**): Explains 3D satellite trilateration and features an interactive signal travel-time calculator.
- **Modular Components (`src/components/`):**
  - `Navbar.tsx`: Responsive Bootstrap 5 navigation bar with active route highlighting.
  - `Footer.tsx`: Persistent footer displaying project attribution.
  - `TriviaCard.tsx`: Reusable typed UI card component for presenting structured facts.
  - `HomePage.tsx`, `HistoryPage.tsx`, and `HowItWorksPage.tsx`: Dedicated page components.
- **TypeScript Integration (`src/types/gps.ts`):** Enforces strict type safety using custom interfaces (`Milestone`, `TriviaCardProps`, and `SignalCalculationResult`) alongside the typed `calculateSignalTravelTime()` function.

## Project Structure

```text
gps-invention-app/
├── index.html
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── types/
    │   └── gps.ts
    └── components/
        ├── Navbar.tsx
        ├── Footer.tsx
        ├── TriviaCard.tsx
        ├── HomePage.tsx
        ├── HistoryPage.tsx
        └── HowItWorksPage.tsx
