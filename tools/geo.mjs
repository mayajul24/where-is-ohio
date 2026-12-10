import fs from 'fs';import {createRequire} from 'module';
const require=createRequire('/tmp/map/package.json');const topo=require('topojson-client');const d3=require('d3-geo');
const us=JSON.parse(fs.readFileSync('/tmp/map/node_modules/us-atlas/states-10m.json'));
const fc=topo.feature(us,us.objects.states);const m={};fc.features.forEach(f=>m[f.id]=d3.geoCentroid(f).map(v=>+v.toFixed(2)));
const st=JSON.parse(fs.readFileSync('states.json'));st.forEach(s=>s.g=m[s.id]);fs.writeFileSync('states.json',JSON.stringify(st));
console.log(st.filter(s=>['Alaska','Hawaii','Ohio'].includes(s.n)).map(s=>s.n+s.g));
