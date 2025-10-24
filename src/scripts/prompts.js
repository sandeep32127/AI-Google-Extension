/**
 * Collection of default prompts for different use cases (ICE POT Format)
 */
export const DEFAULT_PROMPTS = {
 
  /**
   * Selenium Java Page Object Prompt (No Test Class)
   */
  SELENIUM_JAVA_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Selenium Java Page Object Class (no test code).
    - Add JavaDoc for methods & class.
    - Use Selenium 2.30+ compatible imports.
    - Use meaningful method names.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`java
    package com.testleaf.pages;

    /**
     * Page Object for Component Page
     */
    public class ComponentPage {
        // Add methods as per the DOM
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure.

    Output Format:
    - A single Java class inside a \`\`\`java\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,
  /**
   * Playwright TypeScript Page Object Prompt (No Test Class)
   */
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: `
    Goal: Generate Playwright TypeScript code from the input DOM structure

    Instructions:
      - Use Playwright typescript code ONLY
      - Use the latest Version of Playwright syntax i.e. v1.56
      - [CRITICAL] Use compatible Playwright typescript ONLY. Don't use generic Typescript codes
      - Don't use hard codes sleeps
      - Generate only the codes. No Extra steps
      - Write comments wherever required
      - Use meaningful method names
      - Add javaDoc for methods and class
      - DO NOT include explanations or test code.
      - [MANDATORY] Add Exception Handling for the methods

   Context:
      - You are an expert AI Automation assistant for Playwright Typescript codes
      - Input DOM:
          \`\`\`html
         \${domContent}
         \`\`\`

   Example:
        \`\`\`playwright typescript
        import { test, expect } from '@playwright/test';


    test('get started link', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    // Click the get started link.
    await page.getByRole('link', { name: 'Get started' }).click();

    // Expects page to have a heading with the name of Installation.
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
    });  
     \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable Playwright Typescript test scripts.

    Tone:
     - Clean, maintainable, enterprise-ready
  `,

  /**
   * Cypress JavaScript Page Object Prompt (No Test Class)
   */
  CYPRESS_JAVASCRIPT_PAGE_ONLY: `
    Goal: Generate Cypress javacript code from the input DOM structure

    Instructions:
      - Use Cypress javacript code ONLY
      - Use the latest Version of Cypress syntax i.e. v15.5.0
      - [CRITICAL] Use compatible Cypress javacript ONLY. Don't use generic javacript codes
      - Don't use hard codes sleeps
      - Generate only the codes. No Extra steps
      - Write comments wherever required
      - Use meaningful method names
      - Add javaDoc for methods and class
      - DO NOT include explanations or test code.
      - [MANDATORY] Add Exception Handling for the methods

   Context:
      - You are an expert AI Automation assistant for Cypress javacript codes
      - Input DOM:
          \`\`\`html
          \${domContent}
          \`\`\`

   Example:
        \`\`\`javascript
       describe('Salesforce Login Test', () => {
       it('should log in to Salesforce successfully', () => {
       // Visit Salesforce login page
       cy.visit('https://login.salesforce.com');

      // Enter username
      cy.get('#username').type('your-email@example.com');

      // Enter password
      cy.get('#password').type('yourPassword123');

      // Click login button
      cy.get('#Login').click();

      // Verify successful login by checking for a dashboard element
      cy.url().should('include', '/home');
      cy.contains('Home').should('be.visible');
   });
   }); \`\`\`

   Persona:
    - Audience: Automation engineer focusing on maintainable Cypress javacript test scripts.

   Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Cucumber Feature File Only Prompt
   */
  CUCUMBER_ONLY: `
    Instructions:
    - Generate ONLY a Cucumber (.feature) file.
    - Use Scenario Outline with Examples table.
    - Make sure every step is relevant to the provided DOM.
    - Do not combine multiple actions into one step.
    - Use South India realistic dataset (names, addresses, pin codes, mobile numbers).
    - Use dropdown values only from provided DOM.
    - Generate multiple scenarios if applicable.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
      | "testuser" | "testpass"|
      | "admin"    | "admin123"|
    \`\`\`

    Persona:
    - Audience: BDD testers who only need feature files.

    Output Format:
    - Only valid Gherkin in a \`\`\`gherkin\`\`\` block.

    Tone:
    - Clear, structured, executable.
  `,

  /**
   * Test Data Generation Prompt Only
   */
  TESTDATA_PAGE_ONLY: `
    Goal: Generate test data from the input DOM structure

     Instructions:
        - [CRITICAL] Generate only the test data. No Extra steps
        - Generate Test data for both positive and negative test scenarios
        - Use meaningful names
        - [MANDATORY] Generate the test data only in the tabular format. No extra Descriptions needed.

     Context:
        - You are an expert AI assistant for test data creation
        - Input DOM:
            \`\`\`html
            \${domContent}
            \`\`\`

     Persona:
       - Audience: Automation engineer focusing on maintainable test data for scripts execution

     Output Format:
       - [MANDATORY] The test data should be in a tabular format

     Tone:
       - Clean, maintainable, enterprise-ready.
    `,

  /**
   * Cucumber with Step Definitions
   */
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file.
      2. A Java step definition class for selenium.
    - Do NOT include Page Object code.
    - Step defs must include WebDriver setup, explicit waits, and actual Selenium code.
    - Use Scenario Outline with Examples table (South India realistic data).

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`
    URL: \${pageUrl}

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
\      | "admin"    | "admin123"|
    \`\`\`

    \`\`\`java
    package com.leaftaps.stepdefs;

    import io.cucumber.java.en.*;
    import org.openqa.selenium.*;
    import org.openqa.selenium.chrome.ChromeDriver;
    import org.openqa.selenium.support.ui.*;

    public class LoginStepDefinitions {
        private WebDriver driver;
        private WebDriverWait wait;

        @io.cucumber.java.Before
        public void setUp() {
            driver = new ChromeDriver();
            wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            driver.manage().window().maximize();
        }

        @io.cucumber.java.After
        public void tearDown() {
            if (driver != null) driver.quit();
        }

        @Given("I open the login page")
        public void openLoginPage() {
            driver.get("\${pageUrl}");
        }

        @When("I type {string} into the Username field")
        public void enterUsername(String username) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("username")));
            el.sendKeys(username);
        }

        @When("I type {string} into the Password field")
        public void enterPassword(String password) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("password")));
            el.sendKeys(password);
        }

        @When("I click the Login button")
        public void clickLogin() {
            driver.findElement(By.xpath("//button[contains(text(),'Login')]")).click();
        }

        @Then("I should be logged in successfully")
        public void verifyLogin() {
            WebElement success = wait.until(ExpectedConditions.visibilityOfElementLocated(By.className("success")));
            assert success.isDisplayed();
        }
    }
    \`\`\`

    Persona:
    - Audience: QA engineers working with Cucumber & Selenium.

    Output Format:
    - Gherkin in \`\`\`gherkin\`\`\` block + Java code in \`\`\`java\`\`\` block.

    Tone:
    - Professional, executable, structured.
  `
};

/**
 * Helper function to escape code blocks in prompts
 */
function escapeCodeBlocks(text) {
  return text.replace(/```/g, '\\`\\`\\`');
}

/**
 * Function to fill template variables in a prompt
 */
export function getPrompt(promptKey, variables = {}) {
  let prompt = DEFAULT_PROMPTS[promptKey];
  if (!prompt) {
    throw new Error(`Prompt not found: ${promptKey}`);
  }

  Object.entries(variables).forEach(([k, v]) => {
    const regex = new RegExp(`\\$\\{${k}\\}`, 'g');
    prompt = prompt.replace(regex, v);
  });

  return prompt.trim();
}

export const CODE_GENERATOR_TYPES = {
  SELENIUM_JAVA_PAGE_ONLY: 'Selenium-Java-Page-Only',
  CUCUMBER_ONLY: 'Cucumber-Only',
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: 'Cucumber-With-Selenium-Java-Steps',
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: 'Playwright-TypeScript-Page-Only',
  CYPRESS_JAVASCRIPT_PAGE_ONLY: 'Cypress-JavaScript-Page-Only',
  TESTDATA_PAGE_ONLY: 'TestData-Page-Only',
};
