# EllamConv

Client-side file conversion tool — files are processed locally in your browser and never leave your device.

A replica of [ezconv](https://github.com/c4lyp5o/ezconv) by c4lyp5o (MIT licensed).

## Tech stack

- React + Vite 8 + Tailwind CSS
- FFmpeg.wasm (media conversion, self-hosted)
- Bun for package management
- Vercel (static hosting + Edge Middleware + serverless functions)

## Bot verification

EllamConv uses Cloudflare Turnstile to gate access before the app loads. Set these env vars in Vercel:

- `NEXT_PUBLIC_CLOUDFLARE_SITEKEY` — public site key (exposed to browser)
- `CF_TURNSTILE_SECRET` — server-side secret key (never exposed to browser)

## Credit

Built on ezconv by c4lyp5o. See LICENSE for the MIT license.

## Development

```bash
bun run install:all
bun run dev        # Vite at http://localhost:3000
bun run build      # static output to client/dist/
bun run preview
```
