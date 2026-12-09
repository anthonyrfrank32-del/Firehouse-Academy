# Firehouse Academy — multiplayer beta
Independent Roblox roleplay training and department management. Not affiliated with Roblox or Vector Solutions; no real-world certifications.

## Run locally
Use Node.js 22.13 or newer. Run `npm test` for the integration test and `npm start` to start the server. Open http://localhost:3000. New registrations must attest age 13+. Use a fictional account for development.

## Host a controlled beta
Deploy the provided Dockerfile to an HTTPS-enabled Node/Docker host with a **persistent volume** mounted at `/data`. Run one server instance (SQLite). Set `DATA_DIR=/data`, `COOKIE_SECURE=1`, `PUBLIC_ORIGIN` to the exact HTTPS public origin (no trailing slash), and `BETA_INVITE_CODE` to a long secret you share only with approved testers. Use the host-assigned PORT or 3000. Keep the database volume backed up, including consistent SQLite backups, and verify restoration. Do not expose the database directory or put its contents in version control.

If using Replit, convert SQLite to Replit's persistent production PostgreSQL database before publishing. Do not publish this package on a temporary deployment filesystem or a static host: records may disappear. A Docker host with a persistent mounted volume can run the package as written. Hosting costs may apply. No hosting account was connected to the assistant, and no public deployment has been made.

## Features
Email/password accounts, Roblox username and profile link (self-reported, not OAuth-verified), department creation and joining, role-based permissions, training assignments, starter and custom 10-question quizzes, scenario quizzes, server-calculated certification records, calendar, SOP/SOG records, inventory, fleet, repairs, member profiles, account deletion. Self-reported certifications are labeled. Role permission editing is owner-only. Profiles visible to department peers; email never returned by member endpoints. Scenario answer data remains visible to the client, and quiz review reveals answers after attempts; these are practice qualifications, not proctored exams.

## Before an unrestricted public launch
A supervised, invite-only 13+ beta is the intended initial use. Age self-attestation is not age verification. Add appropriate age assurance/parental consent where required, email verification and password recovery, verified Roblox OAuth, report/block and admin moderation workflows, a reviewed privacy policy and terms, automated backups, production security review, appropriate retention and deletion procedures, and load testing. Department content and usernames are user-generated; do not post real names, addresses, schools or other personal information. Add a real moderation contact before inviting testers. Restrict public registration until these safeguards are in place. Review the game-only starter training content before distributing; it is not operational fire-service guidance.

## Test status
`npm test` exercises two separate accounts, age restriction, shared records, joining, unauthorized role escalation and writes, server-side grading and award, resource management and deletion. JavaScript syntax checks passed. Browser end-to-end navigation could not run because the browser environment blocked localhost. Production hosting and browser verification remain outstanding.
