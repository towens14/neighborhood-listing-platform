# AI Engineering Portfolio

Tavia Owens · Neighborhood Listing Platform · Team A — Aster

This individual portfolio traces how prompts, model suggestions, human review, and tests informed the project. Exact prompts are identified where preserved. Reconstructed prompts and new portfolio fixtures are identified as such. Dates labeled “work date” refer to versioned evidence. Historical AI use is attributed only where the source supports it.

- [Individual repository](https://github.com/towens14/neighborhood-listing-platform) · [Team repository](https://github.com/gavy1997/neighborhood-listing-platform) · [Team demo](https://neighborhood-listing-platform-lime.vercel.app/)
- [AI interaction log](ai-interaction-log.md) · [Supporting evidence and credits](evidence/README.md) · [Final reflection](final-reflection.md)

| Case | Prompt and iteration | Primary GitHub evidence |
| --- | --- | --- |
| Application architecture | [Week 1 app shell](prompts/week-01-app-shell.md) | [Setup commit](https://github.com/towens14/neighborhood-listing-platform/commit/eb3f29e) |
| Accessibility | [Component review](prompts/week-02-accessibility.md) | [Individual PR #2](https://github.com/towens14/neighborhood-listing-platform/pull/2) |
| Structured JSON | [Week 3 data contract](prompts/week-03-json-schema.md) | [Individual PR #3](https://github.com/towens14/neighborhood-listing-platform/pull/3) |
| Database and RLS | [Week 5 database](prompts/week-05-database-rls.md) | [Individual PR #16](https://github.com/towens14/neighborhood-listing-platform/pull/16) · [Individual RLS tests](https://github.com/towens14/neighborhood-listing-platform/blob/7e5503a523b0305af43d2212c6d2f7f6fb776da0/docs/security-audit.md) |
| Voice and function calling | [Week 10 voice persona](prompts/week-10-voice-persona.md) | [Team Lab 10 commit](https://github.com/gavy1997/neighborhood-listing-platform/commit/d8049df) · [Individual signed webhook](https://github.com/towens14/neighborhood-listing-platform/commit/266b983) |
| Defensive security review | [Week 15 audit](prompts/week-15-security-audit.md) | [Individual PR #18](https://github.com/towens14/neighborhood-listing-platform/pull/18) · [Webhook trace](https://github.com/towens14/neighborhood-listing-platform/blob/266b983/docs/telephony-security-trace.md) |
| Sponsor copy and approval | [Week 7 marketing copy](prompts/week-07-marketing-copy.md) | [Individual PR #20](https://github.com/towens14/neighborhood-listing-platform/pull/20) |

- Structured output · [Property schema](structured-output/property-schema.json) · [Sponsor schema](structured-output/sponsor-schema.json) · [Sample response](structured-output/sample-response.json)
- Voice · [Function declarations](function-calling/property-tools.json) · [Tool evaluation](function-calling/tool-evaluation.md)
- Evaluations · [Model comparison](evaluations/model-comparison.md) · [Hallucination tests](evaluations/hallucination-tests.md) · [Security review and rejected suggestions](evaluations/security-review.md)

The Google AI Studio review record is linked in the marketing case. Its exact model label and generation settings are absent from that record. The team voice system instructions and evaluation are linked in the voice case. A raw individual voice session export, settings capture, and original individual app-shell prompt are still missing. The portfolio uses synthetic examples and includes summarized test evidence, with personal and caller data omitted.
