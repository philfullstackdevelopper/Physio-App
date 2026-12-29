# East Asia: audit of EasyPhysio's visibility (25 December 2026)

Countries: Japan first, then South Korea and Taiwan; one page on mainland China. Starting facts: [asia.md](asia.md). Plan: [east-asia-plan.md](east-asia-plan.md).

This is research by Claude from public pages, not legal advice. Everything marked **open** needs a Japanese lawyer or the named public office before we rely on it.

## Japan: legal points

### How the law frames physiotherapists
- A 理学療法士 (physiotherapist) is defined as someone who carries out physical therapy **under a physician's instruction** (医師の指示の下に). Physical therapy is defined for people with a physical disability, to restore basic movement ([理学療法士及び作業療法士法, art. 2](https://laws.e-gov.go.jp/law/340AC0000000137), read 25/12/2026).
- A 2013 ministry notice (医政医発1127第3号) lets physios use their title for fall-prevention style guidance to people **without** a disability, where no medical treatment or assistance is involved ([summary on PT-OT-ST.NET](https://www.pt-ot-st.net/index.php/topics/detail/380), a secondary source; the official text could not be read on 25/12/2026, the Arakawa City copy now returns 404).
- Consequence: a physio working alone cannot treat patients with our tool. A physio in a hospital or clinic works inside the physician's instruction. A "self-pay studio" (自費リハビリ) must stay on the wellness side.

### Is a home exercise app medical device software (SaMD)? **Open, with a real risk**
Source: MHLW guideline プログラムの医療機器該当性に関するガイドライン, 31 March 2021, amended 31 March 2023 ([PMDA copy](https://www.pmda.go.jp/files/000240233.pdf), read 25/12/2026).

- The answer depends on the **intended use shown in the product's display, documents and advertising**, not only on the functions (section 3). The same functions can be a device or not.
- Not devices (section 4): programs used by medical staff to **explain treatment** to patients; programs that let users **record and share** their own health data with medical staff, including simple graphs.
- Against us: in the flowchart for programs used by individuals on their own, exercise management is outside device rules only for non-medical purposes, and **rehabilitation** is explicitly sent back to the "diagnosis, treatment or prevention" question, which lists treatment plans, rehabilitation and behaviour-change therapy as treatment.
- EasyPhysio is used **by professionals** (the physio picks the exercises and receives the data), which is a different branch of the flowchart (④). Its parts look like the non-device types listed there: explanations to patients, storing and sending data, help with messages between staff and patients, simple graphs.
- One function needs a lawyer's eye: the app can **slow** a patient's progression to the next phase when recent pain scores are high ([stageProgress.ts](../../../lib/exercise/stageProgress.ts)). It never speeds anything up and diagnoses nothing, but it does process patient input.
- Who can give a ruling: MHLW 監視指導・麻薬対策課 offers consultation on exactly this question ([page](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000179749_00004.html)). This is the step to take before Japanese marketing grows.

**Wording rule until then.** Describe a tool for sharing exercises chosen by a professional and keeping a record. Never claim it treats, improves, cures or prevents anything.

| We may write (draft) | We must not write |
|---|---|
| 理学療法士が選んだ自主トレーニングを、動画で患者さんに共有できます | 治療アプリ / 医療機器 |
| 実施の記録と、本人が入力した痛みの程度を確認できます | 痛みを改善する / 治る |
| 担当者とメッセージでやりとりできます | 再発を予防する / 予防医療 |
| 診断や治療方針の決定は行いません | リハビリの効果を高める / 医学的に証明 |

### Charging patients: mixed billing (混合診療) **open**
- Japan generally does not allow mixing insured care with uninsured charges for the same illness. Fees for services "not directly related to the insured care" may be charged under a ministry rule that requires posted notice, the patient's written consent and a separate receipt, and forbids vague labels ([Kinki/Tokai regional bureau copy of the rule](https://kouseikyoku.mhlw.go.jp/tokaihokuriku/iryo_hoken/santei/000330152.pdf), summary from search, to verify).
- No official text found says whether a home exercise app counts as such a service. A clinic or hospital that bills insurance should **set its optional price to 0** and ask its 地方厚生局 before anything else.
- The patient's access fee is EasyPhysio's own charge, not the clinic's; whether a clinic may steer an insured patient to it is also open.
- Self-pay studios outside insurance are not concerned by this rule.

### Where the data is stored: the biggest obstacle for hospitals and clinics
- Personal data law (APPI): Japan and the EU recognise each other's level of protection, so a transfer to the EEA does not need the special consent for foreign transfers ([PPC guideline](https://www.ppc.go.jp/personalinfo/legal/guidelines_offshore/)). Health data is "special care-required" data and needs consent when collected.
- Medical institutions have a second rule: the MHLW 医療情報システムの安全管理に関するガイドライン **version 7.0 (2026)**, planning-and-management part, requires that the equipment holding externally stored medical data be **within the reach of Japanese law and its enforcement** (「保存された情報を格納する情報機器等が、国内法の適用及び執行の及ぶ範囲にあることを確実にすること」; [copy published by Kagoshima Prefecture](https://www.pref.kagoshima.jp/ae01/documents/127998_20260702101244-1.pdf), read 25/12/2026). The ministry has said it will keep studying this rule for a later version 7.1, because some medical data is already stored abroad.
- EasyPhysio stores data in France. We have found nothing that says a French host meets this rule. **Do not tell a Japanese hospital or clinic it complies.** French HDS certification must never be presented as meeting it.

### Seller disclosure (特定商取引法に基づく表記) **required before patients pay**
- The law applies to a foreign seller selling online to people in Japan, with no difference for foreign businesses ([Consumer Affairs Agency Q&A](https://www.no-trouble.caa.go.jp/qa/foreign.html), read 25/12/2026). No Japanese registration is needed just to sell.
- The page must show: price, payment time and method, delivery time, any application period, cancellation and refund terms, the seller's name, address and telephone number, the terms of the subscription, software requirements ([agency page](https://www.no-trouble.caa.go.jp/what/mailorder/)). Name, address and phone can be given on request instead if the page says so and we really do it. Subscriptions also need a clear final confirmation screen ([guideline](https://www.no-trouble.caa.go.jp/pdf/20241119la02_09.pdf), not read in detail).
- The physio's optional price is sold by the physio, so it may need its own disclosure by the physio. **Open.**
- Nobody pays before 1 April 2027, so the page is due before then.

### Consumption tax **open**
Foreign businesses selling digital services to consumers in Japan file and pay Japanese consumption tax themselves; a small-business exemption can apply ([NTA](https://www.nta.go.jp/publication/pamph/pdf/cross-kokugai.pdf)). Thresholds and the 2024 changes for foreign businesses need an accountant before April 2027.

### Other points
- Sign-in data (name, e-mail) is handled by Clerk in the United States: this must be in the Japanese privacy notice.
- Payments: Stripe pays physios in Japan (`lib/billing/countries.ts`), in euros converted at payout.

## Japan: market and search

Details and every source: [japan-research-notes.md](japan-research-notes.md). The search work used a US-based search tool: it does **not** show the real Google Japan or Yahoo Japan results, and AI assistants were not asked.

### Physiotherapists in numbers
The Japanese Physical Therapy Association had **144,943 members** at the end of March 2026 ([JPTA](https://www.japanpt.or.jp/activity/data/), read 25/12/2026). Where they work:

| Workplace | Members |
|---|---|
| Acute hospital | 24,101 |
| Recovery-phase ward | 19,102 |
| Other hospital | 14,986 |
| Clinic without beds | 9,169 |
| Long-term care health facility (介護老人保健施設) | 5,380 |
| Home-visit nursing station (訪問看護) | 4,996 |
| Day rehabilitation (通所リハ) | 1,629 |
| University or school | 1,570 |
| Home-visit rehabilitation (訪問リハ) | 1,142 |
| Private company | 725 |

### Who could really use it (our judgement)
| Segment | Fit | Why |
|---|---|---|
| Self-pay rehab studios (自費リハビリ) and physio-run body-care studios | Best | Outside insurance rules, follow their own clients, choose their own tools. What they sell is not legally 理学療法. |
| Prevention, sports, frailty programmes | Good | No disease treated. |
| Home-visit rehab and nursing | Possible | Exercises between visits matter; the data rule below applies. |
| Orthopaedic clinics | Possible, risky | Patients go home with exercises, but mixed billing and data location are open. |
| Day services | Weak | Already served by care-sector software. |
| Acute and recovery hospitals | Poor | Procurement, data rule, local integration. |

### Local tools and prices read
| Tool | What it does | Price read on 25/12/2026 |
|---|---|---|
| [リハサク](https://rehasaku.com/) | Exercise plans and videos for clinics | ¥5,000 to ¥25,000 a month, excl. tax (which plan includes exercise programmes is not shown) |
| [RiGAKU サポ](https://www.e-ntk.co.jp/rigakusapo) | Handout maker, no patient follow-up | ¥1,980 a month on 1 year, ¥2,530 on 6 months, tax incl. |
| [リハプラン / Rehab Cloud](https://rehab.cloud/price/) | Care-plan software | Not published |
| [自主トレ素材庫](https://jishutore-sozaiko.online/) | Printable exercise pictures | Free, ¥100 a month without ads |
| 自主トレばんく | Exercise handouts | ¥2,000 a month up to 20 users (search summary only, **unverified**) |
| [Phydeo](https://phydeo.com/ja/) | Foreign tool with a Japanese page | CA$19 a month; instructions only in English or French |

We found no free physio tool with patient check-offs and pain tracking in Japanese (**unverified**: absence is hard to prove).

### What people type and who answers
- About 60 search suggestions were collected. Typical ones: 理学療法士 自主トレーニング, 自主トレメニュー 無料, リハビリ 自主トレ パンフレット, リハビリ 自主トレ チェック表, リハビリ 自主トレ アプリ, 自主トレ 継続, 訪問リハビリ 自主トレ, 理学療法士 保険外.
- Pages that come up: PT-OT-ST.NET, printable handout libraries, prefecture and hospital PDFs, J-STAGE and CiNii papers, job sites.
- The demand is mostly for **free printable material**. A free Japanese record sheet is the natural first page.
- 15 questions to test monthly in AI assistants are listed in the notes (section 4).
- We found no clear Japanese physio podcast or YouTuber.

### Contacting people
Japan's anti-spam law requires prior consent, including for mail sent from abroad, **except** to organisations and businesses that publish their address without refusing advertising. Every message needs the sender's name, how to refuse, a postal address and a contact for complaints ([Ministry of Internal Affairs leaflet](https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/pdf/m_mail_pamphlet.pdf)). The Miyazaki physiotherapy association states it refuses advertising: do not contact it.

### Where we start from
- No page in Japanese. The interface is not translated (`ja` exists in the code, hidden).
- No known Japanese physio user, link or mention (not measured in Search Console yet).

## South Korea and Taiwan

Details and sources: [korea-taiwan-research-notes.md](korea-taiwan-research-notes.md). Much of it rests on search result summaries, not opened pages; the notes mark which. Neither country is in Stripe's payout list, so a physio there cannot receive the optional price: the programme is free and the patient pays access only.

### South Korea: no realistic user
- 물리치료사 work under a doctor, mostly as hospital employees. A bill to allow some work outside the hospital passed the Legislation and Judiciary Committee on 21 December 2026 and still needs the plenary vote ([Seoul Ilbo](http://www.seoulilbo.com/news/articleView.html?idxno=873342)). Even then it requires a prescription from a doctor of the physio's **own** institution (search summary).
- Personal data: Korea has recognised the EU as equivalent since September 2025; health data still needs consent or another legal basis (summaries).
- VAT of 10 % would be due from the first Korean consumer sale (secondary sources).
- Advertising e-mail needs prior consent: **no cold e-mail** (summary).
- Verdict: **do not invest.** No Korean pages, no Korean translation work, no outreach.

### Taiwan: a small possible market
- The realistic user is the owner of a self-pay 物理治療所. In 2025 there were 562 physio clinics, only 31 under national insurance (press summaries).
- Physio work follows a doctor's diagnosis, referral or order, **except when the purpose is not treating a disease** ([物理治療師法 art. 12](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020044), read).
- Health data is sensitive data needing written consent or another exception; there is no general ban on sending it abroad ([個人資料保護法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021), read).
- Sellers must disclose their identity, price and withdrawal terms ([消費者保護法 art. 18-19](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0170001), read).
- VAT 5 % registration only above NT$600,000 of sales a year (summary).
- Google holds 81 % of search ([StatCounter](https://gs.statcounter.com/search-engine-market-share/all/taiwan), November 2026). People message on LINE, not WhatsApp.
- Prices read: Youdon NT$300 a month (App Store), Rehab Guru £10 to £20, Physitrack US$23.99. We saw no Taiwanese price comparison.
- Before any page: the interface must exist in Traditional Chinese (`zh` is in the code, hidden, not translated).
- Verdict: **one small test**, after Japan.

### Mainland China
Not feasible: website and app filing with the authorities, rules on exporting health data, and no Stripe payments for local businesses. No page, no outreach. Details at the end of the research notes. China is currently open in the sign-up country list: leaving it open or closing it is Philippe's call.
