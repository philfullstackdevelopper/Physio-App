# Germany, Austria, German-speaking Switzerland: data hosting and law (25/12/2026)

**Owner decision, 25 December 2026:** Philippe will launch in Germany with the current French HDS hosting and does not ask for a C5 check first. The questions below stay open and were not sent. French HDS certification is not shown to satisfy § 393 SGB V, so pages must not claim that EasyPhysio meets it.

Working note, not legal advice. Nothing here says EasyPhysio complies.

What EasyPhysio has today: health data hosted in France by an HDS-certified host (Scalingo); login by Clerk (US, no health data); exercise videos on Cloudflare R2; no C5 attestation, no office in Germany, Austria or Switzerland, no published processing agreement (AVV).

## Germany: § 393 SGB V (cloud) and C5

Established (read on gesetze-im-internet.de):
- Applies to service providers under SGB V chapter 4 (physiotherapy practices with a statutory contract are among them), health and care funds, and their processors.
- Processing in Germany, the EU, an equivalent state or an adequacy state, and only if the processing body has an establishment in Germany.
- C5 attestation, Type 2 since 1 July 2025 (new systems may use Type 1 for 18 months); the customer duties in the report must be applied too.
- The equivalence ordinance of 19/03/2025 accepts ISO 27001, IT-Grundschutz and CCM 4.0 under conditions. HDS is not listed.

Open:
- Does it apply to self-pay or purely private services?
- Does "establishment in Germany" apply to a French provider, or to its host?
- Is a home exercise programme with pain reports covered?

Question for a lawyer:
> EasyPhysio is run by a French sole trader, stores health data with an HDS-certified host in France, has no C5 attestation and no German establishment. A German physiotherapist with statutory approval uses it to give home exercises, which are not billed to the fund, and patients report pain. Is this cloud use within § 393 SGB V? If yes, what is the smallest set of steps that would make it lawful? If it is only lawful for self-pay or private patients, under what conditions?

Question for the host (Scalingo):
> Do you, or the infrastructure you run on (region osc-fr1), hold a C5 Type 2 attestation or ISO 27001 certificate that we can show to German customers? Do you have a German establishment?

Until answered: the German pages say we have neither and may not be suitable. No outreach that presents EasyPhysio as usable for statutory patients.

## Austria

Established:
- GTelG 2012 § 6(3): health data may be stored in third-party data stores only if encrypted to the state of the art (RIS).
- TKG 2021 § 174(3): advertising e-mail needs prior consent.
- A doctor's prescription is usually needed for reimbursement; physiotherapists may work without one in prevention (MTD-G).

Open: whether § 6 applies to this use, and whether our encryption (at rest at the host, TLS in transit; the service itself can read the data) meets it.

Question for a lawyer:
> Does GTelG 2012 § 6(3) apply to a home exercise service used by a freelance physiotherapist in Austria, hosted in France? If the provider holds the keys, is the requirement met? If not, what must change?

## German-speaking Switzerland

Established / from sources:
- DSG art. 5: health data is particularly sensitive. Private practices fall under the federal act.
- Cross-border disclosure: art. 16 and 17; adequate states are listed in annex 1 of the Data Protection Ordinance. EU states including France appear in official guidance; the current annex text was **not read**, check on fedlex.
- Professional secrecy: art. 62 DSG, art. 321 StGB. Whether physiotherapists are named in art. 321 was **not verified**.
- UWG art. 3(1)(o): mass advertising by telecom needs prior consent, with a narrow existing-customer exception.

Question for a lawyer:
> May a Swiss physiotherapy practice use a French-hosted home exercise service for patient health data? What information or consent must patients get, is a processing agreement enough, and do cantonal rules or professional secrecy add conditions?

## What needs Philippe's yes

1. Sending these questions (to Scalingo support, free; to a lawyer, paid).
2. Writing a processing agreement (AVV) draft for review.
3. Making German public before the answers. Recommendation: no.
