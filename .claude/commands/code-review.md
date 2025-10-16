# Code Review Command

Performs comprehensive code review of your project or specific files.

## Usage

```
/code-review [path]
```

## Examples

```bash
/code-review                              # Review all changed files
/code-review src/components/Auth          # Review specific directory
/code-review src/components/Button.tsx    # Review specific file
```

## What it checks

### 1. **MUI sx prop usage** ❌
- **Rule**: Never use `sx` prop, always use styled components or custom classes
- **Bad**: `<Box sx={{ padding: 2 }}>`
- **Good**: `const StyledBox = styled(Box)({ padding: 16 })`

### 2. **Console statements** ❌
- `console.log`, `console.error`, `console.warn`
- Should be removed before commit
- Use proper logging service if needed

### 3. **Linter errors**
- Run ESLint and report all errors
- Check TypeScript errors
- Suggest fixes

### 4. **Code quality**
- Unused imports
- Unused variables
- Dead code
- Duplicate code
- Complex functions (too many lines/parameters)

### 5. **Best practices**
- Proper TypeScript typing (no `any`)
- React hooks dependencies
- Component naming conventions
- File structure
- Proper error handling

### 6. **Performance issues**
- Missing React.memo where needed
- Unnecessary re-renders
- Large bundle imports
- Unoptimized images

### 7. **Security**
- Exposed API keys
- Unsafe HTML rendering
- XSS vulnerabilities

## Step-by-step instructions

When user runs: `/code-review`

1. Run `git status` to get changed files
2. If no changes, ask user which files/directories to review
3. For each file:
   - Read file content
   - Check for `sx=` usage (regex search)
   - Check for `console.log|console.error|console.warn` 
   - Run linter: `npm run lint` or read linter errors
   - Analyze code quality
   - Check TypeScript types
4. Generate report with:
   - **Critical issues** (sx, console.log, linter errors)
   - **Warnings** (code smells, performance)
   - **Suggestions** (improvements, refactoring ideas)
5. For each issue provide:
   - File and line number
   - Description
   - Code snippet
   - Suggested fix

## Advanced Usage

Review with specific focus:

```bash
/code-review --focus=performance     # Only performance issues
/code-review --focus=security        # Only security issues
/code-review --focus=mui             # Only MUI/styling issues
```

## Example Output

```
📋 Code Review Report
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔴 CRITICAL ISSUES (3)

1. MUI sx prop usage
   📁 src/components/Auth/SignInPopup.tsx:45
   ❌ <Box sx={{ padding: 2, margin: 1 }}>
   ✅ Create styled component instead:
      const StyledBox = styled(Box)(({ theme }) => ({
        padding: theme.spacing(2),
        margin: theme.spacing(1)
      }))

2. Console.log found
   📁 src/hooks/use-auth-store.ts:23
   ❌ console.log('User data:', userData)
   ✅ Remove or use proper logging

3. ESLint Error
   📁 src/api/user.ts:67
   ❌ 'response' is assigned but never used
   ✅ Remove unused variable

⚠️  WARNINGS (2)

1. Missing React.memo
   📁 src/components/Common/Button.tsx
   💡 Component re-renders on every parent update
   ✅ Wrap with React.memo if props don't change often

2. Any type usage
   📁 src/types/global.d.ts:12
   ❌ data: any
   ✅ Create proper interface

💡 SUGGESTIONS (1)

1. Extract repeated logic
   📁 src/components/Profile/ProfileSettings.tsx
   💡 Lines 45-67 and 89-111 have similar logic
   ✅ Consider creating a custom hook

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Summary: 3 critical, 2 warnings, 1 suggestion
Files reviewed: 5
```

## Notes

- Focus on changed/staged files by default
- Can review entire codebase if requested
- Provides actionable fixes, not just complaints
- Respects project's coding standards
- Can be run before commit or PR creation

