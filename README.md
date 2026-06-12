# 🎭 Playwright Automation Portfolio — SauceDemo

> End-to-End Automation Testing using **Playwright** + **TypeScript**  
> Target App: [SauceDemo](https://www.saucedemo.com)

---

## 📋 Tech Stack

| Tool | Version |
|------|---------|
| Playwright | ^1.44.0 |
| TypeScript | ^5.0.0 |
| Node.js | ≥18.x |
| CI/CD | GitHub Actions |

---

## 🗂️ Project Structure

```
playwright-saucedemo/
├── tests/
│   ├── auth/           # Login & logout scenarios
│   ├── products/       # Inventory & sorting
│   ├── cart/           # Add/remove cart items
│   └── checkout/       # Full E2E checkout flow
├── pages/              # Page Object Model (POM)
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/           # Shared test fixtures
│   └── base-fixtures.ts
├── utils/              # Test data & helpers
│   ├── test-data.ts
│   └── helpers.ts
├── .github/workflows/  # GitHub Actions CI/CD
├── playwright.config.ts
└── package.json
```

---

## ✅ Test Coverage

| Module | Scenarios |
|--------|-----------|
| Auth | Login success, locked user, invalid credentials, empty fields, logout |
| Products | List display, count, prices, sorting (4 options), product detail |
| Cart | Add single/multiple items, remove from inventory & cart, navigation |
| Checkout | Full E2E flow, validation (3 fields), cancel, back to products |

**Total: ~20 test cases across 4 modules**

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/playwright-saucedemo.git
cd playwright-saucedemo

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Running Tests

```bash
# Run all tests (headless)
npm test

# Run with browser visible
npm run test:headed

# Run with Playwright UI mode (recommended for debugging)
npm run test:ui

# Run specific module
npm run test:auth
npm run test:products
npm run test:cart
npm run test:checkout

# View HTML report
npm run report
```

### Cross-Browser Testing

```bash
# Run on all browsers (Chromium, Firefox, WebKit)
npx playwright test

# Run on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run on mobile viewport
npx playwright test --project="Mobile Chrome"
```

---

## 📊 Reports

After running tests, HTML report is generated at `playwright-report/index.html`.

```bash
npm run report
```

Features:
- Test pass/fail status
- Screenshots on failure
- Video recording on retry
- Trace viewer for debugging

---

## 🔄 CI/CD

Tests run automatically via **GitHub Actions** on:
- Every push to `main` or `develop`
- Every pull request to `main`

Reports are uploaded as artifacts and retained for **14 days**.

---

## 🧩 Design Patterns

- **Page Object Model (POM)** — all selectors & actions encapsulated in page classes
- **Custom Fixtures** — pre-authenticated state reused across tests via Playwright fixtures
- **Data-driven testing** — test data centralized in `utils/test-data.ts`
- **Helper utilities** — reusable functions for sorting validation, price parsing, etc.
