const c=document.getElementById('c'),x=c.getContext('2d');
const N=4;let g=[],sel=null,msg='';
function num(r){return +r.join('')}
function best(r){let b=num(r);for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const s=r.slice();[s[i],s[j]]=[s[j],s[i]];b=Math.max(b,num(s))}return b}
function init(){g=[];for(let i=0;i<N;i++){g.push([...Array(5)].map(()=>1+Math.floor(Math.random()*9)))}}
const used=[];
function draw(){x.fillStyle='#111';x.fillRect(0,0,480,360);
for(let r=0;r<N;r++){for(let k=0;k<5;k++){const on=sel&&sel.r===r&&sel.k===k;x.fillStyle=on?'#fc3':'#335';x.fillRect(40+k*54,30+r*70,48,48);x.fillStyle=on?'#000':'#fff';x.font='28px monospace';x.textAlign='center';x.fillText(g[r][k],64+k*54,64+r*70)}
x.fillStyle=used[r]?'#6f6':'#888';x.font='16px monospace';x.textAlign='left';x.fillText(used[r]?(num(g[r])==best(g[r])?'MAX':'meh'):'best '+best(g[r]),320,60+r*70)}
x.fillStyle='#fff';x.textAlign='center';x.fillText(msg,240,340)}
c.onclick=e=>{const b=c.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top;
const r=Math.floor((py-30)/70),k=Math.floor((px-40)/54);if(r<0||r>=N||k<0||k>4||used[r])return;
if(!sel||sel.r!==r){sel={r,k}}else{const a=sel.k;[g[r][a],g[r][k]]=[g[r][k],g[r][a]];used[r]=1;sel=null;msg=used.filter(Boolean).length==N?'All rows swapped. Cat is smug.':''}
draw()};
init();draw();
