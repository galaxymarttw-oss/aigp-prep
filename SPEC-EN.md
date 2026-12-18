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

This document defines the product, functional, interface, data, and acceptance specifications for the AIGP Exam Preparation System. Developers shall implement against this document. The Advanced-edition price is RMB 1200; payment and activation follow the current flow on the main site, and the public showcase does not show the price or payment flow.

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
| Advanced edition | Paid, RMB 1200, payment and activation on the main site |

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
- Viewing and reworking the wrong-answer notebook is an Advanced-edition feature; the free edition collects incorrectly answered questions automatically, and viewing them requires the Advanced edition.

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

## 4. Interface and Flow

### 4.1 Home page

The home page shall let the user see, on a single screen:

- The system name and a one-line positioning statement.
- The main entry points: question-bank practice, flashcards, wrong-answer notebook, case questions, study plan, and ability report card.
- The mock-examination entry point, shown only in the WorkBuddy full edition; in other editions an explanation is shown or nothing is shown, and there must be no button that does nothing when tapped.
- The Chinese–English switch, in a fixed, easy-to-find position.
- An entry point explaining the difference between the free and Advanced editions.

### 4.2 Practice flow

1. The user selects a practice mode and topic.
2. The system presents questions one at a time; the user answers and submits.
3. The system shows the correct answer, explanation, and rhyme; the user taps “Next question” to continue.
4. At the end of practice, the system shows the correct rate for the session, the number of wrong answers, and a “View report card” entry point.
5. Wrong answers enter the wrong-answer notebook automatically; the user need not save them manually.

### 4.3 Report-card modal

- Tapping “Ability Report Card” opens a modal titled “AIGP | Ability Report Card.”
- The five indicators are shown in order, each with its score or its “Not enough practice yet” state.
- The overall assessment is shown in large red type; if not all areas are unlocked, the modal shows which are still missing.
- Below, the commentary from Guo Jing and Xiaolongnü is shown.
- The buttons are “OK” and “Save image to share.” Tapping outside the modal or pressing Esc closes it.

### 4.4 Free-edition and Advanced-edition masking

- The free-edition report card shows the overall assessment, the level, the weakest area, and one line of commentary.
- In the free edition, the five-area breakdown is masked, with an explanation that the Advanced edition shows the breakdown.
- Masked scores must not be written into the front-end data; the mask is visual only, so that users cannot read the scores from the source code.
- The mask must not cover content the free edition promises to show, and must not use misleading wording to induce payment.

## 5. Data Specification

### 5.1 Question tagging fields

Each question contains at least the following fields:

| Field | Description |
|---|---|
| `id` | Unique question identifier |
| `topic` | Topic classification |
| `ability` | Corresponding ability indicator, one of the five |
| `type` | Concept question, scenario question, case question, or mock-examination question |
| `stem_zh` / `stem_en` | Question stem in Chinese and English |
| `options_zh` / `options_en` | Options in Chinese and English |
| `answer` | Correct answer |
| `explanation_zh` / `explanation_en` | Explanation in Chinese and English |
| `mnemonic` | Memory rhyme; left empty if none, never fabricated |

A flashcard contains at least `id`, front text, back text, rhyme, and corresponding topic, with Chinese and English fields handled as for questions.

### 5.2 Local storage structure

Learning records are stored locally on the user's device. The structure contains at least:

- The most recent result and attempt count for each question.
- The wrong-answer list, with the wrong-answer count for each question and whether it has been overcome.
- Flashcard marking state (“Got it” / “Not yet familiar”) and review count.
- Mock-examination score and completion time (full edition).
- Language preference and study-plan completion state.

When the report card is opened, the system recalculates immediately from the local records and does not use a stale cached score. Users may clear their learning records; a confirmation must appear before clearing, and after clearing the report card returns to its not-yet-unlocked state.

### 5.3 Privacy principles

- Personal data, answering records, and scores are not uploaded to a server.
- Users are not required to provide a name or email address to use the core functions of the free edition.
- The share image contains no personal data; see 3.9.
- If accounts or cloud synchronisation are added in future, a separate specification is required, with the product owner's consent.

## 6. Principles for Chinese and English Text

- The Chinese and English editions are two languages of one system. Switching language leaves learning progress, scores, and wrong-answer records unchanged.
- Names of regulations and frameworks keep their original form with a Chinese explanation; for example, GDPR and the EU AI Act are given in full or in Chinese translation at first mention.
- Terminology is translated consistently; the same term must not appear in two renderings across questions, flashcards, and explanations.
- Rhymes are optimised for memory in Chinese. The English edition keeps a meaning-based rendering of each rhyme and notes the key points of the original; it must not translate word for word at the cost of the memory effect.
- Interface text in Chinese and English is maintained in a single correspondence table. New text is completed in both languages at the same time, never in one alone.
- Level names in Chinese and English: 治理者 / Governor, 守門人 / Gatekeeper, 修行中 / In Training, 回來喝茶再練 / Come Back for Tea and Practice.

## 7. Free Edition and Advanced Edition

| Feature | Free edition | Advanced / full edition |
|---|---|---|
| Question-bank practice (250 questions) | Available | Available |
| Flashcards (73 cards) | Available | Available |
| Wrong-answer notebook | Collected automatically; viewing requires the Advanced edition | Available |
| Case questions | Available | Available |
| Study plan | Basic suggestions | Review order arranged from the breakdown |
| Ability report card: overall assessment and level | Visible | Visible |
| Five-area breakdown scores | Masked | Visible |
| Commentary from Guo Jing and Xiaolongnü | One line | Both lines in full |
| Improvement suggestions and links to practice | Weakest area only | All five areas |
| Mock examination (100 questions) | Not provided | Provided in the WorkBuddy full edition |
| Share image | Can be saved, with the visible range | Can be saved, with the full breakdown |

The Advanced-edition price is RMB 1200; the payment method and activation flow follow the main site, and the public showcase does not show the price, payment, or activation link.

## 8. Non-Functional Requirements

### 8.1 Speed

- The home page and practice pages shall open quickly on an ordinary connection, with no noticeable wait when moving between questions.
- When the report card opens, it recalculates and displays immediately; it must not show an old score first and then jump to a new one.

### 8.2 Mobile layout

- The mobile layout must not overflow horizontally; stems, options, and buttons are fully visible.
- Tap targets for buttons and options are large enough for one-handed use.
- The report-card modal scrolls on mobile, and the “OK” and “Save image to share” buttons are not obscured.

### 8.3 Accessibility

- Text and background contrast is sufficient. Beyond the red overall assessment, the level is also labelled in text; information is not conveyed by colour alone.
- The modal is keyboard-operable: Esc closes it and Tab moves focus.
- Images and animation have alternative text; turning animation off does not affect core functions.

### 8.4 Compatibility and stability

- The system works in mainstream mobile and desktop browsers.
- If locally stored data is corrupted or the version is upgraded, the system shall reset to its initial state and prompt the user; the page must not fail to open altogether.

## 9. Acceptance Checklist

After development, each item is checked off; delivery requires all items to pass.

### 9.1 Functional acceptance

- [ ] The question bank can be practiced by topic, by ability indicator, and in random mode; answers and explanations appear only after submission
- [ ] All 73 flashcards flip and can be marked “Got it / Not yet familiar”; unfamiliar cards appear first
- [ ] Wrong answers enter the wrong-answer notebook automatically and are marked overcome once reworked correctly
- [ ] Case-question explanations point out the key clues in the scenario and the reasoning steps
- [ ] The 100-question mock examination appears only in the WorkBuddy full edition and is not enabled in the public edition
- [ ] The study plan suggests the day's practice from the weakest area; incomplete tasks carry no deduction

### 9.2 Report-card acceptance

- [ ] Each of the five indicators is weighted at 20%; below the threshold, “Not enough practice yet (n practiced / threshold)” is shown and no score is given
- [ ] Only the most recent attempt at each question counts; rework does not farm scores
- [ ] Worked example: 92, 84, 78, 88, and 73 give an overall assessment of 83 and the level “Gatekeeper”
- [ ] Without a mock examination, “Practical Decision-Making” counts case questions only and says so; without wrong answers, “Memory Consolidation” carries no deduction
- [ ] The weakest area is marked “← Practice this first” and links to the corresponding practice
- [ ] Commentary from Guo Jing and Xiaolongnü displays correctly by score band and switches between Chinese and English in step

### 9.3 Interface and data acceptance

- [ ] Home-page entry points are complete, and no unresponsive mock-examination button appears in the public edition
- [ ] The report-card modal opens and closes, and the mobile layout does not overflow
- [ ] The free-edition mask hides the breakdown, and masked scores are absent from the front-end data
- [ ] The share image is 1080 × 1350 and contains no name, account, or other personal data
- [ ] Learning records are stored locally only; clearing asks for confirmation first and returns the report card to its not-yet-unlocked state
- [ ] Switching between Chinese and English leaves progress, scores, and wrong-answer records unchanged

### 9.4 Non-functional acceptance

- [ ] Layout is correct in mainstream mobile and desktop browsers, with no horizontal overflow
- [ ] The report card shows the correct score as soon as it opens, with no jump on update
- [ ] The modal is keyboard-operable, and the level is labelled in text as well as colour

## 10. Out of Scope

The following are outside this specification, and developers must not add them on their own initiative:

- Advanced-edition pricing (RMB 1200) and payment flow follow the current implementation on the main site; refund rules are to be confirmed separately by the product owner.
- User account registration, sign-in, and cloud synchronisation of scores.
- Uploading learning records or personal data to a server.
- Enabling the mock examination in the public edition.
- Adding ability indicators not defined in this document, or changing the five weights and unlock thresholds.
- Registering users for the examination or guaranteeing that they will pass.

## Appendix: How the Five-Part Framework Maps to This Specification

This specification is organised around a five-part framework: requirements analysis, PRD writing, agent design, project practice, and product thinking. The table below shows where each part is addressed in this document and where its evidence lies; this appendix states the correspondence only and assigns no self-scores.

| Framework item | Correspondence in this specification | Evidence |
|---|---|---|
| Requirements analysis | Pain-point table, user stories, priorities | Chapter 2 |
| PRD writing | Complete definition of product, functions, interface, data, and acceptance | Chapters 1, 3, 4, 5, and 9 |
| Agent design | Division of roles between Guo Jing and Xiaolongnü, commentary rules, and rhyme-prompt logic | 3.8, 3.1, 3.2 |
| Project practice | The existing system of 250 questions, 73 flashcards, case questions, wrong-answer notebook, and 100-question mock examination | 1.2, Chapter 3 |
| Product thinking | Free versus Advanced editions, public versus full edition, privacy principles | Chapter 7, 1.2, 5.3 |

Notes:

- Requirements analysis answers “for whom, and what problem is being solved,” and corresponds to the pain points and user stories in Chapter 2.
- PRD writing answers “what is to be built, and to what standard does it count as done,” and corresponds to the functional specification and the acceptance checklist in Chapter 9.
- Agent design, in this system, means how Guo Jing and Xiaolongnü divide the work of prompting, commenting, and carrying the rhymes. The rules are set out in 3.8; developers select commentary by score band and do not generate commentary that has not been defined.
- Project practice means the live question bank, flashcards, case questions, wrong-answer notebook, and full-edition mock examination; this specification adds the report card and study plan on that baseline.
- Product thinking means the value distinction of giving the overall assessment in the free edition and the breakdown in the Advanced edition, and the division of labour by which the public edition serves indexing while the full edition serves the mock examination. The price, RMB 1200, is shown only on the main site.
