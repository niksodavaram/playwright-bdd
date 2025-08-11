module.exports = {
  default: {
    require: [
      './src/step-definitions/*.steps.ts', // Load step definitions
      './src/support/*.ts',               // Load hooks and support files
    ],
    format: ['html:cucumber-report.html'], // Generate HTML report
    publishQuiet: true, // Disable publishing to Cucumber dashboard
    paths: ['./src/features/*.feature'], // Path to feature files
    parallel: 2, // Run scenarios in parallel
    requireModule: ['ts-node/register'], // Enable TypeScript
  },
};