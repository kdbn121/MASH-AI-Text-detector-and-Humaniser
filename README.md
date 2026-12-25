<div align="center">

![A highlighter marks a foggy phrase, strikes it out and a plain fact takes its place](media/hero.webp)

# MASH AI Text detector and Humaniser

**A skill for AI agents that finds the machine habits in your draft, so you can say it in your own words.**

[Watch the film](#watch-it-work) | [Install](#install) | [Quick start](#quick-start) | [Honest limits](#honest-limits)

</div>

<p align="center">
  <a href="https://github.com/kdbn121/MASH-AI-Text-detector-and-Humaniser/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/kdbn121/MASH-AI-Text-detector-and-Humaniser/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT Licence" src="https://img.shields.io/badge/licence-MIT-34d399?style=flat-square"></a>
  <img alt="Node 18 or newer" src="https://img.shields.io/badge/node-18%2B-8b949e?style=flat-square">
  <img alt="Python 3 or newer" src="https://img.shields.io/badge/python-3.9%2B-3776ab?style=flat-square">
  <img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-zero-7ee2b8?style=flat-square">
  <img alt="Licence MIT" src="https://img.shields.io/badge/license-MIT-blue.svg">
  <img alt="Skill for AI agents" src="https://img.shields.io/badge/skill-AI%20agent-6ee7b7?style=flat-square">
</p>

<!-- space:start -->
## Step inside

https://github.com/user-attachments/assets/bf05a3b7-1e17-4100-82e6-c68bccb07a3b

Turn the sound on. 24 seconds. [Download it in full size](https://github.com/kdbn121/MASH-AI-Text-detector-and-Humaniser/raw/main/media/space.mp4).

| | |
|---|---|
| ![The words a vibrant tapestry drift in purple fog](media/space-1.webp) | ![The word vibrant caught inside a target](media/space-2.webp) |
| **1. Words lost in fog**<br>Some phrases sound fine and say nothing. | **2. Target found**<br>The check marks the phrase and names the habit. |
| ![The real writing desk floats in space](media/space-3.webp) | ![The words 6 degrees cooler at 2 pm shine](media/space-4.webp) |
| **3. You write it again**<br>You choose the new words. Then check once more. | **4. Plain facts shine**<br>What is left is what you know. |

The light shapes are drawn. The floating screen is the real one, with real clicks.

<!-- space:end -->

## Watch it work

https://github.com/user-attachments/assets/5cf4592f-7cf8-407f-a062-d6bd1d9d9bb7

Under a minute, no sound. [Download it in full size](https://github.com/kdbn121/MASH-AI-Text-detector-and-Humaniser/raw/main/media/film.mp4).

## 1. Find the habits

![The Check button marks three phrases and names each pattern](media/check.webp)

The words it looks for come from the Wikipedia page [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing),
read fresh when you run it, plus the rule sets in this repository.

## 2. Say it in your own words

![Two foggy paragraphs are typed again as plain sentences and the next check finds nothing](media/rewrite.webp)

## 3. Hear the rhythm

![Bars of the same height become bars of mixed heights](media/rhythm.webp)

It measures how long your sentences run, because a page where every sentence is the same length is dull to read.

## 4. Look up every reference

![Four references turn over and show their verdicts](media/references.webp)

Each DOI is opened at Crossref. An entry without one is searched for at Crossref and Semantic Scholar.

## What it will not tell you

![It finds patterns. That is not a score. It never says who wrote it.](media/limits.webp)

People write "vibrant" too. A finding is a phrase worth a second look, not proof of anything about the writer. If your school, journal or employer has rules about using AI,
those rules still apply to the text after you edit it.

<details>
<summary>What is real in the film, and what is drawn</summary>

The writing desk is a small page in [`demo/`](demo) and its button runs the real [`scripts/pattern_lint.py`](scripts/pattern_lint.py) on the text you see.
The film used the saved copy of the Wikipedia list from 18 November 2026. The tree study is invented, the pointer is drawn on top, and the
bars and the reference cards are drawings of what those checks do.

Try the desk yourself: `node demo/desk.mjs`, then open `http://localhost:8130`.

</details>

## The whole chain

| Stage | Component | What it does |
| --- | --- | --- |
| 1 | `academic-editor` | Argument, structure, figures, references, reviewer response |
| 2 | `live-ai-pattern-check` | Fetches the live Wikipedia pattern list and lints against it |
| 3 | `ai-text-humanizer` | Removes the named AI patterns, the tone and the machine rhythm |
| 4 | `plagiarism-minimiser-kdbn` | Measures matched wording in your own prose and rewrites it |
| 5 | proof run | Runs both measurements again over the same body and reports before and after |

## Why this exists

Three tools in a chain is three chances to forget a step. The order is fixed in the
skill, the body scope is fixed in the code, and the final proof run is part of the
procedure rather than something you have to remember to ask for.

The pattern list is the part that used to rot. The Wikipedia page "Signs of AI
writing" is edited by anyone at any time, so a stored copy of it is wrong within
weeks. This skill fetches the live page on every run and rebuilds the list from the
page itself, then lints the document against what the page says now.

The references get the same treatment. A reference is only as good as the record
behind it, so every DOI is resolved at the live Crossref API and every entry without
a DOI is looked up at Crossref and Semantic Scholar before the document is handed in.

## Install

The skill is a folder with a `SKILL.md` in it. Copy it into the skills folder of the
agent you use.

```bash
git clone https://github.com/kdbn121/MASH-AI-Text-detector-and-Humaniser.git
```

Then place the folder where your agent looks for skills:

| Agent | Location |
| --- | --- |
| Claude Code | `~/.claude/skills/MASH-AI-Text-detector-and-Humaniser` |
| OpenAI Codex | `~/.codex/skills/MASH-AI-Text-detector-and-Humaniser` |
| opencode | `~/.config/opencode/skill/MASH-AI-Text-detector-and-Humaniser` |
| MiniMax Code | `C:\Users\YOU\.minimax\skills\MASH-AI-Text-detector-and-Humaniser` |

Requirements: Node.js 18 or newer for the similarity engine, Python 3.9 or newer for
the live pattern scripts. Neither needs a third party package.

## Quick start

```powershell
# 1. pull the live pattern list and lint the body
python scripts/fetch_patterns.py --force
python scripts/pattern_lint.py "assignment.docx" --no-title-page-no-refs

# 2. measure the similarity against your source
node scripts/audit.mjs "assignment.docx" --source "source.txt"

# 3. rewrite your own prose and apply it to the document
node scripts/transform.mjs "assignment.docx" --out "assignment-rewritten.docx" --source "source.txt" --intensity standard
node scripts/rewrite-docx.mjs "assignment.docx" --out "assignment-rewritten.docx" --plan "assignment.plan.json"

# 4. prove it, over the same body
python scripts/pattern_lint.py "assignment-rewritten.docx" --no-title-page-no-refs
node scripts/audit.mjs "assignment-rewritten.docx" --source "source.txt"
```

## The live citation check

The references are checked against the live scholarly databases, in the same way the AI
patterns are checked against the live Wikipedia page.

```powershell
python scripts/live_citation_check.py "assignment.docx" --out-dir "check"
python scripts/live_citation_check.py "references.txt" --style obu-harvard
```

Every DOI is resolved at the Crossref REST API. An entry without a DOI is looked up by
title at Crossref and at the Semantic Scholar Graph API. The record is then compared
with the entry on the title, the first author, the year, the volume, the issue and the
pages, and the verdict is one of:

| Verdict | What it means |
| --- | --- |
| VERIFIED | the DOI resolves to a real record and the title matches |
| METADATA DIFFERENCE | the DOI resolves to the right work, but a detail differs, and each difference is named |
| DOI MISMATCH | the DOI resolves to a different work, or does not resolve at all |
| MATCH FOUND | a real record matches the title, the author and the year |
| VERIFY MANUALLY | no record was found in the databases that were checked |
| CHECK FAILED | an endpoint did not answer, so no verdict was reached |

The free browser based checker at <https://proofreaderpro.ai/ai-citation-checker> does
the same lookups and is the manual route when the script cannot reach an endpoint. Its
verdicts are in `references/live-checkers.md`.

A VERIFY MANUALLY verdict is not a verdict of guilt. Books, reports, chapters and very
recent work are often absent from citation databases.

## The scope rule that matters

Every measurement is taken over the **body only**. The cover page, also called the
title page, the contents page and the reference list are excluded from the lint, from
the similarity audit and from every rewrite.

That is not a preference. A reference list quoted in full is a perfect match by
definition, and a cover page carries no prose, so counting either one inflates the
figure without telling you anything about your writing.

The flag is named for the page it removes:

```
--exclude-title-page       drop the cover page and the contents page
--exclude-references       drop the reference list
--no-title-page-no-refs    both of the above
```

The older names `--exclude-front` and `--no-front-no-refs` still work as aliases.

## What the live check does

1. **Fetch.** Pulls the raw wikitext of
   `https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing`, parses the pattern
   sections and the watch word lists, and caches them for 24 hours. If the network is
   down it falls back to the cache and says so.
2. **Lint.** Checks the document against the live list, the local rule sets and the
   typography rules, then reports the sentence length variation, the discourse marker
   repetition and the forced lists of three. Exit code 0 means clean, 1 means findings,
   2 means nothing was linted.
3. **Check.** Extracts the body, writes paste ready chunks for the free checkers,
   attempts the endpoints that can be called without an account, and writes a
   `.live-check.json` record.

## Honest limits

- A checker that cannot be reached is reported as a **failure**, with the reason and
  the manual command in `references/live-checkers.md`. No score is ever invented.
- No detector score can be guaranteed. The classifiers are private and their
  thresholds move without notice.
- The similarity figure is an estimate against the source you give it. It is not a
  Turnitin score and it does not predict one.
- A clean lint means the known patterns are absent. It is not a certificate of
  authorship.
- This skill is for your own academic prose. It will not disguise work you did not
  write, and it never rewrites a quotation, because rewriting a quotation turns it
  into an unattributed paraphrase.

## Repository layout

```
MASH-AI-Text-detector-and-Humaniser/
  SKILL.md                     the merged skill, the five stages and the fixed order
  README.md                    this file
  CHANGELOG.md                 what changed in each version
  CONTRIBUTING.md              how to contribute
  SECURITY.md                  how to report a problem
  LICENSE                      MIT
  package.json                 metadata for the skill package
  agents/
    academic-editor.md         stage one of the chain
  scripts/                     the engine, the citation tools, the live pattern scripts
  rules/                       the word banks, the writing rules, the humaniser catalogue
  references/                  the full procedures and the checker routes
  examples/                    a sample source, a plan file and the control sample
  demo/                        the writing desk and the scripts that film it
  media/                       the film and the moving pictures in this file
  docs/images/                 the social preview
  .github/                     CI, issue templates, pull request template, code owners
```

## The scripts

| Script | Runtime | Purpose |
| --- | --- | --- |
| `audit.mjs` | Node | Matched chains against the source, invisible Unicode, rhythm, trigger phrases |
| `transform.mjs` | Node | The sixteen stage rewriting engine over your own prose |
| `rewrite-docx.mjs` | Node | Applies a plan to a Word file and applies the six formatting rules |
| `justify-docx.mjs` | Node | Justifies body paragraphs and reference entries without touching the words |
| `format-docx.mjs` | Node | The six document formatting rules on their own |
| `audit-citations.mjs` | Node | In text citations against the reference list, both ways |
| `format-citations.mjs` | Node | Applies one named citation style |
| `detector-pressure.mjs` | Node | The four signal families the detector vendors publish |
| `purge.mjs` | Node | Strips invisible Unicode and content credential parts |
| `selftest.mjs` | Node | The self test for the whole engine |
| `lint-skill.mjs` | Node | Checks that every script and word bank is present and valid |
| `fetch_patterns.py` | Python | Fetches the live Wikipedia pattern list |
| `pattern_lint.py` | Python | Lints a document against the live list, body only |
| `live_checkers.py` | Python | Prepares the body for the live checkers and attempts the endpoints |
| `live_citation_check.py` | Python | Verifies a reference list against the live Crossref and Semantic Scholar APIs |

## Continuous integration

Every push runs the engine self test, the skill linter and the live pattern lint
against the control sample in `examples/`. The control sample is deliberately
machine flavoured, so the lint has to report findings on it. A lint that returns
nothing on that file is a broken lint, and CI says so.

## Film it again

The film is made from [`demo/record.mjs`](demo/record.mjs), which clicks through the desk, and [`demo/scenes.js`](demo/scenes.js), which draws the
rest. The picture for link previews is `docs/images/social-preview.png`; upload it once under **Settings > General > Social preview**.

## Keywords

AI writing detection, AI detector, humanise text, humanizer, AI pattern checker,
Wikipedia signs of AI writing, academic integrity, plagiarism checker, similarity
check, similarity report, paraphrasing, citation audit, Harvard referencing,
docx, agent skill, Claude Code skill, Codex skill, opencode skill, MIT licence,
offline, zero dependencies, English academic writing, Word document, batch audit.

## Licence

MIT. Copyright (c) 2026 MASH.

## Links

- Live pattern source: <https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing>
- Repository: <https://github.com/kdbn121/MASH-AI-Text-detector-and-Humaniser>
- Owner: <https://github.com/kdbn121>
