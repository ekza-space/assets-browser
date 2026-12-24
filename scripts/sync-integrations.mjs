// Run after upgrading the SDK, with a checkout of the matching release.
import {readFile,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const file = process.argv[2] || '../ekza-swift-sdk/Sources/EkzaAvatars/Resources/community.json'
const catalog = JSON.parse(await readFile(file, 'utf8'))
const {items} = JSON.parse(await readFile('catalog/manifest.json','utf8'))
const sources = new Map(items.map(item => [item.id,item]))
const featured = ['EYEWizard','Cyberpal','CoolTiger','MegaAngel','StitchWitch','PirateBot','GoodKnight','Aurora']
const rank = row => featured.includes(row.name) ? featured.indexOf(row.name) : row.omoba ? featured.length : featured.length + 1
assert.equal(new Set(catalog.map(item => item.id)).size, items.length)
const rows = catalog.map(item => {
  const source = sources.get(item.id)
  assert.equal(source.modelSha256,item.sourceSHA256)
  assert.equal(source.author,item.author)
  assert.equal(source.name,item.name)
  assert.equal(source.license,'CC0')
  assert.equal(item.license,'CC0')
  assert.equal(source.thumbnail,item.thumbnailURL)
  assert.equal(source.previewSha256,item.thumbnailSHA256)
  assert.match(item.modelURL,/^https:\/\/(?:ekza\.mypinata\.cloud\/ipfs\/Qm\w+|registry\.ekza\.io\/(?:library\/usdz\/\w+|v1\/assets\/[a-f0-9]{64}\.usdz))$/)
  return {key:source.key,id:item.id,name:item.name,author:item.author,thumb:source.previewCid,
    bytes:item.bytes,collection:item.collection,omoba:item.omoba || null,model:item.modelURL}
}).sort((a,b) => rank(a)-rank(b) || a.name.localeCompare(b.name,'en'))
assert.equal(rows.length,386)
assert.equal(rows.filter(row=>row.omoba==='approved').length,1)
assert.equal(rows.filter(row=>row.omoba==='bundled').length,14)
await writeFile('public/integrations/catalog.js',
  '// EkzaAvatars 0.3.1 · CommunityCatalog, joined to catalog/manifest.json by source ID.\nwindow.ekzaGallery = [\n' +
  rows.map(row => JSON.stringify(row)).join(',\n') + '\n]\n')
