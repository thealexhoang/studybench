# StudyBench
An unofficial, open-source study site for AP and CLEP multiple-choice practice in math, physics and biology.

- 15 exam guides link to official formats, pacing, topic ranges and calculator rules. AP figures describe the published May 2027 formats and should be rechecked annually.
- Original multiple-choice questions, short topic and mixed drills, timed pacing, instant practice feedback, and a retry-missed mode.
- A starter bank, not full coverage, an official score predictor, or a full simulation. AP free response, official calculator segmentation, and non-MCQ item types are not replicated. CLEP Natural Sciences coverage is partial; there is no standalone CLEP Physics exam.
- The same question may appear under more than one aligned exam. Questions and explanations are not copied from official exams.

## Run and test

Requires Node.js 20+ for tests. No runtime or development package installation is needed.

```sh
npm test
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. Serve the contents of dist/ from any static host; keep JS modules paired with index.html. For a portable copy, do not include a hosting account's private identity, local settings or Git metadata.

## Math notation

Write inline LaTeX between `\( ... \)` or a standalone equation between `\[ ... \]`. Double the backslashes in JavaScript strings and JSON, e.g. `"\\(\\frac{1}{2}\\)"`. The vendored MIT-licensed KaTeX 0.19.1 renders native MathML with trust disabled. No CDN, font download, or dependency installation is needed.

## Contribute
Add material in dist/bank.js and keep notes and official references in dist/catalog.js. An item is `[topic, prompt, fourChoices, zeroBasedAnswer, explanation, optionalExamIdAllowlist]`. Keep questions original; solve each question separately from its answer key and use plausible distractors. Do not include student data, official test content, or private source links. Run the tests before making a contribution.

## Security and privacy
This app has no logins, API keys, analytics, backend, or network APIs. A last score per exam is stored in localStorage; users can clear it. Storage is not an exam transcript or authoritative score record. These practice answer keys are intentionally public. HTML content is rendered via text nodes, not user-controlled markup. A restrictive meta CSP is included, and dist/_headers requests stronger headers on compatible hosts. Verify deployed response headers rather than assuming every host supports that file. Use HTTPS in production. Never put personal data or secrets in the source.

AP and CLEP are College Board programs. This independent project is not affiliated with or endorsed by College Board. Official links are for reference only. MIT license covers this project's original code and content, not linked resources or third-party marks.
