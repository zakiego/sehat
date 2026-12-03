# Security policy

Sehat is a static site with no accounts and no stored data, but a page that runs someone else's script would run it for every reader, so security reports get priority.

## Reporting a vulnerability

Please don't open a public issue. Report it privately through GitHub: go to the [Security tab](https://github.com/zakiego/sehat/security/advisories/new) and choose "Report a vulnerability". Only the maintainer sees the report.

Include what you found, how to reproduce it, and what an attacker could do with it. A proof of concept helps but isn't required.

Please don't test against https://sehat.zakiego.com beyond what's needed to show the problem.

You'll get a reply within 7 days. Once a fix ships, the advisory is published with credit to you, unless you'd rather stay anonymous.

## Supported versions

Only the latest release gets security fixes. Until the first release is tagged, that's the latest commit on `main`.

## Scope

In scope:

- The pages in `site/` and the vendored components they load (`site/vendor/`)
- The Worker that serves them and redirects the old domain (`src/worker.js`)
- The docs site (`apps/site`) and the build scripts (`scripts/`)

Out of scope:

- Reports that need a compromised Cloudflare account
- Medical accuracy. A wrong number is a bug, so open a regular issue with the source that says otherwise.

## How Sehat protects readers

- Nothing a reader does is stored or sent anywhere. The pages make no requests besides loading their own files.
- Every script and component is served from the same domain. No third-party scripts, no analytics.
