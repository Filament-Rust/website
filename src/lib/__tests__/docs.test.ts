import { filterLines } from '@/lib/docs';

describe('filterLines', () => {
  it('keeps the lines that match the query', () => {
    expect(filterLines('Hello\nRust\npanel', 'rust')).toBe('Rust');
  });

  it('returns the whole document when the query is blank', () => {
    expect(filterLines('Hello\nRust', '  ')).toBe('Hello\nRust');
  });
});
