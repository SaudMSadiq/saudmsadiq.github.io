(()=>{
const c=$('canvas'),g=c.getContext('2d'),btn=$('#pause'),m=matchMedia('(prefers-reduced-motion: reduce)')
let paused=m.matches,x=0,y=0,t=0,last=0
const {sin,cos,PI}=Math
c.width=c.height=1050
function paint(){
g.clearRect(0,0,1050,1050)
let light=document.documentElement.classList.contains('light')
g.globalCompositeOperation=light?'source-over':'lighter'
for(let i=0;i<128;i++){
let a=2*PI*i/128
g.fillStyle=light?'hsla('+(248+25*sin(a))+',76%,45%,.64)':'hsla('+(251+30*sin(a))+',96%,72%,.75)'
for(let j=0;j<140;j++){
let u=j*PI/70+.003*i+t*.14,v=a+u*2+t*.22
let R=286+56*cos(3*u+t)+108*cos(v),X=R*cos(u),Y=R*sin(u),Z=115*sin(v)+105*sin(3*u+t)
let b=.65+.23*sin(t*.44)+y,D=Y*sin(b)+Z*cos(b),H=Y*cos(b)-Z*sin(b),r=-.52+x+.12*t,k=1+D/1600,w=1.85+1.35*(D+390)/390
g.fillRect(525+k*(X*cos(r)-H*sin(r)),525+k*(H*cos(r)+X*sin(r)),w,w)
}}
}
function loop(now){if(!paused&&!document.hidden&&!$('#home').hidden&&now-last>38){t+=.035;last=now;paint()}requestAnimationFrame(loop)}
function update(){btn.textContent=paused?'▶':'Ⅱ';btn.ariaLabel=paused?'Play animation':'Pause animation';paint()}
btn.onclick=()=>{paused=!paused;update()}
m.onchange=()=>{paused=m.matches;update()}
c.onpointermove=e=>{if(m.matches)return;let rect=c.getBoundingClientRect();x=(e.clientX-rect.left)/rect.width-.5;y=(e.clientY-rect.top)/rect.height-.5;if(paused)paint()}
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
update();requestAnimationFrame(loop)
})()
