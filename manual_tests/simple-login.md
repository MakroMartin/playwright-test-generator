# Test Case: User Login

**Test ID:** TC-001
**Priority:** High
**Type:** Functional
**Automated:** Yes
**Automation Reference:** tests/simple-login.spec.ts

---

## Preconditions

- Application is running and accessible
- Valid test user account exists (username: testuser)
- Browser is open and cleared of cache/cookies
- User is not logged in

---

## Test Steps

| Step | Action                                             | Expected Result                                                         |
| ---- | -------------------------------------------------- | ----------------------------------------------------------------------- |
| 1    | Navigate to the login page (`/login`)              | Login page loads successfully with username and password fields visible |
| 2    | Locate the username field (id: `#username`)        | Username input field is present and enabled                             |
| 3    | Enter `testuser` in the username field             | Username "testuser" is displayed in the field                           |
| 4    | Locate the password field (id: `#password`)        | Password input field is present and enabled                             |
| 5    | Enter `password` in the password field             | Password is masked and entered in the field                             |
| 6    | Locate and click the "Login" button (id: `#login`) | Button is clickable, form is submitted                                  |
| 7    | Verify the page URL has changed to `/dashboard`    | User is redirected to the dashboard page                                |

---

## Postconditions

- Log out of the application (if test passes)
- Clear browser session data

---

## Test Data

| Field        | Value      |
| ------------ | ---------- |
| Username     | testuser   |
| Password     | password   |
| Expected URL | /dashboard |

---

## Notes

- This test covers the happy path for user authentication
- Consider additional test cases for:
  - Invalid username
  - Invalid password
  - Empty fields
  - SQL injection attempts
  - XSS attempts
- Verify that session cookie is set after successful login
