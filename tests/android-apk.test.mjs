import test from 'node:test';
import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import { renderSettings } from '../js/views/home.js';
import { defaultState } from '../js/store.js';

test('settings offers the Android APK download and the APK ships with the site', async () => {
  const html = renderSettings(defaultState());
  assert.ok(html.includes('href="android/DarfinTuntas.apk"'), 'APK download link missing');
  assert.ok(html.includes('Unduh APK Android'), 'APK download label missing');
  const info = await stat(new URL('../android/DarfinTuntas.apk', import.meta.url));
  assert.ok(info.isFile() && info.size > 10000, 'APK artifact is missing or empty');
});
