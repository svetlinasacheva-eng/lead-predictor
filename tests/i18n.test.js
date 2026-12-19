import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { translations } from '../js/i18n.js';

test('both languages have the same texts', () => {
  assert.deepEqual(Object.keys(translations.bg), Object.keys(translations.en));
});

test('every data-i18n key in the page is translated', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const [, key] of html.matchAll(/data-i18n="(\w+)"/g)) {
    assert.ok(key in translations.en, `missing translation: ${key}`);
  }
});
