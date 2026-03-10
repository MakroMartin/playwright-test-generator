# User Story: User Login

## Story

**As a** registered user  
**I want to** log into my account  
**So that** I can access my personalized dashboard

## Acceptance Criteria

### Scenario 1: Successful Login

- **Given** I am on the login page
- **When** I enter valid email "user@example.com"
- **And** I enter valid password "Password123!"
- **And** I click the "Login" button
- **Then** I should be redirected to the dashboard
- **And** I should see a welcome message with my name

### Scenario 2: Invalid Credentials

- **Given** I am on the login page
- **When** I enter invalid credentials
- **And** I click the "Login" button
- **Then** I should see an error message "Invalid email or password"
- **And** I should remain on the login page

### Scenario 3: Empty Fields

- **Given** I am on the login page
- **When** I click the "Login" button without entering credentials
- **Then** I should see validation errors for required fields

### Scenario 4: Remember Me

- **Given** I am on the login page
- **When** I check the "Remember me" checkbox
- **And** I login successfully
- **And** I close the browser
- **When** I reopen the application
- **Then** I should still be logged in

## UI Elements

- Email input field (data-testid="email-input")
- Password input field (data-testid="password-input")
- Login button (data-testid="login-button")
- Remember me checkbox (data-testid="remember-me")
- Error message container (data-testid="error-message")
- Forgot password link

## Test Data

- Valid user: user@example.com / Password123!
- Invalid user: wrong@example.com / wrongpass
