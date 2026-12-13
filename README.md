# GIF → Discord link

Upload a GIF, get a direct `https://your-site/abc12345.gif` link. Discord shows direct .gif links as animated embeds.

## Run

```bash
npm install
BASE_URL=https://your-public-domain npm start
```

Environment variables:
- `BASE_URL`: the public URL of the site (Discord has to be able to reach it). Defaults to `http://localhost:3000`.
- `PORT`: default `3000`.
- `UPLOAD_DIR`: where GIFs are stored (default `./uploads`; use a persistent disk on your host).
- `MAX_MB`: max upload size, default `25`.
