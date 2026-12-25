# Japan: review pack for a native reader (about 2 hours)

**Who.** A Japanese native, ideally a 理学療法士. Everything below was written by Claude; no native has read it, and it has never been checked on screen.

**What it is not.** This reading does not replace a lawyer for the terms, privacy, consent and billing texts, nor a physiotherapist for the exercise texts. They stay drafts.

**Send with these questions (in Japanese):**

> 1. 不自然な日本語や、翻訳のように読める箇所はどこですか。
> 2. 理学療法士や患者さんに誤解を与える言葉はありますか。
> 3. 治療・改善・予防の効果や、医療機器であることを示すように読める表現はありますか。
> 4. 日本の理学療法士が使わない言い方はありますか。（例：自主トレ、担当の理学療法士、利用料）
> 5. このページを読んで、信用できると感じますか。感じない場合はなぜですか。

## Reading order

| # | What | File (for Claude, not for the reader) | Time |
|---|---|---|---|
| 1 | Japan country page: 理学療法士のための自主トレ共有アプリ | `lib/content/local/ja.ts` (`rigaku-ryohoshi-jishutore-app`) | 15 min |
| 2 | The 5 guides. **Their web addresses become permanent once published**, so check titles first | `lib/content/local/ja.ts` | 40 min |
| 3 | Home, features and pricing pages (top of each page first) | `messages/ja/home.json` | 25 min |
| 4 | Sign-up, sign-in and the invitation e-mail | `messages/ja/auth.json`, Japanese block of `lib/clerk/localization.ts` | 10 min |
| 5 | Patient screens: today's session, pain question, messages | `messages/ja/patient.json`, `messages/ja/exercise.json` | 15 min |
| 6 | Consent and payment sentences (tone and clarity only) | `consent*` keys in `messages/ja/billing.json` and `patient.json` | 5 min |
| 7 | A sample of 20 exercise instructions | `i18n/content/ja.json` | 10 min |

Not in the two hours (second pass): the physio's dashboard (`messages/ja/dashboard.json`), the demo, the full legal texts (`messages/ja/legal.json`, for the lawyer) and the rest of the exercise texts.

The five guides: `jishutore-kirokuhyo`, `jishutore-keizoku`, `jishutore-app-hikaku`, `jishutore-douga-line-kojinjouhou`, `jishutore-pamphlet-tsukurikata`.

## How to hand it over

Send [japan-review.docx](japan-review.docx). It holds **every** Japanese text: parts 1 to 3 are the two hours above, the rest is marked as optional reference. The questions are at the top, in Japanese. Finding and contacting the reader needs Philippe's yes.
