# Playlist App - AQA Test Assessment

This project contains automated UI tests for the Playlist App, built using **Playwright** and **TypeScript**. The tests verify core functionalities such as searching for tracks, adding tracks to a playlist, and calculating the total duration.

## Tech Stack

- **Testing Framework:** Playwright
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)
- **Code Quality:** ESLint, Prettier

## Project Structure

```text
playlist-aqa-tests/
├── pages/
│   └── PlaylistPage.ts       # Page Object Model: locators and methods for the app
├── tests/
│   └── playlist.spec.ts      # Main test suite covering all required scenarios
├── utils/
│   └── helper.ts             # Utility functions (e.g., time to seconds conversion)
├── .env                      # Environment variables (Base URL)
├── eslint.config.mjs         # Modern ESLint flat configuration for code quality
├── package.json              # Project dependencies and NPM scripts
├── playwright.config.ts      # Global Playwright configuration
└── README.md                 # Project documentation and setup instructions
```

## Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

## Setup Instructions

1. **Clone the repository and navigate to the project folder:**
   (If you are assessing this locally, just open the project folder in your terminal).

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Install Playwright browsers:**

   ```bash
   npx playwright install
   ```

4. **Environment Setup:**
   The project uses a `.env` file to manage the base URL. Ensure the `.env` file is present in the root directory with the following content:
   ```env
   BASE_URL=https://vite-react-alpha-lemon.vercel.app/
   ```

## Running Tests

To run the tests in headless mode (default), use the single command as required:

```bash
npm run test
```

**Other useful commands:**

- `npm run test:ui` - Opens the Playwright UI mode for visual debugging.
- `npm run format` - Formats the codebase using Prettier.
- `npm run lint` - Runs ESLint to check code quality.
