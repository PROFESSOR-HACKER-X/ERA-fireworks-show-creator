const cv=document.getElementById("sky"),ctx=cv.getContext("2d");let parts=[],rockets=[],count=0,auto=null;
const THEMES={classic:["#facc15","#f8fafc","#f59e0b","#e2e8f0"],rainbow:["#f43f5e","#f59e0b","#facc15","#4ade80","#38bdf8","#c084fc"],ocean:["#38bdf8","#22d3ee","#818cf8","#e0f2fe"],rose:["#fb7185","#f43f5e","#fda4af","#fff1f2"]};
function resize(){const r=cv.getBoundingClientRect();cv.width=r.width*devicePixelRatio;cv.height=420*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);paint()}
function paint(){ctx.fillStyle="#05070f";ctx.fillRect(0,0,cv.width,cv.height)}
function launch(x,y){const w=cv.getBoundingClientRect().width;rockets.push({x:x??Math.random()*w,y:420,ty:y??60+Math.random()*160,vy:-(7+Math.random()*3)});count++;document.getElementById("count").textContent=count}
function burst(x,y){const cols=THEMES[document.getElementById("theme").value],n=+document.getElementById("size").value;
for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=1+Math.random()*4.2;parts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,decay:.008+Math.random()*.012,col:cols[i%cols.length]})}}
function frame(){ctx.fillStyle="rgba(5,7,15,.18)";ctx.fillRect(0,0,cv.width,cv.height);
rockets=rockets.filter(r=>{r.y+=r.vy;ctx.fillStyle="#fff7cc";ctx.beginPath();ctx.arc(r.x,r.y,2.4,0,7);ctx.fill();if(r.y<=r.ty){burst(r.x,r.y);return false}return true});
parts=parts.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.985;p.life-=p.decay;if(p.life<=0)return false;ctx.globalAlpha=Math.max(p.life,0);ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,2,0,7);ctx.fill();ctx.globalAlpha=1;return true});
requestAnimationFrame(frame)}
cv.addEventListener("pointerdown",e=>{const r=cv.getBoundingClientRect();launch(e.clientX-r.left,Math.max(40,e.clientY-r.top))});
document.getElementById("auto").onclick=e=>{if(auto){clearInterval(auto);auto=null;e.target.textContent="Start auto show"}else{launch();auto=setInterval(()=>launch(),650);e.target.textContent="Stop auto show"}};
document.getElementById("finale").onclick=()=>{for(let i=0;i<10;i++)setTimeout(()=>launch(),i*160)};
document.getElementById("clear").onclick=()=>{parts=[];rockets=[];paint()};
document.getElementById("snap").onclick=()=>{const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="era-fireworks.png";a.click()};
addEventListener("resize",resize);resize();frame();setTimeout(()=>launch(),400);
