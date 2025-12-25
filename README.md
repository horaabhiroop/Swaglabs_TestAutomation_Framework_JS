# SwagLabs — Test Automation Framework (JavaScript)

This repository contains an automated test suite for the SwagLabs demo web application built with JavaScript, Playwright, and Node.js. The project follows a Page Object pattern and includes test data, report generation, and utilities to simplify running tests locally or on CI.

---

## Table of Contents

- [Overview](#overview)
- [Quick Prerequisites](#quick-prerequisites)
- [Project Layout](#project-layout)
- [Setup](#setup)
- [How to Run Tests](#how-to-run-tests)
- [Configuration and Test Data](#configuration-and-test-data)
- [Reports](#reports)
- [Framework Architecture](#framework-architecture)
- [Design Patterns](#design-patterns)
- [Troubleshooting](#troubleshooting)

---

## Overview

- **Language:** JavaScript (Node.js)
- **Build Tool:** npm
- **Test Framework:** Playwright
- **Browser Automation:** Playwright (Chromium, Firefox, WebKit)
- **Reporting:** Allure Reports / Playwright HTML Reports
- **Test Data:** YAML-based (js-yaml)

This suite implements a Page Object Model (POM) with factory patterns to create browser instances and `PageObjectManager` to manage page object lifecycle. Tests and data live under `tests/` and `testdata/` respectively.

## Quick Prerequisites

- **Node.js** 16 or later installed
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

## Project Layout

```
Swaglabs_TestAutomation_Framework_JS/
├── package.json              # npm dependencies and scripts
├── playwright.config.js       # Playwright configuration
├── .env                       # Environment variables (config)
├── .gitignore
├── src/
│   ├── basepage/             # AbstractBasePage (base class)
│   ├── factories/            # BrowserFactory, DriverFactory
│   ├── managers/             # PageObjectManager
│   ├── pageobjects/          # Page Object classes
│   └── utils/                # Utility classes
├── testdata/
│   └── testdata.yml          # Test data in YAML format
└── tests/
    └── swaglab-checkout.spec.js  # Test files
```

## Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Swaglabs_TestAutomation_Framework_JS
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install browsers:**
   ```bash
   npm run install:browsers
   ```

4. **Configure environment variables:**
   - Copy `.env` file and update values if needed:
     ```env
     BROWSER=chrome
     HEADLESS=false
     APP_URL=https://www.saucedemo.com/
     TIMEOUT=20000
     ```

## How to Run Tests

**Run all tests:**
```bash
npm test
```

**Run tests in headed mode (see browser):**
```bash
npm run test:headed
```

**Run tests with UI mode:**
```bash
npm run test:ui
```

**Run tests in debug mode:**
```bash
npm run test:debug
```

**View test report:**
```bash
npm run test:report
```

## Configuration and Test Data

### Configuration (`.env`)

- `BROWSER` — Browser type: `chrome`, `firefox`, or `webkit`
- `HEADLESS` — Run browser in headless mode: `true` or `false`
- `APP_URL` — Application URL to test
- `TIMEOUT` — Timeout in milliseconds for waits (default: 20000)

### Test Data

- `testdata/testdata.yml` — YAML-based test data file
- Contains credentials and user details for testing

## Reports

- **Playwright HTML Reports:** Generated in `playwright-report/` folder
- **Allure Reports:** Generated in `allure-results/` folder (if Allure is configured)
- Reports are automatically generated after test execution

## Framework Architecture

### Key Components

1. **Page Objects:** Located in `src/pageobjects/`, all extend `AbstractBasePage`
2. **Factories:** `BrowserFactory` creates browser instances, `DriverFactory` manages page context
3. **Utilities:** `WaitUtil`, `ConfigLoader`, `Constants` for common operations
4. **Managers:** `PageObjectManager` manages page object lifecycle with lazy initialization
5. **Test Data:** YAML-based test data loaded via `ConfigLoader`

### Design Patterns

1. **Page Object Model (POM)** — Separates page logic from test logic
2. **Factory Pattern** — BrowserFactory, DriverFactory
3. **Singleton Pattern** — (Can be implemented for shared resources)
4. **Lazy Initialization** — PageObjectManager creates objects on demand
5. **Template Method** — AbstractBasePage provides common functionality

## Troubleshooting

- **Tests fail with browser not found:** Run `npm run install:browsers`
- **Dependencies not installing:** Ensure Node.js 16+ is installed
- **Environment variables not loading:** Check `.env` file exists and is in root directory
- **Tests timing out:** Increase `TIMEOUT` value in `.env` file

---

## Contributing

- Create a feature branch
- Run `npm test` and ensure tests pass
- Submit a pull request

---

**Built with ❤️ using Playwright and JavaScript**

