// Run from the repository root with Node.js 20+.
const fs=require('node:fs'),assert=require('node:assert/strict')
const files=['culture.html','ganzhi.html'].map(p=>fs.readFileSync(p,'utf8'))
const blocks=files.map(s=>s.match(/\/\* BEGIN Tradition lunar[\s\S]*?END Tradition lunar \*\//)[0])
assert.equal(blocks[0],blocks[1])
for(const f of files)for(const m of f.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1])
const L=new Function(blocks[0]+';return traditionLunar')()
const day=s=>Date.parse(s)/86400000
let n=day('1901-01-01'),cnt=0
for(let y=1900;y<=2099;y++){
 const months=L.months(y)
 if(y>1900&&y<2099)assert([12,13].includes(months.length))
 assert.equal(new Set(months.map(m=>m.name)).size,months.length)
 for(const m of months){
  for(const z of m.days){
   assert.equal(n,z.n)
   const a=L.from(n)
   assert.deepEqual([a.year,a.label,a.day],[y,m.name,z.d])
   assert(!a.text.includes('undefined'))
   const yr=new Date(n*86400000).getUTCFullYear()
   assert.equal(a.year,yr-Number(n<L.spring(yr)))
   n++;cnt++
  }
 }
}
assert.equal(cnt,72684)
for(const s of ['1954-02-03','2026-02-17','2027-02-06','2030-02-03']){
 const v=day(s),y=+s.slice(0,4)
 assert.equal(L.spring(y),v);assert.equal(L.from(v-1).year,y-1)
 assert.equal(L.from(v).text,y+'年正月初一')
}
for(const [s,t] of Object.entries({'1901-01-01':'1900年十一月十一','2025-06-25':'2025年六月初一','2025-07-25':'2025年闰六月初一','2033-12-22':'2033年闰十一月初一'}))assert.equal(L.from(day(s)).text,t)
console.log(cnt,'round trips and lunar boundary checks passed')
