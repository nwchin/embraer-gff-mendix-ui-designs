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

## Persona use-case map (key reference)

- `reference/persona-use-cases.md` (read this, ~5 KB) summarizes Thais' persona HTML, which maps each persona's use cases to the RFP CDU codes and has simple UI views per case. The full file is `reference/personas-use-cases/GFF_Personas_CASES_DE_USO.html` (3.7 MB with embedded images: **never read or grep it**; ask Nick to point at a case, or open it in a browser/Playwright for one case's "Protótipo da tela" view).
- Use it as the starting point for each persona's navigation and to fill gaps in understanding. The RFP stays the source of truth for functional and business rules; where the HTML and RFP differ, flag it.
- **Not everything is in scope for the 6-week prototype phase.** Build only what Nick asks for; list the rest as future scope in the README.
- **Persona permission rule (Nick, 9 Dec 2026):** P1, P2 and P3 overlap. P1 can act as P2 and P3, but permissions flow **downward only and never back up**: P2 and P3 never get P1-only functions (e.g. user management, tent assignment). Don't assume P2 includes P3 (not confirmed).
- Environments: FOE and Usinagem. "Delta Usinagem" cases only exist in Usinagem.
- Don't redesign another persona's navigation unless Nick asks.

## Workflow (Nick, 9 Dec 2026)

- No screenshots to send: push the branch and give Nick the exact `git fetch origin <branch>` / `git checkout <branch>` commands so he can validate locally. Ask before merging into main.
- How users get registered/approved (IGA/AD integration) is still under discussion with Embraer and earlier assumptions were inaccurate: **don't mention IGA or AD in prototype UI text**; treat users as accounts that exist in GFF with a level.
