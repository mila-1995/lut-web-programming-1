# Frontend API integration

The frontend expects a compatible OMA VERSTAS HTTP API under the same-origin prefix
`/api/v1`. The API implementation and deployment configuration are not part of this
repository snapshot. TypeScript interfaces in `src/app/core/` describe request and
response shapes used by each UI feature.

| Area                   | Expected API                                                                                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public catalogue       | `GET /catalogue/overview`, `/catalogue/manufacturers`, `/catalogue/manufacturer-groups`, `/catalogue/series`, `/catalogue/brands`, `/catalogue/scales`, `/catalogue/items` and UUID detail routes |
| Homepage discovery     | `GET /catalogue/discovery` with public catalogue metadata and eligible image projections                                                                                                          |
| Session initialization | `GET /auth/csrf`, followed by `GET /auth/me`                                                                                                                                                      |
| Registration policy    | `GET /legal/configuration` for invite-only/open registration wording                                                                                                                              |
| Account actions        | `POST /auth/register`, `/auth/login`, `/auth/logout`, `/auth/logout-all`                                                                                                                          |
| Email verification     | `POST /auth/verify-email`, `/auth/resend-verification`                                                                                                                                            |
| Password recovery      | `POST /auth/request-password-reset`, `/auth/reset-password`                                                                                                                                       |
| Personal features      | Authenticated collection, item, favourites, media and sharing APIs used by the corresponding core services                                                                                        |

## Request boundaries

- The selected bundle sends `X-OMA-Locale: en` or `ru` on same-origin API requests.
- Authentication uses server-managed cookies. Passwords and session tokens are not
  stored in browser localStorage. Server authorization remains authoritative.
- Unsafe API requests use the established `XSRF-TOKEN` cookie / `X-XSRF-TOKEN` header
  contract. The client can bootstrap and retry once for an exact CSRF rejection.
- Registration retains two explicit, independent legal acknowledgements. Invitation,
  verification, expiry, retry and generic recovery responses remain API decisions.
- Catalogue images and logos are server-projected approved assets. Returned grants
  can expire; they are not configuration secrets to copy into source or fixtures.

A development proxy forwards requests to the configured backend. Do not point an
unrestricted write-capable proxy at production for a visual review. Use an authorized
local/test API or a separate read-only preview adapter. This snapshot does not contain
fake account endpoints, production accounts or a production database.

## Saratov execution browsing

Saratov detail pages read paginated `GET /catalogue/items/{id}/executions` responses.
Only confirmed Item-local executions and their explicitly documented colours are
selectable. The server authorizes each exact image binding; an unavailable image
cannot be replaced with a different colour or the base cover.

Optional `model_numbers`, `trade_articles` and `periods` arrays keep reviewed family
designations separate from commodity articles and production evidence. Search
results can include bounded `matched_executions` links with an ID and localized name.
The TypeScript interfaces define these shapes; no research identifiers or raw source
payloads are required by the public UI.

Detail URLs use `execution` and `colour` query parameters for browsing only. The UI
validates membership, preserves the pair across language changes, and refreshes
expired image grants without changing that pair. These choices do not create or
update personal collection items; collection entry points remain closed.

## Test scope

Angular unit tests use deterministic service/HTTP fixtures and run without production
access. Fixture passwords, tokens and example addresses are synthetic test values.
The Playwright suites have additional loopback/test-environment assumptions and may
require external API fixtures. Passing UI tests does not establish server-side
security or production delivery of verification/reset emails.
