const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Fetches portfolio payload from the Python FastAPI backend when VITE_USE_API
 * or VITE_API_URL is enabled; returns null silently on static deployments.
 */
export async function fetchPortfolioSnapshot() {
  if (!API_BASE && import.meta.env.VITE_USE_API !== 'true') {
    return null;
  }

  try {
    const response = await fetch(`${API_BASE}/api/portfolio`, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
