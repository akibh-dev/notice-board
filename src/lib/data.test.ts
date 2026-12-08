import { expect, test } from 'vitest';
import { daysLeft, noticeFields, titleField } from './data';

test('daysLeft', () => {
  const today = new Date('2026-10-23T00:00:00Z');
  expect(daysLeft('2026-10-30', today)).toBe(7);
  expect(daysLeft('2026-10-20', today)).toBeLessThan(0);
  expect(daysLeft(undefined, today)).toBeUndefined();
});

test('titleField', () => {
  expect(titleField('Assistant Director (ICT), Bangladesh Bank')).toBe('cse');
  expect(titleField('Assistant Programmer')).toBe('cse');
  expect(titleField('Maintenance Engineer (Grade-6)')).toBe('cse');
  expect(titleField('Head of IT')).toBe('cse');
  expect(titleField('Make it count')).toBe('general');
  expect(titleField('Sub-Assistant Engineer (Electrical)')).toBe('eee');
  expect(titleField('Assistant Engineer (Civil)')).toBe('civil');
  expect(titleField('Civil Surgeon Office Rajshahi')).toBe('general');
  expect(titleField('Assistant Director (Eng-Mechanical)')).toBe('mechanical');
  expect(titleField('Office Assistant cum Computer Typist')).toBe('general');
});

test('noticeFields prefers job titles over the notice title', () => {
  expect(noticeFields({ title: 'Civil Surgeon Office', jobTitles: ['Assistant Programmer', 'Driver', 'Driver'] })).toEqual(['cse', 'general']);
  expect(noticeFields({ title: 'Viva for Assistant Engineer (Civil)' })).toEqual(['civil']);
});
