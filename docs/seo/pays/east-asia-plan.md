# East Asia plan, 25 December 2026 to 30 June 2027

Evidence: [east-asia-audit.md](east-asia-audit.md). Topic lists and the 15 AI questions: [japan-research-notes.md](japan-research-notes.md). Contacts: [east-asia.csv](east-asia.csv).

**Honest expectation:** few or no Japanese physio sign-ups before April. The pages are new, in a language nobody has reviewed, for a tool from abroad. Hospitals and clinics are blocked by open legal points, so the realistic first users are self-pay studios and prevention or sports physios.

## The split between countries

| Work | France minimum | Japan | Taiwan | Korea |
|---|---|---|---|---|
| Local guides | 35 | up to 29 | 4 | 0 |
| Country page | 1 per country | 1 | 1 | 0 |
| Home, features, pricing, comparison in the language | 4 | 4 | 4, after the test | 0 |
| Printable sheets | 12 | 10 | 2 | 0 |
| National figures page | 1 | 1 | 0 | 0 |
| Checked contacts | 50 | 40 | 10 | 0 |
| AI questions | 15 | 15 | 5 | 0 |
| Google clicks, 28 days | 40, then 400, 1,000 | 40 first | no target | none |

**Why fewer than 35 guides:** Japan has 16 topics worth writing now and 13 condition topics that need a Japanese physiotherapist's review first. We do not pad the list. Korea gets nothing because there is no realistic user.

## Dated actions

| # | By | Action | Owner |
|---|---|---|---|
| 1 | 25 Dec | Japan page and first guides written, `ja` hidden | Claude |
| 2 | 8 Jan | Philippe decides: publish Japanese pages before or after a native reader checks them | Philippe |
| 3 | 15 Jan | A Japanese reader checks the pages and the may / must not say table | Philippe finds one, Claude prepares the file |
| 4 | 15 Jan | Japanese public pages and physio sign-up translated (done 25 Dec, draft) | Claude |
| 5 | 31 Jan | 7 guides live (2 a week), record sheet first | Claude; publish needs Philippe's OK |
| 6 | 31 Jan | First contacts, at most 15 e-mails a day across all chats | Claude drafts, Philippe OKs |
| 7 | 15 Feb | Question to MHLW on medical device status, and to a lawyer on mixed billing and data location | Philippe |
| 8 | 28 Feb | Japanese patient app translated (done 25 Dec, draft) | Claude |
| 9 | 15 Mar | Seller disclosure page (特定商取引法) and Japanese privacy notice drafted for legal review | Claude, then lawyer |
| 10 | 31 Mar | 16 guides live, 10 printable sheets, figures page | Claude |
| 11 | 30 Apr | Taiwan: Traditional Chinese interface, country page, 4 guides | Claude, only if Philippe wants the test |
| 12 | 30 Jun | 13 condition guides, only with a Japanese physiotherapist | Philippe finds one |

## Progress

| Work | Japan: done / target | Next date |
|---|---|---|
| Local guides | 5 / 29 written (one is the comparison page), hidden, not yet checked by a reader | 15 Jan |
| Country page | 1 / 1 written, hidden | 15 Jan |
| Home, features, pricing, comparison | 4 / 4 written or translated, hidden | 15 Jan |
| App screens and exercise texts | translated as drafts, hidden, never seen in a running app | 15 Jan (reader) |
| Printable sheets | 0 / 10 | 31 Jan |
| Figures page | 0 / 1 | 31 Mar |
| Contacts | 40 / 40 listed (29 with e-mail, 11 forms), plus 11 for Taiwan; none sent | 31 Jan |
| Free listings prepared | 0 | 31 Jan |
| 15 questions, starting point | 15 / 15 in web search on 25 Dec, EasyPhysio named 0 times ([japan-ai-baseline.md](japan-ai-baseline.md)); ChatGPT, Gemini, Perplexity not tested | Mar 2027 |
| File for a Japanese reader | ready ([japan-review-pack.md](japan-review-pack.md)), about 2 hours | 15 Jan |

## How we measure
Monthly, on the 1st: Search Console for pages containing the country (clicks and queries), the same 15 questions in AI assistants, PostHog visits to the Japanese pages, sign-ups with country JP in `/admin`.

## When we stop or change
These thresholds are our own choice, not benchmarks.
- End of April 2027: fewer than 10 Japanese clicks in 28 days → stop new guides, keep what exists.
- End of June 2027: no Japanese physio sign-up → no further translation work for East Asia.
- A lawyer or MHLW says the app is a medical device as presented → remove the Japanese marketing pages.
