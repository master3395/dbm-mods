'use strict';

const assert = require('assert');
const path = require('path');

function versionParts(version) {
  return String(version)
    .split('.')
    .map((part) => Number.parseInt(part, 10) || 0);
}

function gte(version, minimum) {
  const a = versionParts(version);
  const b = versionParts(minimum);
  for (let i = 0; i < 3; i += 1) {
    if (a[i] > b[i]) return true;
    if (a[i] < b[i]) return false;
  }
  return true;
}

function run() {
  const sanitizeHtml = require('sanitize-html');
  const dirty = '<p>Hello <script>alert(1)</script><a href="javascript:alert(1)">x</a></p>';
  const clean = sanitizeHtml(dirty, {
    allowedTags: ['p', 'a'],
    allowedAttributes: { a: ['href'] },
  });

  assert.ok(clean.includes('Hello'), 'safe text should remain');
  assert.ok(!clean.toLowerCase().includes('<script'), 'script tags must be stripped');
  assert.ok(!/javascript:/i.test(clean), 'javascript: URLs must be stripped');

  const root = path.join(__dirname, '..', 'node_modules');
  const sanitizeVersion = require(path.join(root, 'sanitize-html', 'package.json')).version;
  const htmlparserVersion = require(path.join(root, 'htmlparser2', 'package.json')).version;
  const domutilsVersion = require(path.join(root, 'domutils', 'package.json')).version;

  assert.ok(gte(sanitizeVersion, '2.19.0'), `sanitize-html must be >= 2.19.0, got ${sanitizeVersion}`);
  assert.ok(gte(htmlparserVersion, '12.0.0'), `htmlparser2 must be >= 12.0.0, got ${htmlparserVersion}`);
  assert.ok(gte(domutilsVersion, '4.1.0'), `domutils must be >= 4.1.0, got ${domutilsVersion}`);

  console.log('sanitize-html smoke ok');
  console.log('sanitize-html', sanitizeVersion);
  console.log('htmlparser2', htmlparserVersion);
  console.log('domutils', domutilsVersion);
}

try {
  run();
} catch (error) {
  console.error(error && error.stack ? error.stack : error);
  process.exit(1);
}
