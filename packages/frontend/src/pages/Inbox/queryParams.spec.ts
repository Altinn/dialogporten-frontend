import { describe, expect, it } from 'vitest';
import { getSelectedPartyFromQueryParams } from './queryParams.ts';

describe('getSelectedPartyFromQueryParams', () => {
  it('returns the decoded party URN', () => {
    const searchParams = new URLSearchParams('party=urn%3Aaltinn%3Aorganization%3Aidentifier-no%3A123456789');
    expect(getSelectedPartyFromQueryParams(searchParams)).toBe('urn:altinn:organization:identifier-no:123456789');
  });

  it('decodes a party URN that was encoded twice', () => {
    const searchParams = new URLSearchParams('party=urn%253Aaltinn%253Aorganization%253Aidentifier-no%253A123456789');
    expect(getSelectedPartyFromQueryParams(searchParams)).toBe('urn:altinn:organization:identifier-no:123456789');
  });

  it('returns a malformed percent escape as-is instead of throwing', () => {
    const searchParams = new URLSearchParams('party=urn%3Aaltinn%3Aorganization%3Aidentifier-no%nav');
    expect(getSelectedPartyFromQueryParams(searchParams)).toBe('urn:altinn:organization:identifier-no%nav');
  });

  it('returns an empty string when there is no party', () => {
    expect(getSelectedPartyFromQueryParams(new URLSearchParams(''))).toBe('');
  });
});
