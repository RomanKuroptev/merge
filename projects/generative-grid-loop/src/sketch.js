const N=8,LOOP=240;
function setup(){createCanvas(480,480);noStroke();textAlign(CENTER,CENTER);}
function draw(){
  background(17);
  const t=(frameCount%LOOP)/LOOP*TWO_PI,s=width/N;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
    const ph=(i+j)*0.5;
    const k=(sin(t+ph)+1)/2;
    const r=s*(0.2+0.7*k);
    fill(255*k,120+80*sin(t*2+i),255-150*k);
    push();translate(i*s+s/2,j*s+s/2);rotate(t*((i+j)%2?1:-1));
    rect(-r/2,-r/2,r,r,r*0.2*(1-k));pop();
  }
  fill(255);textSize(12);text("loop: one frame, repeated. no fish.",width/2,height-10);
}
