# Production readiness — Stage 1

Status: draft, not deployable. Preserve current branding and identifiers pending owner approval.

## Release gates
- Upgrade Expo to an Apple-compatible supported SDK; pin dependencies and commit lockfile.
- Configure a separate Supabase development project. Use publishable client credentials only, secure native session storage, email verification and recovery.
- Implement profiles, requests, offers, conversations, messages, reports and blocks with restrictive RLS. Never trust client-supplied identity or roles. Moderation privileges must be server-controlled.
- Connect existing screens; remove mock actions and data. Use request validation on client and equivalent database constraints.
- Enforce blocking in backend messaging and discovery; provide moderation queue, filtering, reporting and account deletion.
- Test anonymous access, cross-account writes, private message isolation, blocked interactions, deletion and abuse limits using synthetic accounts.
- Run typecheck, dependency audit, integration tests and physical-device production build before TestFlight.
- Publish reviewed privacy policy, support contact, terms and accurate App Store privacy disclosures.

## Scope
No payments, subscriptions or identity documents in v1. No deployment or merge without owner review.

## Current implementation
- Done: Expo SDK 58 with committed lockfile; Supabase client with secure session storage; email sign-up, confirmation, sign-in, reset email and sign-out; profile creation; posting requests and the Home feed, with client validation matching database constraints.
- Migrations tested on Postgres 16 with stubbed Supabase auth (own writes allowed; forged authors, other users' rows, anonymous sessions and the anon role refused). Not yet applied to a hosted Supabase project.
- Not started: offers, conversations, messages, reports, blocks, moderation, account deletion, in-app password-reset screen, automated tests, device builds. Those screens are labelled "Preview".
