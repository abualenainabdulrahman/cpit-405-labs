async function spoonacular(path, params, res) {
  const key = process.env.SPOONACULAR_API_KEY;
  if (!key) return res.status(503).json({ error: 'Configure SPOONACULAR_API_KEY on the server to search recipes.' });
  const url = new URL('https://api.spoonacular.com/recipes/' + path);
  url.search = new URLSearchParams({ ...params, apiKey: key });
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) {
      const messages = { 401: 'Spoonacular rejected the API key.', 402: 'Spoonacular quota exhausted.', 404: 'Recipe not found.', 429: 'Spoonacular rate limit reached.' };
      return res.status(response.status).json({ error: messages[response.status] || 'Spoonacular could not complete the request.' });
    }
    res.json(await response.json());
  } catch {
    res.status(502).json({ error: 'Unable to connect to Spoonacular.' });
  }
}

export function registerRoutes(app) {
  app.get('/api/recipes', (req, res) => {
    const query = typeof req.query.query === 'string' ? req.query.query.trim() : '';
    if (!query || query.length > 120) return res.status(400).json({ error: 'Enter a search term of up to 120 characters.' });
    return spoonacular('complexSearch', { query, number: 12 }, res);
  });

  app.get('/api/recipes/:id', (req, res) => {
    if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: 'Invalid recipe ID.' });
    return spoonacular(req.params.id + '/information', {}, res);
  });
}
