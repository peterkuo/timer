import { homeFiles } from '../tools/home.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = file => readFileSync(file,'utf8').replaceAll('\r\n','\n');

test('all localized install files match the directory and are cached', () => {
  const worker = read('sw.js');
  for (const [file, contents] of Object.entries(homeFiles())) {
    assert.equal(read(file), contents, file);
    assert.ok(worker.includes("'./" + file + "'"), file);
  }
});
