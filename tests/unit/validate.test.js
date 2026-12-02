const { validateBooking } = require('../../src/validate');
const now = new Date('2026-12-01T10:00:00Z'); // a fixed "now" so results are the same every day

describe('validateBooking', () => {
  test('accepts a valid booking', () => {
    expect(validateBooking({ name: 'Akhila', date: '2026-12-05T10:00:00Z' }, now)).toEqual([]);
  });
  test('rejects empty name', () => {
    expect(validateBooking({ name: '', date: '2026-12-05T10:00:00Z' }, now)).toContain('Name is required');
  });
  test('rejects spaces-only name', () => {
    expect(validateBooking({ name: '   ', date: '2026-12-05T10:00:00Z' }, now)).toContain('Name is required');
  });
  test('rejects name longer than 50 characters', () => {
    expect(validateBooking({ name: 'a'.repeat(51), date: '2026-12-05T10:00:00Z' }, now))
      .toContain('Name must be 50 characters or less');
  });
  test('accepts name of exactly 50 characters (boundary)', () => {
    expect(validateBooking({ name: 'a'.repeat(50), date: '2026-12-05T10:00:00Z' }, now)).toEqual([]);
  });
  test('rejects missing date', () => {
    expect(validateBooking({ name: 'Akhila' }, now)).toContain('Date is required');
  });
  test('rejects invalid date text', () => {
    expect(validateBooking({ name: 'Akhila', date: 'not-a-date' }, now)).toContain('Date is not valid');
  });
  test('rejects a date in the past', () => {
    expect(validateBooking({ name: 'Akhila', date: '2026-11-30T10:00:00Z' }, now)).toContain('Date must be in the future');
  });
  test('rejects exactly "now" (boundary)', () => {
    expect(validateBooking({ name: 'Akhila', date: now.toISOString() }, now)).toContain('Date must be in the future');
  });
  test('returns all errors together', () => {
    expect(validateBooking({}, now)).toHaveLength(2);
  });
});