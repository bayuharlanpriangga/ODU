import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyOtpChunk,
  clampOriasNumber,
  filterComboboxOptions,
  formatOriasNumberDisplay,
  formatUploadFileSize,
  matchesFileAccept,
  sanitizeOtpCode,
} from '../../../lib/utils/Forms/forms.ts';

test('filterComboboxOptions filters across label, value, and description case-insensitively', () => {
  const opts = [
    { value: 'astrology', label: 'Astrologi', description: 'Peta langit & planet' },
    { value: 'tarot', label: 'Tarot', description: '78 kartu arkana' },
    { value: 'bazi', label: 'BaZi', description: 'Empat pilar takdir' },
  ];

  assert.equal(filterComboboxOptions(opts, '').length, 3);
  assert.equal(filterComboboxOptions(opts, 'TAROT').length, 1);
  assert.equal(filterComboboxOptions(opts, 'pilar')[0].value, 'bazi');
  assert.equal(filterComboboxOptions(opts, 'tidak-ada').length, 0);
});

test('formatUploadFileSize and matchesFileAccept format sizes and validate accept patterns', () => {
  assert.equal(formatUploadFileSize(0), '0 B');
  assert.equal(formatUploadFileSize(512), '512 B');
  assert.equal(formatUploadFileSize(2048), '2 KB');
  assert.equal(formatUploadFileSize(1.5 * 1024 * 1024), '1.5 MB');

  assert.equal(matchesFileAccept('avatar.png', 'image/png', 'image/*'), true);
  assert.equal(matchesFileAccept('doc.pdf', 'application/pdf', 'image/*,.pdf'), true);
  assert.equal(matchesFileAccept('script.exe', 'application/octet-stream', 'image/*,.pdf'), false);
});

test('sanitizeOtpCode and applyOtpChunk handle numeric, alphanumeric, and paste chunks cleanly', () => {
  assert.equal(sanitizeOtpCode('12-34 5678', 6), '123456');
  assert.equal(sanitizeOtpCode('ab-9x!', 4, true), 'AB9X');
  assert.equal(applyOtpChunk('12', 2, '3456', 6), '123456');
  assert.equal(applyOtpChunk('123456', 0, '98', 6), '983456');
});

test('clampOriasNumber and formatOriasNumberDisplay handle bounds, precision, currency, and percent', () => {
  assert.equal(clampOriasNumber(120, 0, 100), 100);
  assert.equal(clampOriasNumber(-5, 0, 100), 0);
  assert.equal(clampOriasNumber(3.14159, 0, 10, 2), 3.14);

  assert.equal(
    formatOriasNumberDisplay(150000, { format: 'currency', currencySymbol: 'Rp', locale: 'id-ID' }),
    'Rp 150.000'
  );
  assert.equal(
    formatOriasNumberDisplay(75, { format: 'percent', locale: 'id-ID' }),
    '75%'
  );
});
