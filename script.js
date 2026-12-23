"use strict";
const PHOTO_PATHS=['photos/photo-1.jpg','photos/photo-2.jpg','photos/photo-3.jpg','photos/photo-4.jpg','photos/photo-5.png'];
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
let queue=[],last='',front=document.getElementById('bg1'),back=document.getElementById('bg2');
function pick(){if(!queue.length){queue=shuffle(PHOTO_PATHS);if(queue.length>1&&queue[0]===last){let i=queue.findIndex(v=>v!==last);[queue[0],queue[i]]=[queue[i],queue[0]];}}last=queue.shift();return last;}
front.style.backgroundImage=`url("${pick()}")`;
function advance(){const next=pick();const preload=new Image();preload.onload=()=>{back.style.backgroundImage=`url("${next}")`;back.classList.add('showing');front.classList.remove('showing');[front,back]=[back,front];};preload.src=next;}
setInterval(advance,5000);
const target=Date.parse('2027-01-24T07:30:00+05:30');function countdown(){const s=Math.max(0,Math.floor((target-Date.now())/1000)),values=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];['days','hours','minutes','seconds'].forEach((id,i)=>document.getElementById(id).textContent=String(values[i]).padStart(2,'0'));if(s===0)document.getElementById('count-note').textContent='Our special day is here!';}countdown();setInterval(countdown,1000);
document.getElementById('open').addEventListener('click',()=>document.getElementById('invite').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));