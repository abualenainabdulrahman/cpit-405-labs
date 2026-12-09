import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './style.css';

function Shrinker() {
  const [url, setUrl] = useState('');
  const [alias, setAlias] = useState('');
  const [result, setResult] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function shorten(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setResult('');
    try {
      const response = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, alias })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setResult(new URL(data.path, window.location.origin).href);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <><h1>Link Shrinker</h1><p>Turn a long URL into a link you can share.</p>
    <form onSubmit={shorten}>
      <label>Destination URL<input type="url" placeholder="https://example.com/article" required value={url} onChange={e => setUrl(e.target.value)} /></label>
      <label>Custom alias (optional)<input placeholder="my-article" maxLength={40} value={alias} onChange={e => setAlias(e.target.value)} /></label>
      <button disabled={busy}>{busy ? 'Creating…' : 'Create short link'}</button>
    </form>
    {result && <p className="result" role="status"><a href={result} target="_blank" rel="noreferrer">{result}</a>{' '}
      <button onClick={async () => {
        try { await navigator.clipboard.writeText(result); setMessage('Copied.'); }
        catch { setMessage('Select and copy the link manually.'); }
      }}>Copy</button></p>}
    <p aria-live="polite">{message}</p>
  </>;
}

function About() {
  return <><h1>About us</h1><p>Link Shrinker is a CPIT 405 React lab. Each short link uses a generated or custom alias and redirects to its original URL.</p><Link to="/">Create a short link</Link></>;
}

createRoot(document.getElementById('root')).render(<BrowserRouter>
  <header><Link to="/">Link Shrinker</Link><Link to="/about">About us</Link></header>
  <main><Routes><Route index element={<Shrinker />} /><Route path="/about" element={<About />} /><Route path="*" element={<p>Page not found. <Link to="/">Return home</Link></p>} /></Routes></main>
</BrowserRouter>);
