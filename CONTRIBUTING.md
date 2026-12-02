# CONTRIBUTING

## Contributing Guidelines

This project uses contributions from both human developers and AI agents (e.g., Codex, Copilot). To maintain consistency and quality, please follow these guidelines.

### Code Quality

- Follow established style conventions (ESLint/Prettier for TypeScript).
- Include clear, concise comments and JSDoc annotations for TypeScript.
- Keep functions and modules small and focused.

### Testing Requirements

- All changes **must** include tests:
  - TypeScript: `vitest` or `jest`.
- Tests should cover:
  - Expected behavior.
  - Edge cases.
  - Failure modes.

### Documentation

- Update `README.md` and relevant `.md` files for significant changes.
- Keep code-level documentation up to date.
- For public APIs or interfaces, ensure clear examples are provided.

### Commit and PR Standards

- Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
- PRs must:
  - Include a brief summary of changes.
  - Reference related tests and documentation updates.
  - Pass all CI checks.

### Automation

The following are automated to support project maintenance:

- Linting and formatting run automatically via pre-commit hooks.
- Tests run via CI on all pull requests.
- Documentation linting checks for `.md` and code docstrings.
- Dependency vulnerability checks with `dependabot`.

## Issue-to-deploy workflow

Everything is managed through GitHub:

1. **Capture** - anyone files an issue using a form (bug, request, content). It gets `needs-triage` and lands in the project board's Backlog.
2. **Prioritize** - the repository owner reviews the backlog and moves approved issues to **To do** and makes sure they carry the `ready` label. The `ready` label (not the column move itself) is what starts the agent; a project workflow can apply it automatically, otherwise add it by hand.
3. **Implement** - the `Claude agent` workflow (`.github/workflows/claude.yml`) picks up `ready` issues, writes the change with tests and docs, and opens a PR that closes the issue. Comment `@claude ...` on an issue or PR to request follow-up work.
4. **Review** - CI runs typecheck, tests, and a build. The owner reviews and merges the PR.
5. **Deploy** - merging to `main` triggers `deploy.yml`, which publishes to GitHub Pages.

One-time setup: install the [Claude GitHub App](https://github.com/apps/claude) on this repository (the agent action needs it to obtain a GitHub token), add the `ANTHROPIC_API_KEY` repository secret, require the CI check on `main` via branch protection, and enable the project's built-in "Auto-add to project" and "Item moved to To do" workflows (the latter should add the `ready` label). Labels are defined in `.github/labels.yml` and synced by the `Sync labels` workflow.
