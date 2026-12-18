Static marketing site for gigglybean.com: home, privacy policy and support.

## Rules

- Plain HTML and CSS only. No framework, build step or `package.json`.
- No third-party requests of any kind: no analytics, web fonts, CDNs,
  embeds or cookies. The privacy policy promises this, and the app is in
  the App Store Kids category.
- Keep the privacy policy in sync with the app. If the mobile app starts
  saving or sending new data, update `privacy/index.html` and its date.
- Pages live at `/`, `/privacy/` and `/support/`. These URLs are used in the
  app (`apps/mobile/src/lib/links.ts`), App Store Connect and Google Play,
  so don't move them.

## Deploy

Cloudflare Pages, connected to this repo:

- Build command: none
- Build output directory: `apps/site`
- Custom domain: `gigglybean.com`
