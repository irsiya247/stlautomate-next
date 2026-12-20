# Content credibility review

Use this checklist for every website page, LinkedIn/social post, proposal, case study, pitch deck, outreach asset, service page, and product page.

- [ ] Credibility check completed? Which verified associations are relevant?
- [ ] Is exact relationship phrasing preserved from `credibility-ledger.json`?
- [ ] Are all referenced entries active and in scope for this asset?
- [ ] Are logo/mark rights verified for each logo or mark used?
- [ ] Does the copy avoid implying customer, partner, endorsement, investment, or program status beyond the evidence?

**Asset/surface:**

**Relevant ledger entries (or “none”):**

**Evidence/phrasing checked:**

**Logo/mark rights evidence (or “not used”):**

**Reviewer/date:**

## Completed review: Phone Receptionist acquisition page

- [x] Credibility check completed. Relevant evidence is the existing verified Upwork client review for related voice-receptionist backend work and the existing STL Automate HVAC demonstration/pilot materials.
- [x] Relationship and project scope are described as related engineering work and internal demonstration material; no external deployment or result is claimed for this package.
- [x] Referenced evidence is linked to the existing review and pilot pages.
- [x] No logos or vendor marks are used.
- [x] Copy does not imply vendor partnership, endorsement, or measured customer outcomes.

**Asset/surface:** /services/phone-receptionist

**Relevant ledger entries (or “none”):** None. Existing evidence was checked in the repository; no additional vendor association claim is made.

**Evidence/phrasing checked:** src/app/(site)/automation-fix-sprint/page.js verified Upwork review; src/app/(site)/hvac-founder-pilot/page.js demonstration and founder-pilot scope. Both are explicitly distinguished from external customer results for the new package.

**Logo/mark rights evidence (or “not used”):** Not used.

**Reviewer/date:** Implementation content review / 2026-09-26.

## Completed review: Services and FAQ discoverability refresh

- [x] Credibility check completed. No vendor endorsement, customer result, or external deployment claims were added.
- [x] Current packaged offer scopes and prices were checked against their service pages: Automation Fix Sprint starts at $750, Lead-to-HubSpot System is $1,500, and Phone Receptionist is $2,500.
- [x] n8n, Make, Zapier, and HubSpot are named only as technologies relevant to the stated service scope; no logos or partner claims are used.
- [x] Removed legacy package descriptions and unsupported claims about universal integrations, fixed timelines, proactive monitoring, monthly retainers, and guaranteed support.
- [x] Organization and WebSite structured data use only the documented legal/business name, site URL, service description, and St. Louis location cue. No street address, phone, review, or social profile was inferred.
- [x] No vendor logos or marks are used.

**Asset/surface:** `/`, `/services`, `/faq`, global footer and metadata.

**Relevant ledger entries (or “none”):** n8n and HubSpot, for technology references only. Exact relationship scope in `credibility-ledger.json` was preserved.

**Evidence/phrasing checked:** Current service pages and `credibility-ledger.json`; no customer outcomes or vendor affiliations asserted.

**Logo/mark rights evidence (or “not used”):** Not used.

**Reviewer/date:** Implementation content review / 2026-10-05.

## Adding a project result

1. Start with a finished outcome and its original evidence. Keep the private record, who checked it, the date and permission for any quotation or attribution outside this public repository.
2. Identify who observed the result. Separate client feedback, internal validation and simulated tests. Keep demonstration records fictional. Give each measure a unit and scope. For comparisons, record the baseline, period, sample size and method. Omit unsupported savings or claims about all clients.
3. Add the approved public wording and a readable source to `src/app/(site)/_work/results.mjs`. Use a stable ID. Connect the relevant example through `evidenceId` in `catalog.mjs`. Feature only a documented client engagement on the homepage. Keep the same project attribution, score, review date and exact quotation wherever shown.
4. For test results, list the inputs, observed outputs, test date and simulated dependencies. Link to the exact public test revision. Recheck the result if the tested behavior changes.
5. Run `node --test`. Check the homepage, project results, related examples and sources on mobile and desktop. Verify the scope labels and keyboard path. Obtain independent review and release approval for the exact revision, then check the public links again. Remove or correct claims when their evidence or permissions change.

## Project results content check, December 20, 2026

- The homepage and project pages show the June 2026 Upwork rating for one completed Phone Receptionist engagement. The excerpt and four call fields match the full published client review.
- The Agent Floor result uses the active HubSpot wording for one internal update. The existing n8n inventory includes drafts, tests and inactive versions. Neither is a count of client deployments.
- Three intake checks used fictional requests and a simulated destination. The source link identifies the test code. No live delivery, savings or conversion rate is claimed.
- No new logos, partner claims or customer records appear in this update.
