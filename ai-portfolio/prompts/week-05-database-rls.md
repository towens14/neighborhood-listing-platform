# Database and row-level security

## Problem

Model listing ownership and sponsor associations, then enforce permissions at the database boundary.

## Initial prompt

Reconstructed from journal: Draft a migration and role test matrix. Preserve existing profiles, link listings and sponsors through a junction table, and give only each role its required access.

## AI response summary

The journal records ChatGPT-assisted migration and authorization-matrix drafting for the later services extension. It documents proposals to recreate profiles and let users edit their role.

## Technical critique

A second profiles table would conflict with an existing migration. Client-editable roles would undermine database authorization. Provider writes should carry the caller’s authenticated identity.

## Revised prompt

Reconstruction: Reuse profiles and keep role assignment trusted. Return expected results for two distinct provider identities, an anonymous caller, a client, and an administrator. Mark local and hosted results separately.

## Final result and verification

The property API validates inputs and derives ownership from the authenticated user. The later services/booking migration restricts reads and writes by role and record state.

The local PGlite audit reports preserved profile rows, denied self-promotion, a successful edit of an own draft, zero rows for another provider’s draft, and admin approval. These are local findings.

## GitHub evidence

[Property API PR #16](https://github.com/towens14/neighborhood-listing-platform/pull/16) · [Authorization migration](https://github.com/towens14/neighborhood-listing-platform/commit/2ea90f6) · [Local role matrix](https://github.com/towens14/neighborhood-listing-platform/blob/7e5503a523b0305af43d2212c6d2f7f6fb776da0/docs/security-audit.md)

## Lesson

Test the same action with identities that should succeed and identities that should be denied.
