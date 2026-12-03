# ChatGPT and Gemini Model Comparison

## Shared task and prompt

The team log preserves the same accessibility review prompt for both tools. The task was to review React listing controls for semantics, keyboard access, responsiveness, and TypeScript safety and return a minimal fix and a manual test. [Exact prompt](../prompts/week-02-accessibility.md) · [Team comparison record](https://github.com/gavy1997/neighborhood-listing-platform/blob/060d222/docs/ai-log.md)

| Criterion | ChatGPT | Gemini |
| --- | --- | --- |
| Technical accuracy | Explicit button type prevents the default submit behavior for a button inside a form when the button is meant for another action. | A visible focus style lets keyboard users track active links and form controls. |
| Completeness | Addressed activation behavior. The saved summary has limited evidence on layout and TypeScript. | Addressed multiple controls. The saved summary has limited evidence on layout and TypeScript. |
| Clarity | Clear one-attribute fix and a specific failure to watch for. | Identified affected controls and gave concrete focus styling. |
| Security | The saved task focused on UI and records no security finding. | The saved task focused on UI and records no security finding. |
| Accessibility | The team declined click-handler navigation in favor of native anchors. | The team retained visible labels and adopted focus indicators. |
| Assumptions | Accidental submission requires a relevant form context. | Focus behavior depends on the rendered style being visible against the background. |
| Unsupported claims | The preserved summary supports a specific interaction check. Broad conformance is unverified. | Focus checks cover the tested controls. Broad conformance is unverified. |
| Tests | The team reports tabbing card controls and checking for unexpected submissions. | The team reports testing Tab and Shift+Tab and observing the focus ring. |

**Portfolio assessment.** Gemini supplied the more useful fix for the documented listing flow because focus feedback applied to links and filters throughout the page and the team recorded observing the rings in both navigation directions. ChatGPT provided a useful secondary check for controls inside forms. The record is a team comparison and the individual component implementation is linked separately. [Individual PR #2](https://github.com/towens14/neighborhood-listing-platform/pull/2)

**Individual corroboration.** The Week 7 copy review records ChatGPT and Gemini both accepting factual fidelity for three fictional drafts. Gemini in AI Studio independently reviewed the same variants and the evidence distinguishes factual review from publication authorization. The preserved individual record summarizes the prompts, so exact word-for-word equivalence cannot be asserted for that comparison. [Individual marketing review](https://github.com/towens14/neighborhood-listing-platform/blob/45116540928d30326e7e7c6a6a66502686442900/docs/marketing/sponsor-copy-review.md)
