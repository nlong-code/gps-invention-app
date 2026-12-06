# The Global Positioning System (GPS) — React & TypeScript Navigation App

**Author:** Norma Long  
**Date:** December 1, 2026  
**Course:** Innovative Web Development — Week 6 Assignment: Navigation

## Project Overview

This application is a multi-page web application built using React and TypeScript. It demonstrates the Global Positioning System (GPS), including its historical development, important contributors, and the technology behind how GPS works.

The application was developed using Vite, React, TypeScript, React Router, and Bootstrap 5. It demonstrates client-side routing across three different pages, user interaction, and reusable components through a modular project structure.

## Features & Architecture

### Client-Side Routing (React Router)

The application uses `react-router-dom` to navigate between pages without reloading the entire website.

The application includes three main routes:

- **`/` — Overview:** Introduces GPS and presents important milestones using reusable card components.
- **`/history` — History & Pioneers:** Explores major GPS developments, including Dr. Gladys West's geoid modeling, Dr. Bradford Parkinson's contributions, and the removal of Selective Availability in 2000.
- **`/how-it-works` — How GPS Works:** Explains 3D satellite trilateration and includes an interactive signal travel-time calculator.

### Modular Components (`src/components/`)

The application uses reusable components to keep the code organized and easier to maintain.

- **Navbar.tsx:** Responsive Bootstrap 5 navigation bar that provides links between pages and indicates the active route.
- **Footer.tsx:** Displays the project attribution and footer information.
- **TriviaCard.tsx:** Reusable UI card component with TypeScript props for displaying structured facts and information.
- **HomePage.tsx:** Displays the GPS overview and important milestones.
- **HistoryPage.tsx:** Presents the history of GPS and its major contributors.
- **HowItWorksPage.tsx:** Explains GPS technology and provides an interactive signal travel-time calculator.

### TypeScript Integration (`src/types/gps.ts`)

TypeScript provides type safety throughout the application.

Custom interfaces include:

- `Milestone`
- `TriviaCardProps`
- `SignalCalculationResult`

The project also includes a typed `calculateSignalTravelTime()` function to perform the signal travel-time calculation.

## Project Structure

```text
├── index.html
├── README.md
├── package.json
├── vite.config.ts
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
```

## Technologies Used

- React
- TypeScript
- Vite
- React Router
- Bootstrap 5
- HTML5
- CSS3

## How to Run the Project

1. Clone or download the project repository.
2. Open the project folder in Visual Studio Code.
3. Open the terminal.
4. Install the project dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL provided by Vite in your browser.

## Project Purpose

The purpose of this project is to demonstrate how React, TypeScript, reusable components, and client-side routing can be used to create an interactive multi-page web application. The GPS topic also provides an opportunity to explore an important invention that continues to influence navigation, transportation, communication, and everyday life.
