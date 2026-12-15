# Defensive security review and negative testing

## Problem

Check that database and telephony controls fail safely under malformed, duplicate, unauthorized, or incomplete inputs.

## Initial prompt

Exact team checkpoint prompt: “Threat-model this webhook handler. Focus on signature verification, replay, idempotency, logging, PII minimization, rate limits, and safe error responses. Return one test per threat.”

## AI response summary

The team journal attributes durable deduplication and log minimization ideas to Gemini, and payload size and signature review to ChatGPT.

## Technical critique

An in-memory record disappears at restart. The individual webhook uses a unique database receipt, a configured callback URL, SDK signature validation, and event-only logs.

## Revised prompt

Portfolio revision: Map each defensive control to the corresponding repository file and a synthetic negative test. Label reported local, mock-backed, and provider end-to-end results separately.

## Final result and verification

The individual webhook trace documents signature denial, duplicate handling, minimized logs, and fallback TwiML. The services audit records role-based deny tests.

The individual trace reports successful local HTTP tests and mock storage. Hosted telephony and real database verification for that branch remain pending.

## GitHub evidence

[Team checkpoint](https://github.com/gavy1997/neighborhood-listing-platform/blob/060d222/docs/ai-collaboration-log.md) · [Individual webhook trace](https://github.com/towens14/neighborhood-listing-platform/blob/266b983/docs/telephony-security-trace.md) · [Individual practical exam PR](https://github.com/towens14/neighborhood-listing-platform/pull/18)

## Lesson

Use evidence from failure cases to justify each security claim.
