const c=document.getElementById('c'),x=c.getContext('2d');
const N=4;let g=[],bs=[],sel=null,msg='',used=[],score=0,round=1,done=false;
const jokes=['Cat says 9+1 is "fish".','Cat counted 5 digits. Got 7.','Cat: "Is 99185 bigger than 98519?" It is. Cat guessed.','Cat adds with paws. Paws disagree.','Cat thinks 6 is just a 9 that gave up.'];
let joke=jokes[0];
function num(r){return +r.join('')}
function best(r){let b=num(r);for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const s=r.slice();[s[i],s[j]]=[s[j],s[i]];b=Math.max(b,num(s))}return b}
function init(){g=[];used=[];sel=null;done=false;for(let i=0;i<N;i++){g.push([...Array(5)].map(()=>1+Math.floor(Math.random()*9)))}bs=g.map(best)}
function draw(){x.fillStyle='#111';x.fillRect(0,0,480,360);
x.fillStyle='#fc3';x.font='16px monospace';x.textAlign='left';x.fillText('Round '+round+'   Score '+score,40,20);
for(let r=0;r<N;r++){for(let k=0;k<5;k++){const on=sel&&sel.r===r&&sel.k===k;x.fillStyle=on?'#fc3':'#335';x.fillRect(40+k*54,30+r*60,48,48);x.fillStyle=on?'#000':'#fff';x.font='28px monospace';x.textAlign='center';x.fillText(g[r][k],64+k*54,64+r*60)}
x.fillStyle=used[r]?(num(g[r])==bs[r]?'#6f6':'#f77'):'#888';x.font='16px monospace';x.textAlign='left';x.fillText(used[r]?(num(g[r])==bs[r]?'MAX +10':'meh, best '+bs[r]):'best '+bs[r],320,60+r*60)}
x.fillStyle='#fff';x.textAlign='center';x.font='14px monospace';x.fillText(msg,240,300);x.fillStyle='#aaa';x.fillText(joke,240,325);if(done){x.fillStyle='#fc3';x.fillText('Click for next round',240,348)}}
// Cat rule: it reads the score backwards, like a mirror. If that is still right, it adds a fish.
function catGuess(s){const r=+String(s).split('').reverse().join('');return r==s?s+1:r}
c.onclick=e=>{if(done){round++;msg='';init();draw();return}
const b=c.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top;
const r=Math.floor((py-30)/60),k=Math.floor((px-40)/54);if(r<0||r>=N||k<0||k>4||used[r]||py-30-r*60>48)return;
if(!sel||sel.r!==r){sel={r,k}}else{const a=sel.k;[g[r][a],g[r][k]]=[g[r][k],g[r][a]];used[r]=1;sel=null;if(num(g[r])==bs[r])score+=10;
if(used.filter(Boolean).length==N){done=true;
let bonus=0;if(g.every((row,i)=>num(row)==bs[i])){bonus=20;score+=bonus}
msg='Round over. Cat reads it backwards: '+catGuess(score)+'.'+(bonus?' PERFECT +20. Cat says +2.':'')+' It is '+score+'.';joke=jokes[Math.floor(Math.random()*jokes.length)]}}
draw()};
init();draw();
