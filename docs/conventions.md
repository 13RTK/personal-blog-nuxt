# Conventions

> When to read: committing code, cleaning the workspace, or deciding whether a file belongs in the repo.

- Commit messages follow Conventional Commits: `feat(theme): ...`, `fix(navbar): ...`, `docs: ...`, `chore(deps): ...`.
- Never commit `.nuxt/`, `dist/` or `node_modules/`.
- When changing constraints in `AGENTS.md` or `docs/`, update the index entry as well.
- All documentation and code comments are written in English.
- Site copy is available in English and Simplified Chinese. Interface messages and Chinese course translations live in `i18n/locales/`. The course catalog and its original English copy live in `app/data/`.
- Shared values have exactly one source: social URLs, handles and colors in `app/data/social.ts`; the site origin in `shared/data/site.ts`; the theme storage key in `shared/constants/theme.ts`. Never paste the same URL or key into a component.
