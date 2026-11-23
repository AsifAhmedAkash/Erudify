# How to add a new chapter (give this file to any AI chat)

Paste this file, the book and the past papers into a new chat and say:
"Create `chapters/<chapter-id>/chapter.js` for this chapter, following AUTHORING.md exactly."

## Rules for the AI
1. Output ONLY one new file: `chapters/<chapter-id>/chapter.js`. Never edit `js/core.js`, `assets/style.css`, `index.html`, or another chapter.
2. Copy the structure of `chapters/_template/chapter.js` exactly. Do not invent new fields.
3. `<chapter-id>` is lowercase, no spaces (e.g. `forces`). It is also the papers folder name.
4. Topic `id`: letters, digits and hyphens only, starting with the topic code (e.g. `M2-1-projectiles`). It is also the topic's papers folder name.
5. Prefix every simulation name with the chapter id (e.g. `forces_ramp`) so names never clash.
6. Every topic needs: `id, code, t, s, sim, ex, body, simHint, quiz, past`.
   - `s`: importance 1 to 3 (stars).
   - `quiz`: exactly 5 items `[level, question, options, answerIndex, explanation]` with levels `e, e, m, h, h`.
   - `past`: `[label, question, solution]`, label includes paper and date, e.g. `'June 2026 · M1 · Q4 · 6 marks'`. If a question was rewritten or invented, say so in the label (e.g. `'Practice (written for this site)'`). Never invent exam dates.
   - `ex`: `[question, [step, step, ...]]` (worked example, shown before the quiz).
   - Use `D(title, html)` for definitions, `<mark>` for key facts, `MA([...])` for modelling assumptions.
7. Simulations: `{H?, anim?, c:[[key,label,min,max,step,start],...], draw(ctx,s,w,h,T){...}, out:s=>'html'}`. Canvas is 640 wide; height `H` (default 260). Use `col('--ac')`, `--w2`, `--fg`, `--mu`, `--ln`, `--cv`, `--st` so dark and light themes both work. Never use localStorage, external images or network calls.
8. Check every number in worked examples and mark schemes by calculation. Do not copy answers you did not verify.
9. A topic without a simulation is allowed only as a placeholder (it shows "soon").

## After the AI gives you the file
1. Save it as `chapters/<chapter-id>/chapter.js`.
2. In `index.html` add one line above the boot script: `<script src="chapters/<chapter-id>/chapter.js"></script>`.
3. Create `papers/<chapter-id>/<topic-id>/` folders (empty ones are fine).
4. Run `node tools/check.js`. Fix every ERROR (paste the message to the AI chat).
5. Open the site through a web server (`npx serve`) and click through the new topics.

## Project map
- `index.html` the page shell and the list of scripts. The only file you edit when adding a chapter.
- `assets/style.css` theme (light and dark) and layout.
- `js/core.js` engine: router, topic page, quiz, simulations loader, past papers loader.
- `js/boot.js` starts the app (must stay last).
- `chapters/<id>/chapter.js` all content and simulations of one chapter.
- `papers/<chapter>/<topic>/<paper folder>/qp.png, ms.png` extra past papers, then run `node build-manifest.js`.
- `tools/check.js` structure checker. `tools/bundle.js` makes `dist/single-file.html`.
