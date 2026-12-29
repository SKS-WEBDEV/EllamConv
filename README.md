# EllamConv

Client-side file conversion tool — files are processed locally in your browser and never leave your device.

A replica of [ezconv](https://github.com/c4lyp5o/ezconv) by c4lyp5o (MIT licensed).

## Tech stack

- React + Vite 8 + Tailwind CSS
- FFmpeg.wasm (media conversion, self-hosted)
- Bun for package management
- Vercel (static hosting + Edge Middleware + serverless functions)

## Bot verification

Cloudflare Turnstile gates the app. `middleware.js` redirects any request without a valid cookie to `/challenge`; `api/verify-turnstile.js` checks the token and issues a signed, HttpOnly cookie (7 days). Set these env vars in Vercel:

- `NEXT_PUBLIC_CLOUDFLARE_SITEKEY` — public site key, injected into `challenge.html` at build time
- `CF_TURNSTILE_SECRET` — server-side secret, also used to sign the cookie

The Vite dev server does not run the gate; use `vercel dev` to test it.

## Credit

Built on ezconv by c4lyp5o. See LICENSE for the MIT license.

## Development

```bash
bun run install:all
bun run dev        # Vite at http://localhost:3000
bun run build      # static output to client/dist/
bun run preview
```
