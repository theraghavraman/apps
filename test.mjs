// node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { sort, newest, slim, ways } from './latest.mjs';

const rel = (tag, date, ...files) => ({ tag, date, files: files.map((f) => [f, 5e7]) });
const names = (r) => Object.fromEntries(Object.entries(newest('x', r).files).map(([k, f]) => [k, decodeURIComponent(f.url.split('/').pop())]));

test('picks the usual file for each system', () => {
  assert.deepEqual(names([rel('v2.0.0', '2027-01-01', 'A-android-x86_64.apk', 'A-android-armeabi-v7a.apk', 'A-android-arm64-v8a.apk', 'A-macOS.zip', 'A-macOS.dmg', 'A-windows-x64.zip', 'A-windows-x64-setup.exe', 'A-linux-x86_64.tar.gz', 'A_amd64.deb')]),
    { android: 'A-android-arm64-v8a.apk', mac: 'A-macOS.dmg', windows: 'A-windows-x64-setup.exe', linux: 'A_amd64.deb' });
});
test('prefers an ordinary PC over ARM, and keeps both kinds of Mac', () => {
  assert.deepEqual(names([rel('v2', '2027-01-01', 'a-windows-arm64.msi', 'a-windows-x64.msi', 'a-linux-aarch64.AppImage', 'a-linux-x86_64.AppImage', 'a-mac-x64.dmg', 'a-mac-arm64.dmg')]),
    { windows: 'a-windows-x64.msi', linux: 'a-linux-x86_64.AppImage', mac: 'a-mac-arm64.dmg', macintel: 'a-mac-x64.dmg' });
});
test('leaves out checksums, sources, extensions and command-line tools', () => {
  for (const f of ['SHA256SUMS', 'a.dmg.sha256', 'a.AppImage.zsync', 'a-complete-source.tar.gz', 'a-1.0-source.zip', 'a-capture-extension-0.1.0.zip', 'a-cli-0.1.2-macos-universal.zip', 'a-web-0.1.2.zip', 'provenance-macos.json', 'a-py3-none-any.whl']) assert.equal(sort(f), null, f);
});
test('a release that is still uploading keeps the older file for the rest', () => {
  const got = newest('x', [rel('v1.8.0', '2027-01-02', 'a.apk'), rel('v1.7.2', '2027-01-01', 'a.apk', 'a.dmg')]);
  assert.equal(got.version, '1.8.0');
  assert.equal(got.files.android.version, '1.8.0');
  assert.equal(got.files.mac.version, '1.7.2');
  assert.match(ways({}, got).mac.note, /version 1\.7\.2/);
});
test('a newer release without an app in it is not taken for the app', () => {
  assert.equal(newest('riya', [rel('engine-source-v20', '2027-02-01', 'engine-complete-source.tar.gz'), rel('app-v1.3.0', '2027-01-01', 'Riya.apk')]).version, '1.3.0');
});
test('drafts and test versions stay out, and the newest comes first', () => {
  const r = (tag_name, published_at, o) => ({ tag_name, published_at, draft: false, prerelease: false, assets: [], ...o });
  assert.deepEqual(slim([r('v1', '2027-01-01'), r('v3-rc.1', null, { prerelease: true }), r('v2', '2027-02-01'), r('v4', null, { draft: true })]).map((x) => x.tag), ['v2', 'v1']);
});
