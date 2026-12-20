import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'

const read = name => readFileSync(new URL('../'+name, import.meta.url),'utf8')
const window = {}
runInNewContext(read('public/integrations/catalog.js'), {window})
const rows = window.ekzaGallery
const byKey = new Map(JSON.parse(read('catalog/manifest.json')).items.map(item => [item.key,item]))

test('every integration has one library entry, a creator and a published model', () => {
  assert.equal(rows.length,459)
  assert.equal(new Set(rows.map(item => item.key)).size,byKey.size)
  assert.equal(new Set(rows.map(item => item.model)).size,rows.length)
  for (const row of rows) {
    const source = byKey.get(row.key)
    assert.equal(row.id,source.id)
    assert.equal(row.name,source.name)
    assert.ok(row.author.trim())
    assert.equal(row.author,source.author)
    assert.equal(source.license,'CC0')
    assert.equal(source.previewCid,row.thumb)
    assert.ok(row.bytes>0)
    assert.match(row.model,/^https:\/\/(?:registry\.ekza\.io|ekza\.mypinata\.cloud)\//)
  }
})
test('OMOBA distinguishes game assets from approvals', () => {
  assert.equal(rows.filter(item=>item.omoba).length,16)
  assert.equal(rows.filter(item=>item.omoba==='bundled').length,15)
  assert.equal(rows.find(item=>item.omoba==='approved').name,'EYEWizard')
})
