# மக்கள் கல்வித் திட்டம் · Thiagarajar College of Engineering

The official web platform for **மக்கள் கல்வித் திட்டம் (Makkal Kalvi Thittam)**, organized jointly by **Khadi and Village Industries Commission (KVIC)** and **Thiagarajar College of Engineering (TCE), Madurai**. Built with Next.js, GSAP, and a dark/light brown aesthetic.

## Getting Started

This project is built using the modern React stack with [Next.js](https://nextjs.org/) and uses `pnpm` for blazing-fast package management.

### Prerequisites

Make sure you have Node.js and `pnpm` installed on your machine.

### Installation & Running Locally

1. Install all required dependencies:

   ```bash
   pnpm install
   ```

2. Start the local development server:

   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to experience the site.

### Environment Variables

The public site runs without any configuration. The registration flow talks to a Cloudflare Worker backed by a **D1** database, and that integration needs a few secrets if enabled.

Create a `.env.local` file in the project root:

| Variable | Needed for | Description |
| --- | --- | --- |
| `D1_WORKER_URL` | events, registration | Base URL of the Cloudflare Worker that proxies the D1 database. |
| `D1_WORKER_SECRET` | same as above | Shared secret sent to the Worker as `Authorization: Bearer <secret>`. |
| `TECHNOVIT_CRED_KEY` | registration | Base64-encoded **32-byte** key used for AES-256-GCM encryption. |

### Build for Production

To create an optimized production build:

```bash
pnpm build
```

To start the production server:

```bash
pnpm start
```

## License & Copyright

**Proprietary and Confidential.**

All source code, designs, branding, and layouts are proprietary to **Thiagarajar College of Engineering (TCE), Madurai**.

© 2026 Thiagarajar College of Engineering. All rights reserved.
