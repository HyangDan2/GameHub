export function normalizeRepository(value) {
  const url = new URL(value);
  return `${url.hostname.toLowerCase()}${url.pathname.replace(/\/+$/, '').replace(/\.git$/i, '').toLowerCase()}`;
}

export function visibleGames(catalog) {
  return catalog.games.filter(game => game.status !== 'draft').sort((a, b) => a.sortOrder - b.sortOrder || a.id.localeCompare(b.id));
}

export function safePlayUrl(value) {
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password; }
  catch { return false; }
}

// The catalog keeps public addresses. Sibling pages are linked relative to this
// hub, so the same build works on every host with the same folder names.
export function playHref(value) {
  return value.replace(/^https:\/\/hyangdan2\.github\.io\//, '../');
}
