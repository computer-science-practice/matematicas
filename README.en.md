# Mathematics for Engineering

The Mathematics for Engineering course of **Computer Science Practice**, a project with study
material for the Computer Engineering degree. It reviews the mathematics that is taken for
granted at the start of the degree. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/matematicas/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with worked examples. |
| Concepts | One card per concept: definitions, properties, methods… |
| Summary | A condensed version of each topic, for review. |
| Exercises | About 140 per topic, at three levels, with hints and instant marking, and an exam per topic. From topic 6 on, also with graphs. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Videos, open books and external tools. |

Twelve topics in three blocks: numbers and algebra (numbers, equations and inequalities, systems
of equations, polynomials and matrices), functions (functions, polynomial functions,
trigonometry, exponentials and logarithms) and calculus (limits and continuity, derivatives and
integrals).

Everything is available in Spanish and English. Spanish is the reference version.

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
astro.config.mjs         ← course configuration
```

Formulas are written in LaTeX between dollar signs (`$x^2$`, or `$$ … $$` as a separate block).
The shared configuration, header, footer, formulas and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Working locally

Requires Node.js 22.23 or later.

```sh
npm install
npm run dev       # local server with live reload
npm run build     # builds the site into dist/
```

## Deployment

Every push to `main` builds and publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
