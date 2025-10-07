# Playwright Automation Test Suite

A comprehensive Playwright automation test suite built from scratch, demonstrating various testing scenarios using the Page Object Model pattern. This project tests the SauceDemo application with different user types and validation scenarios.

## 🎯 What This Tests

This test suite covers the login functionality of [SauceDemo](https://www.saucedemo.com/v1/) with comprehensive scenarios:

- **Valid login flows** - Standard user authentication
- **Invalid login scenarios** - Error handling and validation
- **Performance testing** - Measuring slow-loading scenarios
- **UI issue detection** - Broken image validation
- **Cross-browser compatibility** - Chromium, Firefox, WebKit support

## 🧪 Test Types

### Valid Login Tests

- **Standard User Login**: Tests successful authentication with `standard_user`
- **Verifies**: Successful navigation to inventory page after login
- **Purpose**: Ensures basic login functionality works correctly

### Invalid Login Tests

- **Locked Out User**: Tests authentication failure with `locked_out_user`
- **Verifies**: Proper error message display for blocked users
- **Purpose**: Validates error handling and security messaging

### Performance Tests

- **Slow Loading User**: Tests login performance with `performance_glitch_user`
- **Measures**: Login completion time (expects 5-6 seconds)
- **Verifies**: Performance within acceptable range
- **Purpose**: Catches performance regressions and validates timeout handling

### UI Issue Tests

- **Broken Images**: Tests UI problems with `problem_user`
- **Verifies**: Images fail to load properly (returns undefined)
- **Purpose**: Detects visual/UI regressions and asset loading issues

## 🏗️ Architecture

### Page Object Model

The test suite uses the Page Object Model (POM) design pattern for maintainable, reusable code:

```typescript
// LoginPage.ts - Centralized login functionality
export class LoginPage {
  async goto() {
    /* navigation */
  }
  async login(username, password) {
    /* generic login */
  }
  async loginAsStandardUser() {
    /* helper method */
  }
  async loginAsLockedOutUser() {
    /* helper method */
  }
  async loginAsPerformanceGlitchUser() {
    /* helper method */
  }
  async loginAsProblemUser() {
    /* helper method */
  }
}
```

**Benefits:**

- **Maintainable**: Selectors and actions centralized in one place
- **Reusable**: Same login logic across all tests
- **Flexible**: Helper methods for different user types
- **Scalable**: Easy to add new pages and functionality

### Test Organization

```
tests/
├── all-login-tests.spec.ts     # Complete test suite
├── standard-login.spec.ts      # Individual valid login test
├── locked-out-user.spec.ts     # Individual invalid login test
├── broken-images.spec.ts       # Individual UI issue test
└── slow-loading-user.spec.ts   # Individual performance test

pages/
└── LoginPage.ts                # Page object for login functionality
```

## 🚀 Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run with browser visible (helpful for debugging)
npx playwright test --headed

# Run specific test suite
npx playwright test tests/all-login-tests.spec.ts

# Run individual test files
npx playwright test tests/standard-login.spec.ts
npx playwright test tests/locked-out-user.spec.ts
npx playwright test tests/broken-images.spec.ts
npx playwright test tests/slow-loading-user.spec.ts
```

### Browser-Specific Testing

```bash
# Run on specific browsers
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run with debug mode
npx playwright test --debug
```

### Performance Testing

```bash
# Run performance tests with timing output
npx playwright test tests/slow-loading-user.spec.ts --headed
# Check console for timing: "Login took X milliseconds"
```

## 📊 Test Results

### Expected Outcomes

- **Standard User**: ✅ Successfully navigates to inventory page
- **Locked Out User**: ✅ Shows "locked out" error message
- **Performance User**: ✅ Login takes 5000-6000ms
- **Problem User**: ✅ Images fail to load (undefined result)

### Performance Benchmarks

- **Normal Login**: < 1000ms (fast)
- **Slow Login**: 5000-6000ms (expected slow performance)
- **Timeout**: Tests will fail if > 30 seconds (Playwright default)

## 🔧 Configuration

### Test Users

The suite tests these SauceDemo users:

- `standard_user` - Normal functioning user
- `locked_out_user` - User that triggers error messages
- `performance_glitch_user` - User with slow loading times
- `problem_user` - User that causes UI issues (broken images)

All users use password: `secret_sauce`

### Assertions & Validations

- **URL validation**: Confirms successful navigation
- **Error message validation**: Checks specific error text content
- **Performance validation**: Measures and validates timing ranges
- **Image validation**: Verifies image loading status using DOM properties

## 🛠️ Development

### Adding New Tests

1. Create new test methods in appropriate files
2. Use existing LoginPage methods or extend them
3. Follow established patterns for assertions
4. Add to `all-login-tests.spec.ts` for comprehensive coverage

### Extending Page Objects

```typescript
// Add new methods to LoginPage.ts
async loginAsNewUser() {
  await this.login('new_user', 'secret_sauce');
}

// Add new page objects for other pages
export class InventoryPage {
  // Methods for inventory page interactions
}
```

### Best Practices

- Use Page Object Model for all page interactions
- Keep tests independent and atomic
- Use descriptive test names that explain the scenario
- Add comments for complex logic (especially timing/performance tests)
- Organize tests logically with `test.describe()` blocks

## 📚 Learning Outcomes

This project demonstrates:

- **Test automation fundamentals** - From basic scripts to organized suites
- **Page Object Model implementation** - Professional code organization
- **Multiple testing scenarios** - Positive, negative, performance, and UI testing
- **Playwright best practices** - Selectors, assertions, and timing
- **Code refactoring** - Evolution from individual tests to organized suites

## 🔍 Troubleshooting

### Common Issues

- **Timeouts**: Increase timeout for slow tests in playwright.config.ts
- **Selector failures**: Use browser dev tools to verify element selectors
- **Performance variations**: Network conditions can affect timing tests

### Debug Commands

```bash
# Run with browser visible for debugging
npx playwright test --headed --debug

# Generate test code interactively
npx playwright codegen https://www.saucedemo.com/v1/

# View test reports
npx playwright show-report
```

---

**Built with hands-on learning** - Every line of code written from scratch to understand core automation concepts and best practices.
