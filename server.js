const express = require('express');
const multer = require('multer');
const { nanoid } = require('nanoid');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
// Public URL of this site, e.g. https://gifs.example.com (needed so Discord can fetch it)
const BASE_URL = (process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL || `http://localhost:${PORT}`).replace(/\/$/, '');
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, 'uploads');
const MAX_MB = Number(process.env.MAX_MB || 25);

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (req, file, cb) => cb(null, nanoid(8) + '.gif'),
  }),
  limits: { fileSize: MAX_MB * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    file.mimetype === 'image/gif' ? cb(null, true) : cb(new Error('Only GIF files are allowed')),
});

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

// Raw gif file — Discord embeds a direct .gif link and animates it
app.get('/:id.gif', (req, res) => {
  const id = req.params.id;
  if (!/^[\w-]{8}$/.test(id)) return res.sendStatus(404);
  const file = path.join(UPLOAD_DIR, id + '.gif');
  if (!fs.existsSync(file)) return res.sendStatus(404);
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  res.type('image/gif').sendFile(file);
});

app.post('/upload', (req, res) => {
  upload.single('gif')(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    // Check GIF magic bytes so renamed files are rejected
    const fd = fs.openSync(req.file.path, 'r');
    const head = Buffer.alloc(6);
    fs.readSync(fd, head, 0, 6, 0);
    fs.closeSync(fd);
    if (!/^GIF8[79]a$/.test(head.toString('latin1'))) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'That file is not a real GIF' });
    }

    const id = path.basename(req.file.filename, '.gif');
    res.json({ url: `${BASE_URL}/${id}.gif` });
  });
});

app.listen(PORT, () => console.log(`GIF embed running at ${BASE_URL}`));
