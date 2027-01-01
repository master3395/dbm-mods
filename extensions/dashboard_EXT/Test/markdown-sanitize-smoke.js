'use strict';

const assert = require('assert');

function run() {
  const markedExport = require('marked');
  const marked =
    typeof markedExport === 'function' ? markedExport : markedExport?.marked || markedExport?.parse || markedExport;
  const sanitizeHtml = require('sanitize-html');

  if (typeof marked.setOptions === 'function') {
    marked.setOptions({ breaks: true, gfm: true });
  }

  const markedParser =
    typeof marked === 'function'
      ? marked
      : marked && typeof marked.parse === 'function'
        ? marked.parse.bind(marked)
        : null;

  assert.ok(markedParser, 'marked parser must load from CommonJS');

  const rawHtml = markedParser('**Hello** <script>alert(1)</script> [x](javascript:alert(1))');
  const clean = sanitizeHtml(rawHtml, {
    allowedTags: ['p', 'br', 'strong', 'em', 'a'],
    allowedAttributes: { a: ['href', 'title', 'target', 'rel'] },
  });

  assert.ok(clean.includes('Hello'), 'markdown text should remain');
  assert.ok(!clean.toLowerCase().includes('<script'), 'script tags must be stripped');
  assert.ok(!/javascript:/i.test(clean), 'javascript: URLs must be stripped');

  console.log('markdown sanitize smoke ok');
}

try {
  run();
} catch (error) {
  console.error(error && error.stack ? error.stack : error);
  process.exit(1);
}
