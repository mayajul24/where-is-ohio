import fs from 'fs';import {createRequire} from 'module';
const require=createRequire('/tmp/map/package.json');const topo=require('topojson-client');
const us=JSON.parse(fs.readFileSync('/tmp/map/node_modules/us-atlas/states-albers-10m.json'));
const g=us.objects.states.geometries;const nb=topo.neighbors(g);
const keep=g.map(x=>+x.id<=56&&x.id!=='11');
const res={};g.forEach((x,i)=>{if(keep[i])res[x.id]=nb[i].filter(j=>keep[j]).map(j=>g[j].id)});
// DSATUR-ish greedy coloring by degree
const ids=Object.keys(res).sort((a,b)=>res[b].length-res[a].length);const col={};
for(const id of ids){const used=new Set(res[id].map(n=>col[n]));let c=0;while(used.has(c))c++;col[id]=c}
const st=JSON.parse(fs.readFileSync('states.json'));st.forEach(s=>{s.nb=res[s.id];s.k=col[s.id]});
fs.writeFileSync('states.json',JSON.stringify(st));
console.log(Math.max(...Object.values(col)));
for(const s of st) if(['Vermont','New Hampshire','Massachusetts','Rhode Island','Connecticut','New Jersey','Delaware','Maryland','Michigan','Wisconsin','Arizona','Colorado'].includes(s.n)) console.log(s.n,s.c,s.nb.map(i=>st.find(t=>t.id===i).n).join(','));
