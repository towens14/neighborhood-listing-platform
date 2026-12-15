# Component and accessibility review

## Problem

Make property filters, listing actions, and sponsored content usable with a keyboard and clear to assistive technologies.

## Initial prompt

Exact team prompt: “Review this React component for semantic HTML, WCAG-oriented keyboard access, responsive behavior, and TypeScript safety. Return: issue, why it matters, smallest change, and a manual test. Do not claim compliance from code alone.”

## AI response summary

The team log says ChatGPT flagged implicit button types and Gemini flagged weak focus visibility on links and filter controls.

## Technical critique

Native anchors communicate navigation, visible labels help sighted and assistive-technology users, and a focus ring needs manual observation. The team record rejected click-handler links and replacing visible labels.

## Revised prompt

Portfolio reconstruction: Review only controls in the listing flow. Preserve native anchors and labels. Identify where button type matters and give Tab, Shift+Tab, and activation checks.

## Final result and verification

The individual PR adds labeled search filters, semantic property cards and a sponsored banner with a responsive layout.

The team log records keyboard checks. Individual PR and commits establish the implementation. A comprehensive accessibility audit remains outside the scope of those checks.

## GitHub evidence

[Team AI comparison](https://github.com/gavy1997/neighborhood-listing-platform/blob/060d222/docs/ai-log.md) · [Individual PR #2](https://github.com/towens14/neighborhood-listing-platform/pull/2) · [Focus styles commit](https://github.com/towens14/neighborhood-listing-platform/commit/128eafb)

## Lesson

Pair a small code change with a test a reviewer can repeat.
