# WebDriverIO Test Automation Project

## Task Description

### Launch URL

https://www.saucedemo.com/

### Test Cases

#### UC-1: Test Login form with empty credentials

- Type any credentials into "Username" and "Password" fields
- Clear the inputs
- Hit the "Login" button
- Check the error messages: "Username is required"

#### UC-2: Test Login form with credentials by passing Username

- Type any credentials in username
- Enter password
- Clear the "Password" input
- Hit the "Login" button
- Check the error messages: "Password is required"

#### UC-3: Test Login form with credentials by passing Username & Password

- Type credentials in username which are under Accepted username sections
- Enter password as secret sauce
- Click on Login and validate the title "Swag Labs" in the dashboard

### Additional Requirements

- Provide parallel execution
- Add logging for tests
- Use Data Provider to parametrize tests
- All tasks must be supported by these 3 conditions: UC-1; UC-2; UC-3

## Technical Implementation

### Test Automation Tool

- **WebDriverIO**

### Browsers

1. Chrome
2. Firefox

### Locators

- **CSS** selectors

### Patterns

- **Page Object Model (POM)**

### Assertions

- Built-in WebDriverIO assertions

### Loggers

- WebDriverIO built-in logging

## Project Structure

src/
├── config/
│ └── wdio.conf.js # WebDriverIO configuration
├── POM/
│ └── pages/
│ ├── base.page.js # Base page with common methods
│ ├── login.page.js # Login page actions
│ └── inventory.page.js # Inventory page actions
├── specs/
│ └── login.spec.js # Test specifications
└── test-data/
└── login.data.js # Test data provider

## Key Commands

### Test Execution

```bash
# Run WebDriverIO tests
npm run wdio

# Run tests with code coverage
npm run coverage
```

# Generate Allure report

npm run generate-allure

# Open Allure report in browser

npm run open-allure

# Run tests and open Allure report (all-in-one)

npm run wdio-allure

# Check code style with ESLint

npm run lint

# Automatically fix ESLint issues

npm run lint:fix

# Check code formatting with Prettier

npm run prettier

# Automatically fix formatting issues

npm run prettier:fix

# Fix all code style and formatting issues

npm run format
