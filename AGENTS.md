# Codex instructions for ecommerce_frontend

## Storefront conventions

- This is a Next.js 14 App Router storefront using React and TypeScript. Follow existing route, server/client component, and data-fetching patterns in `app/`, `components/`, `containers/`, and `services/`.
- Prefer existing primitives in `components/ui/`; do not create a parallel component kit. Use the existing typography component `components/ui/typography/UI_Typography` when matching current pages.
- Use shadcn theme tokens and component variants for colors. Do not hardcode palette colors, hex/RGB values, or one-off color utilities. Change the theme only in `app/globals.css` or the Tailwind configuration.
- Keep the Persian, right-to-left experience and existing responsive behavior. Check mobile layouts when changing shopper-facing pages.
- Give interactive controls semantic accessible names. Use stable, flow-scoped `data-testid` values only when role/name or label locators are insufficient. Inputs need associated labels; dialogs need titles; combobox triggers need accessible names. Put test IDs on the actual interactive element, not wrappers.
- Keep API calls in the existing service layer and preserve established authentication, error, and cache behavior. Client-side validation does not replace backend validation.
- Add or update focused Jest tests for changed behavior. For user-visible changes, also update the matching Playwright scenario and README in `../ecommerce_e2e` during the same work session.
- Use the package manager and scripts already defined by `package.json`; avoid unrelated dependency or lockfile changes.

## Workspace review

- When asked to review, inspect only uncommitted changes made in the current session across `ecommerce_admin`, `ecommerce_backend`, and `ecommerce_frontend`.
- Check each project's status and diff. Report bugs before cleanup findings, and apply focused fixes unless the user requested review only.
- Do not expand a review to unrelated pre-existing code.

## Safety and project hygiene

- Never update Git configuration, use destructive Git commands, skip hooks, or force-push. Do not commit secrets or `.env` files.
- Do not edit `.env` or put credentials in source. Update `.env.example` when configuration variables change.
- Keep changes focused and preserve existing project conventions.
