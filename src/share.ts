import { algorithms } from './catalog.ts';

export function readRoster(params: URLSearchParams) {
  const ids = (params.get('a') ?? '').split(',');
  const known = ids.filter(id => algorithms.some(a => a.id === id));
  const selected = [...new Set(known)].slice(0, 4);
  if (!selected.length) selected.push('astar', 'bfs', 'dfs');

  const focus = params.get('focus');
  return { selected, focus: focus && selected.includes(focus) ? focus : selected[0] };
}
