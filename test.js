const fs=require('fs');const h=fs.readFileSync(__dirname+'/index.html','utf8');const s=h.match(/<script id="calcs">([\s\S]*?)<\/script>/)[1];
const m={exports:{}};new Function('module',s)(m);const{TOOLS,work,mvam,sum,packCuts}=m.exports;
let bad=0,n=0;const near=(l,a,b,tol=.01)=>{n++;if(!(Math.abs(a-b)<=Math.abs(b)*tol+1e-9)){bad++;console.log('FAIL',l,a,b)}};
const W=(id,raw={})=>{const o=work(TOOLS.find(t=>t.id==id),raw);if(o.err)throw id+o.err;o.N=parseFloat(String(o.v).replace(/[,$]/g,''));return o};
// Prysmian published mV/A.m at 75C
const P={1:[51.6,44.7],1.5:[33,28.6],2.5:[18,15.6],4:[11.2,9.71],6:[7.49,6.49],10:[4.46,3.86],16:[2.81,2.43],25:[1.78,1.54],35:[1.28,1.11],50:[.957,.829],70:[.673,.583],95:[.498,.431],120:[.405,.351]};
for(const k in P){near('1ph '+k,mvam(k,'cu','1'),P[k][0],.02);near('3ph '+k,mvam(k,'cu','3'),P[k][1],.02)}
for(const t of TOOLS){n++;const o=work(t,{});if(o.err||/NaN|Infinity|undefined/.test(JSON.stringify([o.v,o.rows]))){bad++;console.log('FAIL default',t.id,o)}else console.log(t.id.padEnd(15),o.l,o.v,o.u,'|',o.rows.map(x=>x.join(' ')).join(' ; '),o.warn||'')}
near('sum',sum('2400 + 1185 - 2 x 45'),3495);near('sum2',sum('(100+50)/3-10'),40);
near('stairs',W('stairs').N,180);near('sq',W('square-up',{a:3000,b:4000}).N,5000);near('bend',W('conduit-bend').N,300);near('slab',W('slab').N,1.98);
near('fall',W('pipe-fall').N,200);near('pipe',W('pipe-volume').N,157.1);near('vd',W('voltage-drop').N,11.2*20*35/1000/230*100,.01);near('load',W('load-amps').N,14.15);
near('off',W('pipe-offset').N,300*Math.SQRT2-50,.002);near('raf',W('rafter').N,(3582.5+450)/Math.cos(Math.PI/8),.001);near('brick/m2',+W('bricks').rows[0][1],48.4,.005);near('ohm',W('ohms-law').N,10.43);near('res',W('resistor').N,4.7);near('psi',W('converter',{v:'100',u:'psi'}).N,689.476);
near('F',W('converter',{v:'212',u:'°F'}).N,100);
const g=W('even-spacing');n++;if(g.N>120)bad++;const c=packCuts('4 x 850\n6 x 1200\n2 x 2100',5400,3);n++;if(c.bins.some(b=>b.cuts.reduce((a,x)=>a+x,0)+3*(b.cuts.length-1)>5400)){bad++;console.log('cut over')}
for(const[id,raw]of[['slab',{l:''}],['slab',{l:'abc'}],['slab',{l:'-1'}],['voltage-drop',{m:'al'}],['tape-sum',{e:'2+'}],['cut-list',{c:'1 x 9000'}]]){n++;if(!work(TOOLS.find(t=>t.id==id),raw).err){bad++;console.log('no err',id,raw)}}
console.log(TOOLS.length,'tools',n,'checks',bad,'failed');process.exit(bad?1:0)
