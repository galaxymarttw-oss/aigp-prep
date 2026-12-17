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
- Each question shows the stem, the options, and the answering state; the correct answer and explanation appear only after the answer is submitted.
- The explanation must include the correct concept, why the wrong options are wrong, and the corresponding rhyme or character prompt, if any.
- When a question is attempted again, only the most recent attempt counts toward the score, to prevent score farming.
- If practice is interrupted and re-entered, the system shall return to the unfinished progress or clearly prompt the user to restart; answered records must not be lost.

### 3.2 Flashcards

- There are 73 flashcards. The front shows a term or question; the back shows the definition, an example, and a rhyme.
- Users tap or press the space bar to flip a card, and may mark it “Got it” or “Not yet familiar.”
- Cards marked “Not yet familiar” appear first in later review.
- The flashcard completion rate feeds the “Memory Consolidation” indicator on the ability report card.

### 3.3 Wrong-answer notebook

- Incorrectly answered questions are added to the notebook automatically. Once reworked correctly they are marked as overcome, while the historical count is retained.
- The notebook can be filtered by topic and ability indicator, and rework can begin with one tap.
- The pass rate on reworked wrong answers feeds the “Memory Consolidation” indicator.
- If the user has never answered incorrectly, the notebook shows an empty-state explanation and no points are deducted for it.

### 3.4 Case questions

- Case questions are presented as scenarios and require the user to judge risk, stakeholders, applicable regulations, or a governance decision.
- Each case question must be tagged with its primary ability indicator (Risk Identification, Regulatory Application, or Practical Decision-Making).
- The explanation must point out the key clues in the scenario and set out the reasoning steps, not merely give the answer.

### 3.5 Mock examination

- The mock examination contains 100 questions and is available only in the WorkBuddy full edition; it is not enabled in the public or free edition.
- The mock examination is timed. Answers are not shown during the sitting; after submission, the score, question-by-question explanations, and ability analysis are shown.
- The mock-examination result feeds the “Practical Decision-Making” indicator, weighted as in 3.7.
- If the user leaves an unfinished mock examination midway, the system shall ask whether to keep the progress; the attempt must not be counted directly toward the score.

### 3.6 Study plan

- Based on the weakest area on the ability report card, the system suggests the day's practice topic and number of questions.
- The plan shows today's tasks, completed progress, and the flashcards and wrong answers recommended for review.
- When the user completes a task, the plan updates immediately; incomplete tasks carry no penalty and no deduction.
- The study plan is a suggestion, not a lock; users remain free to choose any practice.

### 3.7 Ability report card

The ability report card presents the candidate's state through five indicators, each weighted at 20%, for a maximum of 100 points.

| Indicator | Weight | Source of calculation | Unlock threshold |
|---|---:|---|---:|
| Governance Foundations | 20% | Correct rate on governance-principle and framework-concept questions | 20 questions practiced |
| Risk Identification | 20% | Correct rate on scenario questions identifying risks and stakeholders | 10 questions practiced |
| Regulatory Application | 20% | Correct rate on cases applying regulations such as the GDPR and the EU AI Act | 10 questions practiced |
| Practical Decision-Making | 20% | Case questions 60% + mock examination 40% | 10 case questions practiced |
| Memory Consolidation | 20% | Flashcard review 50% + wrong-answer rework 50% | 15 cards flipped |

Calculation rules:

1. An individual score = correct answers in that area ÷ questions answered in that area × 100, rounded to the nearest integer.
2. Only the most recent attempt at each question counts.
3. Below the unlock threshold, the area shows “Not enough practice yet (n practiced / threshold)” and shows no score; no fabricated score is given.
4. When there is no mock-examination result yet, “Practical Decision-Making” is calculated from case questions alone and annotated “Mock examination not yet included.”
5. When there are no wrong answers yet, “Memory Consolidation” is calculated from flashcard review alone, with no deduction.
6. The overall assessment is shown only after all five areas are unlocked. Overall assessment = the average of the five scores, rounded to the nearest integer, and must be verifiable by the user by hand.
7. The weakest area is marked “← Practice this first” and links to the corresponding practice entry point.

Level correspondence:

| Overall assessment | Level |
|---:|---|
| 90 and above | Governor |
| 80–89 | Gatekeeper |
| 70–79 | In Training |
| Below 70 | Come Back for Tea and Practice |

Example: the five areas are 92, 84, 78, 88, and 73 in order. Overall assessment = (92 + 84 + 78 + 88 + 73) ÷ 5 = 83, the level is “Gatekeeper,” and the weakest area is “Memory Consolidation” at 73.

### 3.8 Roles of Guo Jing and Xiaolongnü

| Character | Indicators covered | Role |
|---|---|---|
| Guo Jing | Governance Foundations, Practical Decision-Making | Foundations and execution; solid practice |
| Xiaolongnü | Memory Consolidation, Regulatory Application | Memory and the text of the rules; cool precision |

- The report card shows one line of commentary from each character, selected by the average score band of the indicators that character covers.
- Example commentary: at 90 and above, Guo Jing says “Solid foundations, a steady hand”; below 70, Guo Jing says “No hurry — come back for tea first.”
- Commentary must exist in Chinese and English. When the language is switched, scores do not change and the commentary switches with it.
- Character animation and rhymes serve memory; they must not obscure questions or answers.

### 3.9 Share image

- Users may save the report card as a share image, 1080 × 1350 pixels.
- The share image includes the system name, the five scores (or the range visible in the free edition), the overall assessment, the level, and one line of commentary.
- The share image must not include a name, account, email address, or any other personal data.
- The share image is generated locally and is not uploaded to a server.
