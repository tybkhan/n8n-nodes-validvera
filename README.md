# n8n-nodes-validvera

This is an n8n community node. It lets you use [ValidVera](https://validvera.com) in your n8n workflows.

ValidVera verifies and finds email addresses with a fair meter: a credit is charged only when a mailbox is confirmed valid, or when a valid work email is found. Invalid, unknown, catch-all and finder misses are free, and credits never expire.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation, and install the package `n8n-nodes-validvera`.

## Operations

- **Verify Email**: check one email address. Returns `email`, `status` (`valid`, `invalid`, `catch_all`, `disposable`, `unknown` and similar), `score`, `reason`, `safe_to_send`, `credit_charged` and `credits_remaining`.
- **Find Email**: find and verify a work email from a first name, last name and company domain. Returns `found` (the confirmed email or `null`), `catch_all`, `credit_charged`, `credits_remaining` and the `candidates` that were tried.
- **Get Balance**: return the remaining credits for your API key.

The node can also be used as a tool by n8n AI agents.

## Credentials

You need a ValidVera API key:

1. Create a free account at [validvera.com](https://validvera.com). New accounts get 25 free credits, no card required.
2. In your dashboard, create an API key. It starts with `vv_live_`.
3. In n8n, create a **ValidVera API** credential and paste the key.

## Example workflow

Clean a lead list before sending: read rows from Google Sheets, run **Verify Email** for each address, then route on `safe_to_send` so only confirmed mailboxes reach your sending tool. Because invalid and unknown checks are free, cleaning a dirty list costs only the valid addresses you keep.

## Compatibility

Requires n8n with community nodes enabled. Tested against the ValidVera public API (`/v1/verify`, `/v1/find`, `/v1/balance`).

## Resources

- [ValidVera](https://validvera.com)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)

## License

[MIT](LICENSE)
