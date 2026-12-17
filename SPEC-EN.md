# AIGP System Specification

*English version of `SPEC.md`.*

## Document Information

| Item | Detail |
|---|---|
| System name | AIGP Exam Preparation System |
| Document version | v1.0 |
| Document status | Development specification, ready to hand to a developer for implementation |
| Editions covered | Free edition, Advanced edition, WorkBuddy full edition |
| Intended location | `SPEC.md` in the GitHub `aigp-prep` repository |

This document defines the product, functional, interface, data, and acceptance specifications for the AIGP Exam Preparation System. Developers shall implement against this document. Any price, payment method, or Advanced-edition activation link not defined here shall be marked “to be confirmed by the product owner” and must not be filled in by the developer.

## 1. Product Overview and Target Users

### 1.1 Product positioning

The AIGP Exam Preparation System helps candidates prepare for the AI Governance Professional certification examination of the IAPP (International Association of Privacy Professionals). Its core is question-bank practice, flashcards, case questions, a wrong-answer notebook, and a mock examination. Animation and memory rhymes featuring Guo Jing and Xiaolongnü, characters from Jin Yong's martial-arts novels, help candidates retain abstract governance principles and regulatory concepts.

The system's distinction is not that it lists knowledge, but that it turns hard-to-remember concepts into stories, rhymes, and repeated practice, so that candidates can recall the corresponding situation when they answer.

### 1.2 Current content baseline

| Content | Baseline |
|---|---|
| Practice question bank | 250 questions |
| Flashcards | 73 cards |
| Case questions | Included, classified by question tags |
| Wrong-answer notebook | Automatically collects incorrectly answered questions |
| Mock examination | 100 questions, available only in the WorkBuddy full edition |
| Languages | Chinese and English editions |
| Advanced edition | Paid; price to be confirmed by the product owner |

The public edition exists so that search engines can index the content and new users can try the system; the mock examination is deliberately disabled in the public edition and enabled only in the WorkBuddy full edition. This distinction must not be changed without the product owner's consent.

### 1.3 Target users

- Candidates preparing for the AIGP examination who need structured practice.
- People with a background in privacy, law, information security, or AI products who need to complete their AI governance framework.
- Candidates who read English more slowly and need Chinese explanations alongside English terminology.
- Candidates who have completed one round of questions and need to find their weak areas and focus their review.

### 1.4 Product goals

1. After a practice session, candidates know which concept they got wrong, not merely their score.
2. Candidates can see the strength of all five abilities at any time and know what to practice next.
3. The free edition is enough to experience the core value; the Advanced edition provides the full breakdown and the mock examination.
4. Learning records are stored locally on the user's device; no personal data is uploaded.

## 2. Requirements Analysis

### 2.1 User pain points

| Pain point | Concrete situation | System response |
|---|---|---|
| Regulations are abstract and hard to retain | GDPR and EU AI Act provisions are forgotten after reading | Case questions, rhymes, and flashcards for repeated review |
| Chinese and English terminology do not line up | Understood in Chinese, unrecognisable in an English question | Chinese and English editions with terminology correspondence |
| Weak areas are unknown | Many questions done, scores swing up and down | The ability report card identifies the weakest area |
| Wrong answers are scattered | A missed question is missed again next time | The wrong-answer notebook collects them automatically for rework |
| Examination pacing is unfamiliar | No sense of how long 100 questions take | Timed mock examination in the full edition |
| Practice is easily interrupted | No idea where to begin each day | The study plan sets the day's tasks |

### 2.2 User stories

- As a candidate, I want to practice by topic, so that I can strengthen governance principles I am unsure of.
- As a candidate, I want to see the explanation and rhyme immediately after answering incorrectly, so that I retain the correct concept on the spot.
- As a candidate, I want wrong answers to enter the wrong-answer notebook automatically, so that I can rework them intensively before the examination.
- As a candidate, I want to review terminology quickly with flashcards, so that I can practice while commuting.
- As a candidate, I want to see my ability report card, so that I know which area to shore up first.
- As a candidate, I want my progress to survive switching between Chinese and English, so that I can study terminology by comparison.
- As a free-edition user, I want to see the overall assessment and my weakest area first, so that I can judge whether I need the Advanced-edition breakdown.
- As an Advanced-edition user, I want the five-area breakdown and improvement suggestions, so that I can order my review.

### 2.3 Requirement priorities

| Priority | Requirements |
|---|---|
| Must | Question-bank practice, explanations, wrong-answer notebook, flashcards, ability report card, local storage, Chinese–English switching |
| Should | Case-question classification, study plan, share image, Advanced-edition masking |
| Could | Expanded animated rhymes, more case scenarios |
| Will not | See Chapter 10, “Out of Scope” |

## 3. Functional Specification

### 3.1 Question-bank practice

- The bank contains 250 questions. Users may begin practice by topic, by ability indicator, or in random mode.
