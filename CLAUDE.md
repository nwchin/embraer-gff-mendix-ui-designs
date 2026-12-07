Claude will work to implement changes, corrections and fixes to my existing UI design prototype as feedback is shared back to me. 

Claude should always design with Mendix UI widgets in mind considering HTML structure and SCSS refernce

Always utilize SCSS variables and tokens for ease of Frontend development handoff

For functional and business requirements, the RFP document shared by Embraer is the source of truth

## Keeping context small

- Design tokens: look them up in `reference/tokens.md` (generated). Don't open `variables.scss` or `_air-tokens.scss` just to find a token; open them only to add or change a token value, then run `npm run tokens`.
- Styling: edit only the SCSS partial for the component you're changing (usually `themesource/embraer_ui/web/widgets/_gff-*.scss`), then run `npm run build:css`. Never read or hand-edit `theme/dist/`, which is compiled output.
- Never read, cat, grep, or diff these (huge generated or vendor files): `vendor/`, `theme/dist/`, `node_modules/`, `.claude/worktrees/`, `themesource/embraer_ui/web/design-properties.json`, `themesource/embraer_ui/web/atlas-dependencies/`. When searching, exclude them (e.g. `grep -r --exclude-dir={vendor,dist,node_modules,.claude}`).
- Use `git diff -- . ':!theme/dist'` to review changes.
- RFP: read one use case at a time from `reference/rfp-use-cases/CDU-XXX.md`. Skip `img/`. The browsable HTML versions live in `../Resources Provided by Embraer/RFP use cases (HTML)/`; don't read them. Check `README.md` and `shared/data/personas.js` to find which CDUs belong to a persona.
- Persona work: stay inside `personas/pN/` plus the `shared/` files it actually needs.
- Only P6 uses the kiosk layout. `personas/p6/kiosk*.js`, `strings-kiosk.js` and `widgets/_gff-kiosk.scss` are P6-only; don't open them when working on P1–P5, which use the standard Atlas layouts (sidebar or topbar) from `shared/js/gff-shell.js`.
