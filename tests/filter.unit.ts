import { describe, expect, it } from 'vitest';
import { matchesProject } from '../src/lib/filter';

describe('project search', () => {
  const searchable = 'Rookery Go Podman systemd';
  const category = 'Systems & Infrastructure';
  it('matches multiple terms anywhere in the record regardless of case', () => {
    expect(matchesProject(searchable, '  PODMAN    rookery  ', category, category)).toBe(true);
    expect(matchesProject(searchable, 'podman rust', category, '')).toBe(false);
  });
  it('applies the selected category to both empty and matching queries', () => {
    expect(matchesProject(searchable, '', category, '')).toBe(true);
    expect(matchesProject(searchable, 'rookery', category, 'Networking')).toBe(false);
  });
});
