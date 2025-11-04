// New file: fetchDogs.js
// Node/browser-compatible helper to fetch dog info from api-ninjas.
// Works in Node (will use node-fetch if global fetch is absent) and in browsers (uses native fetch).
export async function fetchDogs() {
  // Ensure a fetch function exists (Node.js fallback)
  let _fetch = (typeof fetch !== 'undefined') ? fetch : null;
  if (!_fetch) {
    try {
      // dynamic require for Node.js (CJS), but when running as an ES module, user should run with --experimental-fetch or provide global fetch
      // Try to load node-fetch if available
      // eslint-disable-next-line no-undef
      const nodeFetch = await import('node-fetch').then(m => m.default || m);
      _fetch = nodeFetch;
    } catch (err) {
      throw new Error('No fetch implementation available. In Node.js, install node-fetch or use Node 18+ with built-in fetch.');
    }
  }

  const url = 'https://api.api-ninjas.com/v1/animals?name=dog';
  const headers = {
    'X-Api-Key': 'MkM+ReMPQGfz5qw9lwuj1g==eukhYg3wvxVrdIrh',
    'Accept': 'application/json'
  };

  try {
    const res = await _fetch(url, { method: 'GET', headers });
    if (!res.ok) {
      const text = await res.text().catch(()=> '');
      throw new Error(`API error: ${res.status} ${res.statusText} ${text ? (' - ' + text) : ''}`);
    }
    const json = await res.json();
    return json;
  } catch (err) {
    // surface a consistent error message
    throw new Error(`Failed to fetch dog data: ${err.message || err}`);
  }
}