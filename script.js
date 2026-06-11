let current=0;
const slides=document.getElementById('slides');

setInterval(()=>{
current=(current+1)%3;
slides.style.transform=`translateX(-${current*100}%)`;
},3000);

function openLetter(){
const letter=document.getElementById('letter');
const music=document.getElementById('music');

letter.style.display=letter.style.display==='block'?'none':'block';

music.play().catch(()=>{});
}

function petal(){
const p=document.createElement('div');
p.className='petal';
p.innerHTML='🌸';
p.style.left=Math.random()*100+'vw';
p.style.animationDuration=(4+Math.random()*4)+'s';
document.body.appendChild(p);

setTimeout(()=>p.remove(),8000);
}

setInterval(petal,350);
