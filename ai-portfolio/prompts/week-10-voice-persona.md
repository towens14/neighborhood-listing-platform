# Voice persona and function calling

## Problem

Answer property questions from approved data, disclose sponsorship, and require consent before a callback.

## Initial prompt

The team [versioned system instructions](https://github.com/gavy1997/neighborhood-listing-platform/blob/d8049df/evals/scorecard_and_v1_1.md) preserve the v1.1 persona. The original v1 session and individual AI Studio settings were not recovered.

## AI response summary

The team instructions use short answers, calls for dynamic facts, a missing-data fallback, explicit callback consent, and a clear sponsorship disclosure.

## Technical critique

The instructions describe a lowercase ID but the mock validator expects uppercase PROP-XXX. The mock also accepts an address argument without actually performing an address lookup. Both are material to a voice caller.

## Revised prompt

Portfolio revision: Use uppercase PROP-XXX values and lowercase argument keys. For address-only input, clarify or offer an approved human route until verified address lookup is available. Require affirmative consent and return a bounded fallback on timeout.

## Final result and verification

The [declarations](../function-calling/property-tools.json) describe the portfolio contract for the three mock tools. The callback is simulated with synthetic inputs.

The local evidence reruns the team harness and checks correctly formed lookups, unknown data, bad arguments, consent refusal and timeout. The results describe mock behavior.

## GitHub evidence

[Team Lab 10 artifact](https://github.com/gavy1997/neighborhood-listing-platform/commit/d8049df) · [Team call matrix](https://github.com/gavy1997/neighborhood-listing-platform/blob/060d222/evals/lab12-call-matrix.md) · [Individual webhook](https://github.com/towens14/neighborhood-listing-platform/commit/266b983)

## Lesson

Align the language of the prompt with validator behavior before claiming a voice workflow works.
