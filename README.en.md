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
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twelve topics in three blocks:

**Numbers and algebra**

1. [Numbers](https://computer-science-practice.github.io/matematicas/en/temario/tema-1/)
2. [Equations and inequalities](https://computer-science-practice.github.io/matematicas/en/temario/tema-2/)
3. [Systems of equations](https://computer-science-practice.github.io/matematicas/en/temario/tema-3/)
4. [Polynomials](https://computer-science-practice.github.io/matematicas/en/temario/tema-4/)
5. [Matrices](https://computer-science-practice.github.io/matematicas/en/temario/tema-5/)

**Functions**

6. [Functions](https://computer-science-practice.github.io/matematicas/en/temario/tema-6/)
7. [Polynomial functions](https://computer-science-practice.github.io/matematicas/en/temario/tema-7/)
8. [Trigonometry](https://computer-science-practice.github.io/matematicas/en/temario/tema-8/)
9. [Exponentials and logarithms](https://computer-science-practice.github.io/matematicas/en/temario/tema-9/)

**Calculus**

10. [Limits and continuity](https://computer-science-practice.github.io/matematicas/en/temario/tema-10/)
11. [Derivatives](https://computer-science-practice.github.io/matematicas/en/temario/tema-11/)
12. [Integrals](https://computer-science-practice.github.io/matematicas/en/temario/tema-12/)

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

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
