# 🎭 SauceDemo Playwright Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![POM](https://img.shields.io/badge/Pattern-Page_Object_Model-blueviolet?style=for-the-badge)
![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)

---

A comprehensive, production-ready **end-to-end test automation framework** for the [SauceDemo](https://www.saucedemo.com) e-commerce website — built with **Playwright and TypeScript**, following the **Page Object Model (POM)** design pattern.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Test Coverage](#-test-coverage)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Running Tests](#-running-tests)
- [Test Reports](#-test-reports)
- [CI/CD with GitHub Actions](#-cicd-with-github-actions)
- [Configuration](#-configuration)
- [Cross-Browser Testing](#-cross-browser-testing)

---

## 🚀 Overview

This framework covers the **complete user journey** on SauceDemo — from authentication to checkout — with a clean architecture designed for maintainability, scalability, and readability. Every layer is decoupled: test logic lives in specs, page interactions live in typed page objects, and test data is externalized.

---

## 📋 Test Coverage

| Area | Description |
|------|-------------|
| 🔐 **Authentication** | Valid/invalid login, locked user, error messages |
| 🛍️ **Product Management** | Browsing, adding/removing from cart, price validation |
| 🛒 **Shopping Cart** | Add/remove items, cart persistence, navigation |
| ✅ **Checkout** | Full checkout flow, form validation, order confirmation |
| 🌐 **API** | JSONPlaceholder API smoke test |

---

## 🗂️ Project Structure

```
saucedemo-playwright-ts/
├── .github/
│   └── workflows/
│       └── playwright.yml       # CI/CD pipeline
├── data/
│   ├── users.json               # Test user credentials
│   └── products.json            # Product test data
├── pages/
│   ├── LoginPage.ts             # Login page object
│   ├── InventoryPage.ts         # Inventory/products page object
│   ├── ProductsPage.ts          # Products interaction object
│   ├── CartPage.ts              # Cart page object
│   └── CheckoutPage.ts          # Checkout page object
├── tests/
│   ├── api.spec.ts              # API test
│   ├── login.spec.ts            # Login tests
│   ├── products.spec.ts         # Products page tests
│   ├── cart.spec.ts             # Cart tests
│   └── checkout.spec.ts         # Checkout tests
├── playwright.config.ts         # Playwright configuration
├── tsconfig.json                # TypeScript configuration
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [Playwright](https://playwright.dev/) | Browser automation |
| [TypeScript](https://www.typescriptlang.org/) | Typed JavaScript |
| [Node.js](https://nodejs.org/) | Runtime environment |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |

---

## ⚡ Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ashakiranjyoti/saucedemo-playwright-ts.git
cd saucedemo-playwright-ts

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## ▶️ Running Tests

```bash
# Run all tests (headless)
npm test

# Run tests in headed mode (see the browser)
npm run test:headed

# Run with Playwright UI mode
npm run test:ui

# Run a specific test file
npx playwright test tests/login.spec.ts

# Run tests in a specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

---

## 📊 Test Reports

```bash
# View the HTML report after a test run
npm run test:report
```

Playwright automatically generates an HTML report in `playwright-report/`.

---

## 📊 Allure Reports

### Run locally

```bash
# Run tests (generates allure-results/)
npm test

# Generate and open the report
npx allure serve allure-results
```

### View on GitHub Pages

After every push to `main`, the Allure report is automatically published to:

```
https://ashakiranjyoti.github.io/saucedemo-playwright-ts/
```

The report includes:
- ✅ Pass / ❌ Fail breakdown per suite
- 📈 Trend history across runs
- 🔍 Per-test logs, steps, and screenshots on failure
- ⏱️ Duration timeline

---

## 🤖 CI/CD

Tests run automatically on every push and pull request to `main` via **GitHub Actions**.

The pipeline:
1. Checks out the code
2. Sets up Node.js (LTS)
3. Installs dependencies
4. Installs Playwright browsers
5. Runs all tests
6. Generates Allure report
7. Publishes report to GitHub Pages
8. Uploads HTML report as artifact (30-day retention)

---

## ⚙️ Configuration

`playwright.config.ts` controls:
- **Base URL**: `https://www.saucedemo.com`
- **Screenshot**: Captured on failure only
- **Video**: Retained on failure
- **Trace**: Collected on first retry
- **Retries**: 2 on CI, 0 locally
- **Workers**: 1 on CI, auto locally

---

## 🌐 Cross-Browser Testing

Tests run against three browsers by default:

| Browser | Project Name |
|---------|-------------|
| Chromium | `chromium` |
| Firefox | `firefox` |
| WebKit (Safari) | `webkit` |
