# Structured property JSON

## Problem

Generate synthetic listings that can be admitted through a typed contract without hand-editing inconsistent model output.

## Initial prompt

Exact team prompt pattern: “Given these fictional listing requirements, propose a strict JSON Schema. Identify ambiguous business rules before writing the schema. Then provide valid and intentionally invalid examples and explain what a validator should reject.”

## AI response summary

The team log records Gemini/AI Studio as the primary schema generator and ChatGPT as a reviewer for normalization and edge cases.

## Technical critique

A formatted price is display text, which makes numeric filters unreliable. Free-text amenities create multiple names for the same feature. The published portfolio uses the individual contract because the team schema has a different shape.

## Revised prompt

Repository-aligned replay prompt: Return a JSON array of exactly five fictional records using the attached property schema. Use numeric prices, five-character string ZIPs, enum amenities, and sponsor IDs. Include no extra fields or real addresses.

## Final result and verification

The individual project provides a Zod contract and exported JSON Schema. The portfolio links that schema and adds synthetic validation evidence. The sponsor schema is a companion portfolio fixture.

See the validator results in the evidence folder. The original AI Studio JSON export for the individual contract is unavailable. The new sample comes from repository fixtures.

## GitHub evidence

[Individual PR #3](https://github.com/towens14/neighborhood-listing-platform/pull/3) · [Individual contract decision](https://github.com/towens14/neighborhood-listing-platform/blob/7e5503a523b0305af43d2212c6d2f7f6fb776da0/docs/adr/001-data-contract.md) · [Team AI record](https://github.com/gavy1997/neighborhood-listing-platform/blob/060d222/docs/ai-log.md)

## Lesson

Validate output against the receiving boundary and document the schema dialect and version.
