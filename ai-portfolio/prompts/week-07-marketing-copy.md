# Marketing copy and human approval

## Problem

Generate short draft sponsor copy from a fictional brief and keep publication approval in human hands.

## Initial prompt

Recorded summary: ChatGPT was asked for three blurbs under 120 characters and a fact-to-phrase trace. The brief identified only a fictional sponsor, its residential cleaning service and Los Angeles.

## AI response summary

The individual review preserves three drafts and records both ChatGPT and Gemini finding them factually consistent with the brief. Gemini reviewed them in AI Studio on November 10, 2026.

## Technical critique

A copywriting review covers the wording. Displaying a paid promotion requires independent approval, dates, accurate sponsorship labels, and a working fallback.

## Revised prompt

Reconstruction: Identify the source fact behind each phrase. Flag any added claim and return an approval status of draft. Review the wording independently of the publication gate.

## Final result and verification

The portfolio links the original copy review. The feature branch keeps unapproved variants out of published application copy.

PR #20 records a 400 denial for draft Sponsor API input, a 200 response for a synthetic approved format, and 12 passing automated tests. It also records the blocked-image fallback limitation.

## GitHub evidence

[Copy and model evidence](https://github.com/towens14/neighborhood-listing-platform/blob/45116540928d30326e7e7c6a6a66502686442900/docs/marketing/sponsor-copy-review.md) · [Individual PR #20](https://github.com/towens14/neighborhood-listing-platform/pull/20)

## Lesson

Treat the factual brief and publication permission as different inputs.
