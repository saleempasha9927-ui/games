// Thin LocalStorage wrapper. Every key is prefixed "av:" to avoid clashes.
export const load = (k, fallback) => { try { const v = localStorage.getItem('av:' + k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
export const save = (k, v) => { try { localStorage.setItem('av:' + k, JSON.stringify(v)); } catch { /* storage full/blocked */ } };
export const getScores = () => load('scores', {});
export const getFavorites = () => load('favs', []);
export const toggleFavorite = (id) => { const f = getFavorites(); const n = f.includes(id) ? f.filter((x) => x !== id) : [...f, id]; save('favs', n); return n; };
export const addRecent = (id) => save('recent', [id, ...load('recent', []).filter((x) => x !== id)].slice(0, 6));
export const getRecent = () => load('recent', []);
