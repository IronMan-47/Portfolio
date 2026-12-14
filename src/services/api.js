const API_BASE = import.meta.env.VITE_API_URL || '';

function isApiEnabled() {
  if (import.meta.env.VITE_USE_API === 'false') {
    return false;
  }
  return (
    Boolean(API_BASE) ||
    import.meta.env.VITE_USE_API === 'true' ||
    import.meta.env.VITE_VERCEL_BUILD === 'true'
  );
}

/**
 * Fetches portfolio payload from the Python FastAPI backend (/api/portfolio) on
 * Vercel Services builds or when VITE_USE_API / VITE_API_URL is configured;
 * returns null silently on static-only hosts.
 */
export async function fetchPortfolioSnapshot() {
  if (!isApiEnabled()) {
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
