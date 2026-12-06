# Global Positioning System (GPS) Application – Client-Side Navigation App

**Author:** Norma Long  
**Date:** Dec. 01, 2026  
**Class:** Innovative Web Development - Week 6 Task: Navigation

## Overview of the Project

This is a multi-page Web application made with react and typescript. The system will provide users with information about the GPS system which includes historical background of GPS; individuals who have contributed to the system; and the mechanics of how GPS functions.

This application has been created utilizing Vite, react, typescript, React Router and Bootstrap 5. This application will show client-side routing on three pages. It will allow the user to interact with it as well as utilize reusable components as a result of the modular layout of the application.

## Characteristics & Design

### Client-side Routing (React Router)

The application utilizes react-router-dom for navigating from one page to another without having the whole webpage reload.

There are three main routes included within the application.

- `/` - overview: introduce GPS, discuss key milestones and present them via reusable card elements.
- `/history` - history & pioneers: explore significant events in the evolution of GPS. Include discussion of dr. Gladys west’s geoid modeling work; dr. Bradford parkinson’s contributions; and the removal of Selective Availability in the year 2000.
- `/how-it-works` - how GPS works: explain 3d satellite trilateration. Provide an interactive tool to allow users to input their location coordinates and display time signals take to reach those satellites.

### Reusable Modular Components (src/components/)

The application utilizes reusable components to improve organization and maintenance of the code.

- **Navbar.tsx:** a responsive Bootstrap 5 top-level menu for linking pages together and indicating what current route you are on.
- **Footer.tsx:** display information regarding project authorship and bottom footer information.
- **Triviacard.tsx:** an easily usable reusable ui card element with typescript properties for presenting data that is structured factually/informationally.
- **Homepage.tsx:** show GPS overview and important milestones.
- **HistoryPage.tsx:** show GPS history and most influential contributors.
- **Howitworkspage.tsx:** explain GPS technology. Provide an interactive signal travel-time calculator.

### Integration with TypeScript (src/types/GPS.ts)

Typescript is utilized to ensure type safety throughout all of the application.

Custom interfaces include:

- Milestone
- Triviacardprops
- Signalcalculationresult

Also included is a typed version of the calculatesignaltraveltime() function that performs the calculation of signal travel-time.

## Project Layout

- Index.html
- README.md
- Package.json
- Vite.config.ts
- Src/
  - Main.tsx
  - App.tsx
  - Types/
    - GPS.ts
  - Components/
    - Navbar.tsx
    - Footer.tsx
    - Triviacard.tsx
    - Homepage.tsx
    - HistoryPage.tsx
    - Howitworkspage.tsx