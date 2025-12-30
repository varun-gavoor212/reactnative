# ESLint Rules Guide

## What are ESLint Rules?

ESLint rules are predefined guidelines that help maintain code quality and consistency. They:
- **Catch errors** before they become bugs
- **Enforce best practices** for better code quality
- **Maintain consistent code style** across your project
- **Prevent common mistakes** in JavaScript/TypeScript/React

## Rule Severity Levels

Each rule can be set to one of three severity levels:

- `"off"` or `0` - Rule is disabled
- `"warn"` or `1` - Rule shows a warning (yellow) but doesn't fail the build
- `"error"` or `2` - Rule shows an error (red) and fails the build

## Your Current Configuration

Your project uses **`eslint-config-expo`** which includes rules from:

### 1. **Base ESLint Rules**
- JavaScript/TypeScript best practices
- Code quality checks
- Common error detection

### 2. **TypeScript Rules** (`@typescript-eslint`)
- Type safety checks
- TypeScript-specific best practices
- Prevents common TypeScript mistakes

### 3. **React Rules** (`eslint-plugin-react`)
- React component best practices
- Hooks rules (ensures hooks are used correctly)
- JSX-specific rules

### 4. **React Native Rules**
- React Native-specific patterns
- Platform-specific considerations

### 5. **Expo-Specific Rules**
- Expo best practices
- Expo Router rules

## Common Rules You'll Encounter

### TypeScript Rules
- `@typescript-eslint/no-unused-vars` - Warns about unused variables
- `@typescript-eslint/explicit-function-return-type` - Requires return types
- `@typescript-eslint/no-explicit-any` - Prevents use of `any` type

### React Rules
- `react-hooks/rules-of-hooks` - Enforces React Hooks rules
- `react-hooks/exhaustive-deps` - Checks useEffect dependencies
- `react/jsx-uses-react` - Prevents unused React imports
- `react/jsx-uses-vars` - Prevents unused JSX variables

### Code Quality Rules
- `no-console` - Warns about console.log (usually disabled in dev)
- `no-unused-vars` - Prevents unused variables
- `prefer-const` - Prefers `const` over `let` when possible
- `no-var` - Prevents use of `var` (use `let` or `const`)

## How to Customize Rules

You can add custom rules to your `eslint.config.js`:

```javascript
// eslint.config.js
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  ...expoConfig,
  {
    rules: {
      // Turn off console warnings in development
      'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
      
      // Allow unused vars that start with underscore
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_' }
      ],
      
      // Customize React rules
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
  {
    ignores: ['dist/*', 'node_modules/*', '.expo/*', 'android/*', 'ios/*'],
  },
]);
```

## Running ESLint

```bash
# Check all files
npm run lint

# Check specific file
npx eslint path/to/file.tsx

# Auto-fix issues (where possible)
npx eslint --fix path/to/file.tsx

# Show all rules for a file
npx eslint --print-config path/to/file.tsx
```

## Example Rule Violations

### ❌ Bad Code (will trigger errors)
```typescript
// Unused variable
const unusedVar = 5;

// Using 'any' type
function processData(data: any) {
  return data;
}

// Missing dependency in useEffect
useEffect(() => {
  fetchData(userId);
}, []); // Missing userId dependency
```

### ✅ Good Code (passes ESLint)
```typescript
// No unused variables
const usedVar = 5;
console.log(usedVar);

// Proper typing
function processData(data: string) {
  return data;
}

// Correct dependencies
useEffect(() => {
  fetchData(userId);
}, [userId]); // Includes all dependencies
```

## Viewing Active Rules

To see what rules are currently active, you can:

1. **Check your config**: Look at `eslint.config.js`
2. **Run ESLint with debug**: `npx eslint --debug path/to/file.tsx`
3. **Check Expo docs**: https://docs.expo.dev/guides/using-eslint/

## Quick Reference

- **Fix auto-fixable issues**: `npm run lint -- --fix`
- **Check specific file**: `npx eslint app/(tabs)/index.tsx`
- **See rule details**: Check [ESLint Rules Reference](https://eslint.org/docs/latest/rules/)





