# Release Command

Automates the version bump and changelog update in your current branch.

## Usage

```
/release [patch|minor|major] "commit message" "changelog description"
```

## Examples

```bash
/release patch "fix: login bug and performance" "Fixed login bug and improved performance"
/release minor "feat: add dark mode" "Added dark mode support"
/release major "refactor: complete UI redesign" "Complete UI redesign and new architecture"
```

## What it does

1. **Bumps version** in package.json (patch: 0.1.0 -> 0.1.1, minor: 0.1.0 -> 0.2.0, major: 0.1.0 -> 1.0.0)
2. **Updates CHANGELOG.md** - Adds new version section with your changelog description
3. **Commits changes** - With YOUR custom commit message
4. **Pushes to remote** - Pushes current branch

## Changelog Categories

Organize your changes under these categories:
- **Added** - New features
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security improvements

## Step-by-step instructions

When user runs: `/release patch "fix: authentication timeout" "Fixed authentication timeout issue"`

1. Read current version from package.json
2. Calculate new version (e.g., 0.1.0 -> 0.1.1)
3. Update package.json version field
4. Update CHANGELOG.md:
   - Move [Unreleased] content if any
   - Add new section: `## [0.1.1] - 2025-10-06`
   - Add the user's changelog description under appropriate category (ask if unclear)
5. Run: `git add package.json CHANGELOG.md`
6. Run: `git commit -m "fix: authentication timeout"` (user's commit message)
7. Run: `git push`
8. Inform user: "Version 0.1.1 committed and pushed."

## Advanced Usage

For more complex releases with multiple changes:

```
/release minor "
Added:
- Dark mode support
- User preferences panel

Fixed:
- Authentication timeout
- Memory leak in offers page
"
```

## Notes

- Works in current branch (no branch switching)
- Commits only package.json and CHANGELOG.md
- You control the commit message completely
- After PR merge to main, tag the release: `git tag v{version} && git push --tags`

