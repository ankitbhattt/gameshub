# GamesHub

A modern, responsive game portal built with React and TypeScript.

## Features

- 🎮 Browse games by categories (New Releases, Arcade Games, Action Games)
- ❤️ Add games to favorites
- 📱 Fully responsive design for mobile and desktop
- 🎨 Modern UI with smooth animations
- 🚀 Fast and optimized performance

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
gameshub/
├── public/
│   └── index.html
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── types/          # TypeScript type definitions
│   ├── data/           # Game data and mock data
│   ├── App.tsx         # Main app component
│   └── index.tsx       # Entry point
└── package.json
```

## Adding Game URLs

To add game URLs, update the `games` array in `src/data/games.ts` and add the `gameUrl` property to each game object.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

