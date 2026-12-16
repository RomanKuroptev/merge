const COLS=8,ROWS=6,LOOP=240;
let mode=0,flash=0;
const MSG=["loop: one frame, repeated. no fish.","click 1: now it's diagonal. fish still absent.","click 2: ripples. I am a cat-shaped program.","click 3: back to start. art."];
function setup(){createCanvas(480,360);noStroke();textAlign(CENTER,CENTER);}
function mousePressed(){mode=(mode+1)%4;flash=60;}
function draw(){
  background(17);
  const t=(frameCount%LOOP)/LOOP*TWO_PI,s=width/COLS;
  for(let i=0;i<COLS;i++)for(let j=0;j<ROWS;j++){
    let ph=(i+j)*0.5;
    if(mode==1)ph=(i-j)*0.7;
    if(mode==2)ph=dist(i,j,3.5,2.5)*1.2;
    if(mode==3)ph=((i*7+j*13)%11)*0.6;
    const k=(sin(t+ph)+1)/2;
    const r=s*(0.2+0.7*k);
    fill(255*k,120+80*sin(t*2+i),255-150*k);
    push();translate(i*s+s/2,j*s+s/2);rotate(t*((i+j)%2?1:-1));
    rect(-r/2,-r/2,r,r,r*0.2*(1-k));pop();
  }
  if(flash>0){flash--;fill(0,170);rect(0,height-26,width,26);fill(255);textSize(12);text(MSG[mode],width/2,height-13);}
}
