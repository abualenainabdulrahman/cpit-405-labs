import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom';
import './style.css';

async function getJson(path, signal) {
  const response = await fetch(path, { signal });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function Search({ results, setResults }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function search(event) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError('');
    setResults(null);
    try {
      const params = new URLSearchParams({ query: query.trim() });
      const data = await getJson('/api/recipes?' + params);
      setResults(data.results);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return <><h1>Recipe Finder</h1><form onSubmit={search}>
    <label>Search recipes<input value={query} required maxLength={120} placeholder="Try lemon pasta" onChange={e => setQuery(e.target.value)} /></label>
    <button disabled={loading}>{loading ? 'Searching…' : 'Search'}</button>
  </form>
  {error && <p role="alert">{error}</p>}
  {results?.length === 0 && <p role="status">No recipes found.</p>}
  <ul className="grid">{results?.map(recipe => <li key={recipe.id}><Link to={'/recipe/' + recipe.id}>
    {recipe.image && <img src={recipe.image} alt="" loading="lazy" />}{recipe.title}</Link></li>)}</ul></>;
}

function Recipe() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    setRecipe(null);
    setError('');
    getJson('/api/recipes/' + encodeURIComponent(id), controller.signal)
      .then(setRecipe)
      .catch(error => { if (!controller.signal.aborted) setError(error.message); });
    return () => controller.abort();
  }, [id]);

  if (error) return <p role="alert">{error}</p>;
  if (!recipe) return <p role="status">Loading recipe…</p>;
  const steps = (recipe.analyzedInstructions || []).flatMap(section => section.steps || []);
  return <article><Link to="/">Back to search</Link><h1>{recipe.title}</h1>
    {recipe.image && <img src={recipe.image} alt={recipe.title} />}
    <h2>Ingredients</h2><ul>{recipe.extendedIngredients?.map((item, index) => <li key={index}>{item.original}</li>)}</ul>
    <h2>Instructions</h2>
    {steps.length ? <ol>{steps.map((item, index) => <li key={index}>{item.step}</li>)}</ol> :
      <p>{recipe.instructions ? new DOMParser().parseFromString(recipe.instructions, 'text/html').body.textContent : 'Instructions are unavailable.'}</p>}
    {recipe.sourceUrl?.startsWith('https://') && <p><a href={recipe.sourceUrl}>Original recipe</a></p>}
  </article>;
}

function App() {
  const [results, setResults] = useState(null);
  return <BrowserRouter><header><Link to="/">Recipe Finder</Link></header><main><Routes>
    <Route index element={<Search results={results} setResults={setResults} />} />
    <Route path="/recipe/:id" element={<Recipe />} />
    <Route path="*" element={<p>Page not found. <Link to="/">Return to search</Link></p>} />
  </Routes></main></BrowserRouter>;
}

createRoot(document.getElementById('root')).render(<App />);
