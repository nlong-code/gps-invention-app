# The Global Positioning System (GPS) — React & TypeScript Navigation App

**Author:** Norma Long  
**Date:** December 1, 2026  
**Course:** Innovative Web Development — Week 6 Assignment: Navigation  

## Project Overview

The web application is multi page, it utilizes **React** and **TypeScript** at the front end to show users how GPS works and has worked historically, from a technological standpoint. It was created with Vite, React Router, TypeScript and Bootstrap 5. Additionally, this project will provide examples of how to implement client-side routing among multiple pages to represent user interaction on three different views, and examples of writing reusable code by utilizing modular components.

## Features & Architecture

- **Client-Side Routing (`react-router-dom`): ** Navigation from one route to another in the application without reloading the full page, three routes:
  - `/` (**Overview**): introduce gps , show all key milestones on this site by creating reusable card component.
  - `/history` (**History & Pioneers**): timeline of all the major breakthroughs that were made on gps. Dr. Gladys West's geoid modeling , dr. Bradford Parkinson , the removal of Selective Availability in 2000.
  - `/how-it-works` (**How GPS Works**): explain 3d satellite trilateration , create interactive signal travel time calculator.
- **Modular Components (`src/components/`):**
  - `Navbar.tsx`:  A responsive bootstrap 5 navigation bar that provides active routes to show which one you are on.
  - `Footer.tsx`: Present footer showing project attribution.
  - `TriviaCard.tsx`: a reusable UI card component typed for the presentation of structured data/facts
  - `HomePage.tsx`, `HistoryPage.tsx`, and `HowItWorksPage.tsx`: Dedicated page components.
- **TypeScript Integration (`src/types/gps.ts`):** Enforces strict type safety using custom interfaces (`Milestone`, `TriviaCardProps`, and `SignalCalculationResult`) with typed `calculateSignalTravelTime()` function.

## Project Structure

```text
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


