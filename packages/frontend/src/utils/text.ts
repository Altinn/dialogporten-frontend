export const containsLetters = (value: string): boolean => /\p{L}/u.test(value);

export const containsDigits = (value: string): boolean => /\p{N}/u.test(value);

export const countWords = (value: string): number =>
  value.split(/\s+/).filter((word) => containsLetters(word) || containsDigits(word)).length;
