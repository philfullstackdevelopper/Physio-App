# South Korea, Taiwan, mainland China: research notes

All sources read on **2026-12-25**. Research only: nothing was sent, submitted or signed up for.

How to read the marks:
- **(read)**: the page was opened.
- **(snippet)**: taken from a search result summary only; treat as unverified.
- **unverified**: not confirmed on a primary source.

Limit of this work: the search tool is US-only. It does not reproduce Naver, Daum, Taiwanese Google or the AI answers a local user sees. "Who gets quoted" below is indicative only.

## Verdicts

| Market | Realistic user? | Verdict |
|---|---|---|
| South Korea | **No independent physio user.** 물리치료사 work under a doctor, mostly as hospital employees. | Do not invest. |
| Taiwan | **Yes, a small one**: self-pay 物理治療所 (about 530 of 562 clinics, counted 2025). | Possible low-cost test. Physios cannot be paid through the app. |
| Mainland China | Not workable. | Not feasible (see last section). |

Applies to Korea and Taiwan: neither is in `STRIPE_CONNECT_COUNTRIES` (`lib/billing/countries.ts`), so a local physio cannot receive the optional programme price. The programme is automatically free and the patient pays only the access fee in euros, after 31 March 2027. Both are open for sign-up today at the "standard" price level. Stripe cross-border payouts list does not include them either: https://docs.stripe.com/connect/cross-border-payouts (read)

---

# South Korea

## How 물리치료사 work and are paid
- 의료기사 (which includes 물리치료사) work under the guidance (지도) of a doctor or dentist. 의료기사 등에 관한 법률, art. 1-2: https://ko.wikisource.org/wiki/%EC%9D%98%EB%A3%8C%EA%B8%B0%EC%82%AC_%EB%93%B1%EC%97%90_%EA%B4%80%ED%95%9C_%EB%B2%95%EB%A5%A0 (snippet)
- Salaried. Average about 40 million KRW a year in 2025, from a salary blog, **unverified**: https://glasswallet.com/blog/physical-therapist-salary-guide/ (snippet)
- 도수치료 (manual therapy) became 관리급여 on 1 July 2026: about 43,850 KRW, the patient pays 95 %, 2 a week, 15 a year (up to 24): https://www.monews.co.kr/news/articleView.html?idxno=410834 and https://www.seoulilbo.co.kr/news/articleView.html?idxno=22663 (snippet)

## Independent practice and the 2026 amendment
- The 의료기사법 amendment passed subcommittee on 24 November, the Health and Welfare committee on 7 December and the Legislation and Judiciary Committee on 21 December 2026. **Only the plenary vote remains: not yet law.** http://www.seoulilbo.com/news/articleView.html?idxno=873342 (read)
- It allows work outside medical institutions only after a face-to-face exam and prescription by a doctor or dentist of the technician's **own** institution (snippet). A one-year delay before entry into force is **unverified**.
- It does not create independent practice: https://www.doctorsnews.co.kr/news/articleView.html?idxno=200299 and https://www.khan.co.kr/article/202605191724001/ (snippet)
- Debate and controversy (remote monitoring clause): https://www.seoulilbo.co.kr/news/articleView.html?idxno=22546 , https://www.bosa.co.kr/news/articleView.html?idxno=3019286 , https://m.news.nate.com/view/20261118n01316 (snippet)

**Plainly: there is no realistic user in the product's sense.** A physio cannot run a practice, set their own price or follow their own patients without a doctor, and cannot be paid through Stripe. A hospital would need to buy, with Korean-language software and local integration.

## Medical device status (MFDS)
- Purpose and risk decide. Diagnosis, treatment or prevention of a disease → 의료기기; general wellness is outside. Revised wellness criteria: https://medicalfocus.kr/article/%EC%8B%9D%EC%95%BD%EC%B2%98-%EC%9D%98%EB%A3%8C%EA%B8%B0%EA%B8%B0-%EC%9B%B0%EB%8B%88%EC%8A%A4-%EA%B8%B0%EC%A4%80-%EA%B0%9C%EC%A0%95 and https://kidd.co.kr/news/183571 (snippet)
- 디지털의료제품법, enacted 23 January 2024, phased in January 2025 and January 2026: https://www.bosa.co.kr/news/articleView.html?idxno=2268603 , https://www.bioin.or.kr/board/division/332365 (snippet)
- SaMD approval guide (private consultancy): https://clarepartners.co.kr/guides/2026-07-20-samd-approval/ (snippet)
- No ruling found on rehab-exercise assignment software specifically: **unverified**. Do not use treatment or rehabilitation claims in Korean without a local opinion.

## Health data sent to France (PIPA)
- The PIPC announced on 16 September 2025 that it recognises the EU/EEA as equivalent (art. 28-8(1)5): transfers to France need no separate transfer consent (resident registration numbers and credit information excluded; review from 2028). https://byline.network/2025/09/16-556/ , https://www.kimchang.com/ko/insights/detail.kc?sch_section=4&idx=32951 , https://datalaw.kr/posts/eu-korea-adequacy-first-review/ (snippet)
- Health data stays 민감정보 (art. 23): separate consent or another legal basis is still needed. https://www.law.go.kr/LSW/lsInfoP.do?lsId=011357&ancYnChk=0 (snippet)
- 국내대리인 (local representative) targets large foreign operators, so it should not apply; exact thresholds **unverified**: https://blog.decentlaw.io/overseas-representative-requirements , https://byline.network/2025/09/25-497/ (snippet)

## Seller disclosure, e-commerce, VAT
- 전자상거래법: identify the seller (arts. 10 and 13); 7-day withdrawal (art. 17), with an exception for digital content if disclosed and a trial is offered. https://ko.wikisource.org/wiki/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98_%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98_%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90_%EA%B4%80%ED%95%9C_%EB%B2%95%EB%A5%A0_(%EC%A0%9C21312%ED%98%B8) , https://albup.co.kr/page/column_detail.php?content_id=4924 (snippet)
- A domestic agent is required from 21 January 2027 only above 1 trillion KRW global revenue or 1 million monthly Korean users: not concerned. https://www.lawtimes.co.kr/news/articleViewAmp.html?idxno=230869 (snippet)
- **VAT 10 %** on B2C electronic services by non-residents, no threshold: simplified registration (간편사업자등록) within 20 days, quarterly returns. Secondary sources: https://www.vatcalc.com/south-korea/south-korea-vat-on-non-resident-digital-services/ , https://www.forvismazars.com/kr/en/insights/blog/korea-business-guide/korean-vat-for-foreign-ai-and-saas-businesses (snippet). This would be due from the first paying Korean patient.

## Cold e-mail
정보통신망법 art. 50: advertising e-mail needs **prior express consent** and the "(광고)" label. **Do not cold e-mail.** https://www.itwiki.kr/w/%EC%A0%95%EB%B3%B4%ED%86%B5%EC%8B%A0%EB%A7%9D%EB%B2%95_%EC%A0%9C50%EC%A1%B0 (snippet). Contact forms for a one-off, non-advertising question are the only route to consider.

## Mobile and search habits
- Sources disagree. InternetTrend 2025 average: Naver 62.86 %, Google 29.55 % (https://www.asiae.co.kr/en/article/2026010410205601139). StatCounter puts Google first (https://gs.statcounter.com/search-engine-market-share/all/south-korea). Google passed Naver in monthly users in August 2026 per https://www.koreatimes.co.kr/business/tech-science/20260811/google-surpasses-naver-in-monthly-active-users-in-korea-for-1st-time (snippet)
- Daum is a distant third (no figure retained).
- Messaging is KakaoTalk, not LINE: about 49.6 million domestic monthly users, Q2 2026, **unverified**: https://m.ddaily.co.kr/page/view/2026080609251525147 (snippet). The app's share button is WhatsApp: of little use here.

## Local tools and prices
| Tool | What | Price read | Source |
|---|---|---|---|
| EverEx MORA | therapist web + patient app, sold to hospitals | not published | https://apps.apple.com/us/app/mora-%EB%AA%A8%EB%9D%BC/id6447241507 , https://www.asiae.co.kr/en/article/2025080117304400561 , https://dailypharm.com/user/news/336103 (snippet) |
| 운동 치료 플랫폼 (ETP) | prescribed exercise videos, adherence, AR glasses | listed as free | https://apps.apple.com/kr/app/%EC%9A%B4%EB%8F%99-%EC%B9%98%EB%A3%8C-%ED%94%8C%EB%9E%AB%ED%8F%BC-etp/id6451437624 (snippet) |
| 링닥 Ringdoc | doctor-prescribed exercise, self-check, records | free with in-app purchases, amounts not read | https://apps.apple.com/kr/app/6736720437 (snippet) |
| Samsung Home Fitness | consumer | 19,000 KRW shown, but **service ended 28 March 2023** | https://www.samsung.com/sec/homefitness/subscribe/ (read) |

## Who search results quote
- "물리치료사 운동처방 프로그램 앱 추천": mostly Physiotutors, Wikipedia, App Store.
- "홈 운동 처방 소프트웨어 … 가격": only Wikipedia.
- "홈프로그램 / 홈케어 / 재활운동 앱" queries: App Store listings (ETP, Ringdoc), press on EverEx (mt.co.kr, dailypharm.com), medicaltimes.com.
- No Korean price comparison of home-exercise software was seen. The gap comes from the market's structure (hospital purchase), not from an opportunity for an independent-physio product.

## Search queries (Korean)
"run" = searched; "proposed" = keyword list only, not tested, no volumes.

| # | Query | Status |
|---|---|---|
| 1 | 물리치료사 운동처방 프로그램 앱 추천 | run |
| 2 | 홈 운동 처방 소프트웨어 물리치료 환자 관리 가격 월 요금 | run |
| 3 | 물리치료 홈프로그램 환자 운동 영상 보내기 어플 | run |
| 4 | 도수치료 후 홈케어 운동 관리 플랫폼 병원 환자 앱 | run |
| 5 | 재활운동 앱 병원 처방 환자 수행 기록 통증 체크 서비스 요금 | run |
| 6 | 운동처방 프로그램 무료 | proposed |
| 7 | 재활운동 영상 자료 다운로드 | proposed |
| 8 | 환자 홈 운동 프로그램 만들기 | proposed |
| 9 | 물리치료사 환자 관리 앱 | proposed |
| 10 | 운동치료 처방 소프트웨어 | proposed |
| 11 | 허리통증 재활운동 앱 | proposed |
| 12 | 회전근개 재활운동 프로그램 | proposed |
| 13 | 무릎 수술 후 재활운동 앱 | proposed |
| 14 | 물리치료사 단독개원 가능한가 | proposed |
| 15 | 의료기사법 개정안 물리치료사 방문재활 | proposed |
| 16 | 방문재활 운동 관리 | proposed |
| 17 | 필라테스 회원 홈트 과제 관리 앱 | proposed |
| 18 | 운동센터 회원 과제 영상 관리 | proposed |
| 19 | 원격 재활 플랫폼 비교 | proposed |
| 20 | 디지털 치료기기 근골격계 재활 | proposed |

Queries for legal points and contacts were also run and are not listed.

---

# Taiwan

## How 物理治療師 work and are paid
- 物理治療師法, last amended 8 February 2023 (read): https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020044
  - art. 12(2): "物理治療師執行業務，應依醫師開具之診斷、照會或醫囑為之。但非以疾病治療為目的者，不在此限。" (work follows a doctor's diagnosis, referral or order, **except when the purpose is not treating a disease**).
  - art. 19: a PT with at least 2 years' practice may open a 物理治療所, licensed by the local authority.
- Related: https://www.lawbank.com.tw/news/NewsContent.aspx?NID=190253.00 (snippet)
- 2025: 562 物理治療所, only 31 contracted with national health insurance (健保), the rest self-pay (自費); over 9,000 practising PTs. https://www.cmmedia.com.tw/home/articles/64120 , https://www.mirrormedia.mg/external/setn_1940948 (snippet)
- The federation's own clinic map lists 553 clinics (448 institutional, 95 home-based, 10 joint): https://www.pt.org.tw/clinic (read)
- Self-pay session about NT$1,500 to 3,500: https://blog.lienbangptc.tw/information/physical-therapy-rates/ ; NT$1,000 to 3,000: https://wachiwi.com/cost/medical/physical-therapy-cost/ (snippet)

**A realistic user exists**: the self-pay clinic owner. A doctor's referral is still needed for disease treatment, so wording should be about following the programme between sessions. They cannot collect a programme price through the app.

## Medical device status (TFDA)
- 醫用軟體分類分級參考指引: fitness or health-management software without a disease diagnosis or treatment purpose is not a medical device. https://mohw.gov.tw/cp-16-58006-1.html , https://www.fda.gov.tw/TC/PublishOtherEpaperContent.aspx?id=1498&tid=4657 (snippet)
- How it applies to physio-assigned rehab exercises: **unverified**.

## Health data sent to France (個人資料保護法)
- Law: https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021 (read), last amended 11 November 2025, some provisions not yet in force (including changes to art. 21).
  - art. 6: sensitive data (medical records, health checks…) may only be processed under an exception, for example the person's written consent.
  - art. 8: information notice at collection.
  - art. 21: the authority **may** restrict international transfers. No general ban.
  - art. 20: stop marketing on refusal; offer a free opt-out at the first contact.
- Health ministry restrictions found concern mainland China, Hong Kong and Macau: https://www.mohw.gov.tw/cp-5024-63904-1.html (snippet)
- A law firm says electronic medical records must stay in Taiwan unless approved (https://wisebeamlaw.com/data-compliance-taiwan/), **unverified**. EasyPhysio is not a medical record, but the clinic may ask.

## Seller disclosure, e-commerce, VAT
- 消費者保護法: https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0170001 (read). art. 18: disclose business name, representative, contacts, price, withdrawal and complaint route. art. 19: 7-day withdrawal.
- Exception, 通訊交易解除權合理例外情事適用準則 art. 2(5): non-tangible digital content or online service started with the consumer's prior consent; must be disclosed and is read narrowly. https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=J0170012 (read)
- **VAT 5 %**: a foreign e-service seller registers once Taiwan sales exceed **NT$600,000 a year** (threshold since April 2025), then e-invoices. https://law-out.mof.gov.tw/LawContent.aspx?id=GL010236 , https://assets.kpmg.com/content/dam/kpmgsites/tw/pdf/2025/04/tw-KPMG-jp-news-2025-vol.07-cht.pdf (snippet). Nothing to do at launch.

## Cold e-mail
濫發商業電子郵件管理條例 seems to be still a draft (**unverified**): https://www.ey.gov.tw/Page/9277F759E41CCD91/4a8e6c17-b6ca-4dee-aac8-6d95757a5f87 , https://www.leeandli.com/TW/Newsletters/3949.htm (snippet). The PDPA still applies (art. 20 opt-out). One short, individual message to an organisation's published address, with an opt-out, looks acceptable; no bulk sending. Not a legal opinion.

## Mobile and search habits
- StatCounter, November 2026: Google 81.16 %, Yahoo 9.93 %, Bing 7.93 %: https://gs.statcounter.com/search-engine-market-share/all/taiwan (read)
- LINE: 22 million monthly users, 93 % reach: https://www.bnext.com.tw/article/91351/line-taiwan-make-every-conversation-become-the-deal (snippet). A LINE share button would matter more than WhatsApp.

## Local tools and prices
| Tool | Price read | Source |
|---|---|---|
| Youdon 優動 (Meco Technology) | in-app: 1 month NT$300, 3 months NT$800, 6 months NT$1,350, 12 months NT$2,400 (discounts also listed) | https://apps.apple.com/tw/app/youdon-%E5%84%AA%E5%8B%95/id1627466433 (read) |
| Rehab Guru | Free (6 clients); Basic £10/month or £100/year; Pro £20/month or £200/year | https://www.rehabguru.com/pricing (read) |
| Physitrack | HEP US$23.99/month; EMR US$39.99/month | https://www.physitrack.com/pricing (read) |
| Rehab Guru Pro (App Store HK) | HK$88/month | https://apps.apple.com/hk/app/rehab-guru-pro/id976636351 (snippet) |
| TherexRX (App Store TW) | HK$20/month as returned by the listing | https://apps.apple.com/tw/app/therexrx/id1116781780 (snippet) |
| MOVEnHeal | not read | https://apps.apple.com/tw/app/movenheal/id6449754543 |

No Taiwan-built, physio-to-patient prescription software with a public price was found. Youdon is the closest local product.

## Who search results quote
- "物理治療師 居家運動處方 App": HKET (MOVEnHeal), Google Play (RehabLex), therehablab.com (zh-HK), KMU news, PMC studies.
- "自費物理治療所 運動衛教 系統": tpta.org.tw, clinic blogs (lienbangptc, ningl.tw, Empower), wachiwi cost guide, faqs.tw.
- "物理治療所 回家運動 影片 App" and "復健運動 App 推薦": almost only App Store listings (PhysiApp, Simply Physio, Physio2Go, Rehab Guru).
- "自費物理治療 … 診所軟體 價格": Physitrack's zh-Hant comparison pages for Hong Kong and Carepatron's zh-Hant pages.
- **Gap**: no Taiwanese comparison with prices in NT$ or EUR was seen. A single honest zh-TW page could rank.

## Search queries (Traditional Chinese)

| # | Query | Status |
|---|---|---|
| 1 | 物理治療師 居家運動處方 App 病人 推薦 系統 | run |
| 2 | 自費物理治療所 運動衛教 系統 影片 回家作業 月費 | run |
| 3 | 物理治療所 回家運動 影片 App 治療師 追蹤病人 軟體 | run |
| 4 | 復健運動 App 推薦 治療師開立 運動菜單 打卡 | run |
| 5 | 自費物理治療 預約管理系統 居家運動處方 診所軟體 價格 | run |
| 6 | 居家運動處方 軟體 | proposed |
| 7 | 物理治療 衛教影片 給病人 | proposed |
| 8 | 運動治療 菜單 製作 工具 | proposed |
| 9 | 物理治療所 病患管理系統 | proposed |
| 10 | 下背痛 居家運動 影片 | proposed |
| 11 | 五十肩 復健運動 影片 | proposed |
| 12 | 膝關節 術後 居家復健 App | proposed |
| 13 | 十字韌帶 重建 復健 計畫 追蹤 | proposed |
| 14 | 運動傷害 物理治療 回家功課 | proposed |
| 15 | 物理治療所 開業 軟體 | proposed |
| 16 | 物理治療所 LINE 回診 提醒 運動 | proposed |
| 17 | 長照 居家物理治療 運動紀錄 | proposed |
| 18 | PhysiApp 中文 | proposed |
| 19 | Physitrack 台灣 價格 | proposed |
| 20 | 自費物理治療 運動訓練 追蹤 平台 | proposed |

Queries for legal points and contacts were also run and are not listed.

## If Taiwan is tried
1. Traditional Chinese interface and exercise text (not one of the languages in the code today; see `docs/seo/ajouter-une-langue.md`).
2. Written consent wording for health data (art. 6) reviewed locally.
3. No claim of treating disease.
4. One zh-TW page aimed at self-pay clinics, then a short note to the societies and city guilds in the contacts file.
5. Check that paying in euros is acceptable to patients after 31 March 2027: probably the weakest point.

---

# Mainland China: one-page feasibility note

**Conclusion: not feasible for EasyPhysio as it is. Do not start.** Note that `CN` is in the sign-up country list today (`lib/billing/countries.ts`).

| Subject | What was found | Source |
|---|---|---|
| Website licence (ICP) | A site hosted outside the mainland needs no ICP, but is slow or unreliable from inside. Hosting inside needs a filing by a Chinese entity. | https://en.wikipedia.org/wiki/ICP_license , https://chinaready.co/insights/china-icp-and-psb-filing-explained/ |
| App filing | Required since 1 September 2023; Apple asks for the ICP number for the China storefront. Android stores are local and ask for filings. | https://www.hicom-asia.com/launch-app-china-app-stores-icp-filing/ , https://appinchina.co/blog/the-complete-guide-to-chinas-icp-filing/ |
| Data export (PIPL) | Health data is sensitive. Below 10,000 people a year: standard contract or certification (measures of 1 January 2026), impact assessment, filing with the provincial CAC within 10 working days. Above: security assessment. Art. 53 local representative (**unverified**). | https://www.lexology.com/library/detail.aspx?g=7c32ee94-d9eb-4059-8c35-5e4b5544f78f , https://cms.law/en/chn/legal-updates/china-issues-measures-for-the-certification-of-the-cross-border-transfer-of-personal-information |
| Payment | Stripe is not available to mainland businesses. A foreign merchant can accept Alipay and WeChat Pay; recurring WeChat Pay is in preview. No payout to a mainland physio. | https://stripe.com/en-cn/legal/wechat , https://docs.stripe.com/payments/wechat-pay |
| Medical rules | Internet diagnosis and treatment is regulated (2018 measures). Rules for independent rehabilitation therapists: **unverified**. | https://chambers.com/practice-guides/guides/digital-healthcare-2026/china/law-and-practice |
| Tools used by the app | Login, hosting and videos rely on services outside China; reachability from the mainland was **not tested**. | — |

All snippets or vendor pages; none is a primary Chinese legal text. What would change the answer: a Chinese partner company that hosts, files and sells locally, which is a different business.
