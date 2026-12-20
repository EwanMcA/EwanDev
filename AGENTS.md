# AGENTS.md

## Branches

- Name branches to reflect their contents (e.g. `fix-login-redirect`, `add-dark-mode-toggle`), not generic or auto-generated names.

## Pull requests and issues

- For visual changes, include a before / after screenshot in the PR description.
- When a PR or issue description needs images, use `gh` v2.99.0 or later with `--attach` (e.g. `gh pr edit 10 --attach ./before.png`). If the installed `gh` is older, upgrade it or ask.

## Dependencies

- Never install external packages without explicit permission.

## Testing

- Never add redundant unit tests or assertions - always ensure they aren't already covered elsewhere.
- Ensure tests sit at the appropriate layer - ie do not test the behaviour of a deeply nested component from its ancestor.
