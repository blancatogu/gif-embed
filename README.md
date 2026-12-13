# GIF → Discord link

Upload a GIF, get a direct link. Paste it in Discord and it plays in chat.

Live at **https://blancatogu.github.io/gif-embed/** (GitHub Pages, served from the repo root).

## How it works

GitHub Pages only hosts static files, so the page uploads GIFs from the browser to a free image host:

- **ImgBB** (links never expire): get a free API key at https://api.imgbb.com/ and paste it into `config.js`.
- **Litterbox** (used when `config.js` has no key): no setup, but links expire after 72 hours.

## Self-hosted version

`server/` has a Node/Express version that stores GIFs itself. See `render.yaml` to deploy it on Render, or run:

```bash
cd server && npm install && BASE_URL=https://your-domain npm start
```
