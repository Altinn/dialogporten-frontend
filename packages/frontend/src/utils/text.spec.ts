import { describe, expect, it } from 'vitest';
import { containsDigits, containsLetters, countWords } from './text.ts';

describe('containsLetters', () => {
  it('returns true when the value has a letter in any alphabet', () => {
    expect(containsLetters('abc')).toBe(true);
    expect(containsLetters('Ærø')).toBe(true);
    expect(containsLetters('123 a')).toBe(true);
  });

  it('returns false when the value has no letters', () => {
    expect(containsLetters('123')).toBe(false);
    expect(containsLetters('- " ')).toBe(false);
  });
});

describe('containsDigits', () => {
  it('returns true when the value has a digit', () => {
    expect(containsDigits('123')).toBe(true);
    expect(containsDigits('sak 1')).toBe(true);
  });

  it('returns false when the value has no digits', () => {
    expect(containsDigits('abc')).toBe(false);
    expect(containsDigits('- " ')).toBe(false);
  });
});

describe('countWords', () => {
  it('counts words separated by any amount of whitespace', () => {
    expect(countWords('melding')).toBe(1);
    expect(countWords('  melding   om\tvedtak ')).toBe(3);
  });

  it('only counts words with a letter or digit', () => {
    expect(countWords('"melding om vedtak"')).toBe(3);
    expect(countWords('" melding "')).toBe(1);
    expect(countWords('abc --- 123')).toBe(2);
  });

  it('returns 0 when there are no words', () => {
    expect(countWords('')).toBe(0);
    expect(countWords('   ')).toBe(0);
    expect(countWords('" - "')).toBe(0);
  });
});
