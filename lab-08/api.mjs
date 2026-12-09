import { existsSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { normalizeUrl, normalizeSlug } from './links.mjs';

const dataFile = process.env.LINKS_FILE || 'links.json';
const links = new Map(existsSync(dataFile) ? JSON.parse(readFileSync(dataFile, 'utf8')) : []);

export function registerRoutes(app) {
  app.post('/api/links', (req, res) => {
    const { url, alias = '' } = req.body || {};
    if (typeof url !== 'string' || typeof alias !== 'string') {
      return res.status(400).json({ error: 'Enter a URL and an optional alias.' });
    }
    let destination, slug;
    try {
      destination = normalizeUrl(url);
      slug = normalizeSlug(alias);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
    if (slug && links.has(slug)) return res.status(409).json({ error: 'That alias is already taken.' });
    while (!slug || links.has(slug)) slug = randomBytes(4).toString('hex');
    try {
      writeFileSync(dataFile + '.tmp', JSON.stringify([...links, [slug, destination]]));
      renameSync(dataFile + '.tmp', dataFile);
    } catch {
      return res.status(500).json({ error: 'Could not save the link.' });
    }
    links.set(slug, destination);
    res.status(201).json({ path: '/s/' + slug });
  });

  app.get('/s/:slug', (req, res) => {
    const url = links.get(req.params.slug);
    if (!url) return res.status(404).type('text').send('Short link not found.');
    res.redirect(url);
  });
}
