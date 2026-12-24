import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Skills, TYPE_ORDER } from '@/lib/content/skills';

const json = JSON.parse(
  readFileSync(path.resolve(process.cwd(), 'content/skills.json'), 'utf-8'),
);

describe('content/skills.json', () => {
  it('matches the Skill schema', () => {
    expect(() => Skills.parse(json)).not.toThrow();
  });

  it('has unique slugs', () => {
    const slugs = json.map((s: { slug: string }) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('every skill has a non-empty body and a known type', () => {
    for (const s of json) {
      expect(s.body.trim().length).toBeGreaterThan(0);
      expect(TYPE_ORDER).toContain(s.type);
    }
  });

  it('has something in every type', () => {
    const used = new Set(json.map((s: { type: string }) => s.type));
    expect([...used].sort()).toEqual([...TYPE_ORDER].sort());
  });
});
