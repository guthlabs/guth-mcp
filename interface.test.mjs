import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {describeTool} from './src/describe-tool.mjs';

const catalog = JSON.parse(readFileSync(new URL('./src/input-schemas.json', import.meta.url)));
test('each public input has a description and the catalog is stable', () => {
  assert.equal(catalog.length, 33);
  assert.equal(new Set(catalog.map(t => t.name)).size, catalog.length);
  for (const t of catalog) {
    for (const [key, field] of Object.entries(t.inputSchema.properties ?? {})) {
      assert.ok(field.description?.trim(), t.name + '.' + key);
    }
    assert.equal(describeTool(t), t);
  }
});

test('document missing arguments without mutating the source or changing constraints', () => {
  let restored = 0;
  for (const t of catalog) {
    const copy = structuredClone(t);
    for (const prop of Object.values(copy.inputSchema.properties ?? {})) delete prop.description;
    const before = structuredClone(copy);
    const result = describeTool(copy);
    assert.deepEqual(copy, before);
    for (const [key, field] of Object.entries(result.inputSchema.properties ?? {})) {
      if (field.description) {
        assert.equal(field.description, t.inputSchema.properties[key].description);
        before.inputSchema.properties[key].description = field.description;
        restored++;
      }
    }
    assert.deepEqual(result, before);
  }
  assert.equal(restored, 26);
});

test('no extra arguments, no replacement of publisher descriptions', () => {
  const partial = {name:'list_guides',inputSchema:{properties:{offset:{description:'First row'}}}};
  assert.equal(describeTool(partial), partial);
  for (const name of ['other', 'constructor', 'toString']) {
    const unknown = {...partial,name};
    assert.equal(describeTool(unknown), unknown);
  }
});
