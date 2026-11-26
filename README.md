# n8n-nodes-qrlifetime

This is an n8n community node for [QRLifetime](https://qrlifetime.com). It lets you create and edit dynamic QR codes and short links from your workflows, and read their scan counts.

QRLifetime codes keep redirecting to their last destination even if you cancel your plan: only editing and statistics stop.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation. The package name is `n8n-nodes-qrlifetime`.

## Operations

**QR Code**

- **Create**: create a dynamic QR code and its qrkeep.me short link pointing to a destination URL.
- **Get**: read one code, with its total number of scans.
- **Get Many**: list your codes, newest first (50 per page, or all of them).
- **Update**: change the destination or the name of a code, even after it has been printed.
- **Delete**: delete a code. A printed code pointing to it stops working.

Each code returns `slug`, `name`, `destination`, `shortUrl` (the URL in the QR code), `link` (the short link), `kind`, `design`, `createdAt`, `updatedAt` and, for Get, `scans`.

## Credentials

1. Sign in to [app.qrlifetime.com](https://app.qrlifetime.com) with a Pro or Business plan, or start the free 14-day Pro trial (no card needed).
2. Open [API keys](https://app.qrlifetime.com/api-keys) and create a key. It is shown only once.
3. In n8n, create a **QRLifetime API** credential and paste the key.

Limits: 5,000 API calls per month on Pro, 10,000 on Business, 500 during the trial, counted for the whole account.

## Compatibility

Built with `@n8n/node-cli` 0.58 and tested with the n8n 2.x node API (`n8nNodesApiVersion` 1). No runtime dependencies.

## Usage

- **Codes for every new product**: when a row is added to a sheet or a product is created in your shop, create a QR code for its page and save the `shortUrl` back.
- **Move printed codes**: when a page moves, update the destination of the codes that point to it, without reprinting.
- **Weekly scan report**: list your codes, get each one, and send the scan totals to Slack or email.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [QRLifetime API reference](https://qrlifetime.com/developers/)
