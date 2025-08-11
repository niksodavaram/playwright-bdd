Feature: Login functionality

  Scenario: Successful login with valid credentials
    Given the user navigates to the login page
    When the user logs in with username "testuser" and password "password123"
    Then the user should see a welcome message "Welcome testuser"