const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { existsSync, statSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { pathToFileURL } = require('node:url');

const root = join(__dirname, '..');

function load(name) {
  const path = join(root, 'expressions', name);
  assert.ok(existsSync(path), 'Missing guide resource: ' + name);
  return import(pathToFileURL(path).href);
}

test('every guide entry and every example resolve to their own pronunciation clips', async () => {
  const { entries } = await load('catalog.mjs');
  const { audioPaths } = await load('audio-paths.mjs');
  assert.deepEqual(Object.keys(audioPaths).sort(), Object.keys(entries).sort());
  for (const [id, paths] of Object.entries(audioPaths)) {
    assert.ok(paths.examples?.length >= 2, id);
    assert.equal(paths.examples.length, entries[id].examples.length, id);
    for (const [index, example] of entries[id].examples.entries()) {
      const hash = createHash('sha256').update('am_puck\0' + example.en.trim()).digest('hex').slice(0, 20);
      assert.equal(paths.examples[index], 'audio/' + hash + '.mp3', id);
    }
    for (const path of [paths.phrase, ...paths.examples]) {
      assert.match(path, /^audio\/[0-9a-f]{20}\.mp3$/);
      assert.ok(statSync(join(root, path)).size > 0, id);
    }
  }
  assert.equal(audioPaths['as-luck'].phrase, 'audio/485ce7734c22c76f110c.mp3');
  assert.equal(audioPaths['last-but-not-least'].examples[0], 'audio/c619e8555f0182238920.mp3');
  assert.equal(audioPaths['though-clause'].phrase, audioPaths['though-end'].phrase);
});

class TestButton {
  setAttribute(name, value) {
    this[name] = value;
  }

  get playing() {
    return this['aria-pressed'] === 'true';
  }
}

async function player(navigator = {}) {
  const { createPlayback } = await load('playback.mjs');
  const clips = [];
  const errors = [];
  class TestAudio {
    constructor(source) {
      this.source = source;
      clips.push(this);
    }
    play() {
      return new Promise((resolve, reject) => { this.reject = reject; });
    }
    pause() {
      this.paused = true;
    }
  }
  const playback = createPlayback({ Audio: TestAudio, navigator, reportError: message => errors.push(message) });
  return { playback, clips, errors };
}

test('switching from a phrase to an example stops the old clip and ignores its late failure', async () => {
  const { playback, clips, errors } = await player();
  const phrase = new TestButton();
  const example = new TestButton();
  playback.toggle(phrase, 'phrase.mp3');
  assert.ok(phrase.playing);
  playback.toggle(example, 'example.mp3');
  assert.ok(clips[0].paused);
  assert.equal(phrase.playing, false);
  assert.ok(example.playing);
  clips[0].reject(new Error('Previous playback interrupted'));
  await Promise.resolve();
  assert.ok(example.playing);
  assert.ok(!errors.at(-1));
  clips[1].onended();
  assert.equal(example.playing, false);
});

test('a tap requests iOS media playback and a second tap stops the same clip', async () => {
  const navigator = { userAgent: 'iPhone', audioSession: { type: 'auto' } };
  const { playback, clips } = await player(navigator);
  const phrase = new TestButton();
  assert.equal(navigator.audioSession.type, 'auto');
  playback.toggle(phrase, 'phrase.mp3');
  assert.equal(navigator.audioSession.type, 'playback');
  playback.toggle(phrase, 'phrase.mp3');
  assert.equal(clips.length, 1);
  assert.ok(clips[0].paused);
  assert.equal(phrase.playing, false);
});

test('a missing clip resets the button and reports the playback error', async () => {
  const { playback, clips, errors } = await player();
  const example = new TestButton();
  playback.toggle(example, 'example.mp3');
  clips[0].onerror();
  assert.equal(example.playing, false);
  assert.ok(errors.at(-1));
  playback.stop();
  assert.equal(errors.at(-1), '');
});
