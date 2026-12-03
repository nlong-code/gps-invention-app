# The Global Positioning System (GPS) — React & TypeScript Navigation App

**Author:** Norma Long  
**Date:** December 1, 2026  
**Course:** Innovative Web Development — Week 6 Assignment: Navigation  

## Project Overview

This multi-page React and TypeScript web application showcases the invention, history, and technical mechanics of the **Global Positioning System (GPS)**. Built with Vite, React Router, TypeScript, and Bootstrap 5, the application demonstrates client-side routing across three interactive views and modular component design.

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