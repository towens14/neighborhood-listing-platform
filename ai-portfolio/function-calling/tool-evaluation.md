# Function Tool Evaluation

The [portable declarations](property-tools.json) use a function declaration wrapper and JSON Schema parameter objects for local validation. The declarations are a portfolio adaptation of the [team mock harness](https://github.com/gavy1997/neighborhood-listing-platform/blob/d8049df/evals/mock_harness.ts). Import into Google AI Studio and exact historical model settings are unverified. The mock executor retains separate validation for formatting and consent.

| Function | Caller-facing behavior | Boundary |
| --- | --- | --- |
| `get_property_details` | Give verified facts for a known property ID. Ask a clarifying question or offer a handoff when facts are unavailable. | Portfolio contract requires a verified uppercase ID. Team harness accepts an address key but currently does no address lookup. |
| `get_nearby_sponsors` | Look up by ZIP and optional category. Say when the result is a paid sponsor. | Require five string digits and recognized lowercase category values. |
| `request_agent_followup` | Use only explicit agreement, a callback number and a short reason. | Deny false or absent consent. The local mock queues a synthetic result without contacting anyone. |

[Verification output](../evidence/verification.txt) includes known and unknown property checks, malformed arguments, refusal, empty results, and timeout. These cases exercise the tool dispatcher and schemas. Spoken responses and provider routing have separate [team evaluation material](https://github.com/gavy1997/neighborhood-listing-platform/blob/060d222/evals/lab12-call-matrix.md).
