# Before publishing

This is the repositioned site: one clear offer, fixed pricing, proof structure, and a contact path that does not require a sales sequence. Everything is static — no build step.

## 1. Fill the real numbers (work.html)

The only placeholders in the site are in `work.html`, inside the featured engagement record. They are visually marked in orange:

- `[add real count]` — critical paths confirmed
- `[add real duration]` — remediation plan delivery time
- `[add real count]` — issues closed in the retest

Nothing was invented. If the real engagement cannot be quantified, delete those three lines instead of filling them with estimates.

## 2. Confirm the commercial terms

Prices are a starting hypothesis, not a market fact:

| Engagement | Current | Notes |
|---|---|---|
| AI Security Review | from €24k / 3 weeks | Highest-leverage offer; keep it premium |
| Product Security Review | from €18k / 2–3 weeks | Entry point |
| Technical Due Diligence | from €15k / 5–10 days | Best repeat/referral channel |
| Fractional security architect | from €7.5k / month | Only if availability is real |

Update `index.html`, `services.html`, and `security.html` together if you change them.

## 3. Contact path

- Contact is email-only: `hello@deauty.tech`. No form and no backend.
- If you later add a form, connect a real endpoint first; do not publish a form that does not send.
- Optional: add a Cal.com/Calendly link as the primary CTA.
- Response promise on the site: one business day (CET). Keep it or change it in `contact.html`.

## 4. Proof that is still missing

The site is honest about what it cannot show. When you have permission, add:

- 2–3 anonymized case records with sector, surface, problem, intervention, and a real outcome.
- One public write-up or teardown that shows how you think.

No testimonials or named references are used on this site.

Add them to `work.html` using the `.record` component.

## 5. Commitments the site makes

Confirm you can meet each one before publishing:

- Reply within one business day (CET).
- Fixed proposal within 48 hours of the scoping call.
- Critical findings escalated within 24 hours.
- 30 days of remediation Q&A after delivery.
- Retest included in the engagement.

If any of these is not sustainable with a full-time job, change the copy now, not after a client relies on it.

## 6. Legal and operational checks

- Confirm the employment contract still allows independent consulting in security (exclusivity, non-compete, IP, conflict of interest).
- Professional liability / cyber liability insurance before the first engagement.
- NDA template and rules of engagement ready to send.
- A written scope template with explicit exclusions (the site promises this).

## 7. URLs

New canonical pages: `index.html`, `services.html`, `work.html`, `about.html`, `talks.html`, `contact.html`, `security.html`.

Old URLs now redirect with `meta refresh` and `noindex`: `practice.html`, `clients.html`, `media.html`, `research.html`, `critical.html`, `cloud.html`. The original content is preserved in git history.

## 8. Optional, high value

- Add Open Graph tags (`og:title`, `og:description`, `og:image`) so LinkedIn shares look right. A 1200×630 image is the missing asset.
- Add a scheduling link (Cal.com/Calendly) and make it the primary CTA.
- Publish one technical post per month on the topic you want to be hired for.
