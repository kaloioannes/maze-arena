import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readRoster } from '../src/share.ts';

test('shared focus preserves roster order', () => {
  assert.deepEqual(readRoster(new URLSearchParams('a=astar,bfs,dfs&focus=bfs')), {
    selected: ['astar', 'bfs', 'dfs'], focus: 'bfs'
  });
});

test('legacy links focus the first valid choice', () => {
  assert.equal(readRoster(new URLSearchParams('a=unknown,dfs,bfs')).focus, 'dfs');
  assert.equal(readRoster(new URLSearchParams('a=unknown')).focus, 'astar');
});

test('focus cannot select a fifth algorithm or a missing entry', () => {
  assert.deepEqual(readRoster(new URLSearchParams('a=bfs,bfs,dfs,astar,left,right&focus=right')), {
    selected: ['bfs', 'dfs', 'astar', 'left'], focus: 'bfs'
  });
});
