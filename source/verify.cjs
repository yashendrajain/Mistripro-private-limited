const fs=require('node:fs')
const assert=require('node:assert/strict')
const pages=fs.readdirSync('.').filter(f=>f.endsWith('.html'))
assert.equal(pages.length,10)
let count=0
for(const name of pages){
 const page=fs.readFileSync(name,'utf8')
 const ids=[...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
 assert.equal(ids.length,new Set(ids).size,name+' duplicate IDs')
 assert.equal(page.match(/<h1\b/g)?.length,1,name)
 for(const [,link] of page.matchAll(/\s(?:href|src)="([^"]*)"/g)){
  if(/^(https?:|mailto:|tel:)/.test(link))continue
  const [path,id]=link.split('#')
  const file=path.split('?')[0]||name
  assert.ok(fs.existsSync(file),name+' missing '+link)
  if(id)assert.ok(fs.readFileSync(file,'utf8').includes('id="'+id+'"'),name+' missing target '+link)
  count++
 }
}
for(let i=0;i<48;i++)assert.ok(fs.existsSync('assets/town'+String(i).padStart(2,'0')+'.webp'))
console.log('Checked',pages.length,'pages,',count,'local references and 48 model frames.')
for(const name of ['arch','courtyard','room'])assert.ok(fs.statSync('assets/film/'+name+'.webp').size>0)
assert.equal(fs.readdirSync('assets/film').length,3)
assert.ok(!/<(video|canvas)\b/.test(fs.readFileSync('source/film.html','utf8')))
