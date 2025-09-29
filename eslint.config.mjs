import pkg from 'eslint'; // Import ESLint as a CommonJS module
const { ESLint } = pkg; // Extract ESLint from the default export
import eslintPluginPrettier from 'eslint-plugin-prettier'; // Import the Prettier plugin
import eslintConfigPrettier from 'eslint-config-prettier'; // Import Prettier's ESLint config

export default [
  {
    files: ['**/*.js'], // This applies the config to all JavaScript files
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest', // Use the latest ECMAScript version
        sourceType: 'module', // Support for ES modules
      },
    },
    plugins: {
      prettier: eslintPluginPrettier, // Include Prettier plugin
    },
    rules: {
      'prettier/prettier': 'error', // Make Prettier formatting an error
      'no-console': 'error', // Example additional ESLint rule (from eslint:recommended)
      'no-unused-vars': 'warn', // Example additional ESLint rule (from eslint:recommended)
      ...eslintConfigPrettier.rules, // Include Prettier's recommended rules
    },
  },
  {
    files: ['**/*.js'],
    rules: {
      // Example of specific overrides or additional rules
      'no-debugger': 'warn', // Example additional ESLint rule
    },
  },
];
