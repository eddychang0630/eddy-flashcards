const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { test } = require('node:test');
const { pathToFileURL } = require('node:url');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

async function loadCatalog() {
  const path = join(__dirname, '..', 'expressions', 'catalog.mjs');
  assert.ok(existsSync(path), 'The speaking expressions catalog must be available');
  return import(pathToFileURL(path).href);
}

test('雖然 compares clause connectors and prepositions with enough detail to use each one', async () => {
  const { selectGroup, entries } = await loadCatalog();
  const { group } = selectGroup('#meaning/concession');
  assert.equal(group.title, '雖然／儘管');
  assert.deepEqual(group.ids.slice(0, 3), ['although', 'though-clause', 'even-though']);
  assert.ok(group.ids.includes('despite') && group.ids.includes('in-spite-of'));
  assert.notEqual(entries.although.role, entries.despite.role);
  assert.notEqual(entries['though-clause'].role, entries['though-end'].role);
  assert.ok(selectGroup('#meaning/contrast').group.ids.includes('though-end'));
});

test('speech goals surface short choices and link back to the same uses under meanings', async () => {
  const { selectGroup, meaningFor } = await loadCatalog();
  const { mode, group } = selectGroup('#purpose/disagree');
  assert.equal(mode, 'purpose');
  assert.deepEqual(group.ids, ['see-your-point', 'that-said', 'though-end']);
  assert.equal(meaningFor('that-said').id, 'contrast');
  assert.ok(selectGroup('#purpose/explain-again').group.ids.includes('what-im-trying-to-say'));
  assert.equal(meaningFor('what-im-trying-to-say').id, 'rephrase');
  assert.ok(selectGroup('#purpose/story').group.ids.includes('as-luck'));
  assert.ok(selectGroup('#purpose/final-point').group.ids.includes('last-but-not-least'));
});

test('every listed use has bilingual definitions, a pattern, and at least two translated examples', async () => {
  const { entries, groups, selectGroup } = await loadCatalog();
  const linked = new Set();
  for (const mode of Object.keys(groups)) {
    const seen = new Set();
    for (const group of groups[mode]) {
      assert.ok(group.ids.length > 0, group.id);
      assert.ok(!seen.has(group.id), group.id);
      seen.add(group.id);
      assert.equal(selectGroup(`#${mode}/${group.id}`).group, group);
      assert.equal(new Set(group.ids).size, group.ids.length);
      for (const id of group.ids) {
        assert.ok(entries[id], id);
        if (mode === 'meaning') linked.add(id);
      }
    }
  }
  assert.deepEqual([...linked].sort(), Object.keys(entries).sort());
  for (const [id, entry] of Object.entries(entries)) {
    for (const field of ['phrase', 'role', 'pattern', 'definition', 'meaning']) {
      assert.ok(entry[field]?.trim(), `${id}: ${field}`);
    }
    assert.ok(entry.examples?.length >= 2, id);
    for (const example of entry.examples) {
      assert.ok(example.en.trim() && example.zh.trim(), id);
    }
  }
});

test('alternatives in a meaning group have distinct English examples and Chinese translations', async () => {
  const { entries, groups } = await loadCatalog();
  const stem = text => text.toLowerCase()
    .replace(/^(?:although|even though|though|despite|in spite of|while|as much as)\s+/u, '')
    .replace(/[^\p{L}\p{N}]/gu, '');
  for (const group of groups.meaning) {
    const examples = group.ids.flatMap(id => entries[id].examples ?? []);
    assert.ok(examples.length >= group.ids.length * 2, group.title);
    assert.equal(new Set(examples.map(example => stem(example.en))).size, examples.length, group.title);
    assert.equal(new Set(examples.map(example => stem(example.zh))).size, examples.length, group.title);
  }
});

test('opening without a selection or with an out-of-date bookmark shows a useful group', async () => {
  const { selectGroup } = await loadCatalog();
  assert.equal(selectGroup('').group.id, 'concession');
  assert.equal(selectGroup('#meaning/missing').group.id, 'concession');
  assert.equal(selectGroup('#purpose/missing').group.id, 'opinion');
});

test('the installed vocabulary App opens the cached guide and catalog offline', async () => {
  const scope = 'https://example.test/eddy-flashcards/';
  const shell = new Response('vocabulary home');
  const guide = new Response('expression guide');
  const catalog = new Response('bilingual catalog');
  const available = new Map([
    ['./index.html', shell],
    ['./expressions/', guide],
    [scope + 'expressions/catalog.mjs', catalog],
  ]);
  const hooks = {};
  const precached = [];
  const worker = readFileSync(join(__dirname, '..', 'sw.js'), 'utf8');
  runInNewContext(worker, {
    self: {
      registration: { scope },
      location: new URL(scope),
      addEventListener: (name, listener) => { hooks[name] = listener; },
      skipWaiting() {},
    },
    caches: {
      open: async () => ({
        match: key => available.get(typeof key === 'string' ? key : key.url),
        addAll: async urls => { precached.push(...urls); },
      }),
    },
    fetch: async () => { throw new TypeError('Offline'); },
    URL, Response,
  });
  let installation;
  hooks.install({ waitUntil: result => { installation = result; } });
  await installation;
  function request(path, mode) {
    let response;
    hooks.fetch({
      request: { url: scope + path, method: 'GET', mode },
      respondWith: result => { response = result; },
    });
    return response;
  }
  const redirect = await request('expressions?from=home', 'navigate');
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('Location'), scope + 'expressions/?from=home');
  assert.equal(await (await request('expressions/?from=home', 'navigate')).text(), 'expression guide');
  assert.equal(await (await request('expressions/catalog.mjs', 'cors')).text(), 'bilingual catalog');
  for (const path of [
    'expressions/', 'expressions/catalog.mjs', 'expressions/browse.mjs',
    'expressions/style.css', 'expressions/audio-paths.mjs', 'expressions/playback.mjs',
  ]) {
    assert.ok(precached.includes('./' + path), path);
  }
});
