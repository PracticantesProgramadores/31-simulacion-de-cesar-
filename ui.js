const landing=document.getElementById('landing');
const drawZone=document.querySelector('.zone-draw');
const aboutZone=document.querySelector('.zone-about');
const toolsEl=document.querySelector('.controls .tools');
const navHome=document.getElementById('navHome');
const navDraw=document.getElementById('navDraw');
const ctaStart=document.getElementById('ctaStart');

function showView(view){
  if(view==='landing'){
    if(landing) landing.classList.remove('hidden');
    if(drawZone) drawZone.classList.add('hidden');
    if(aboutZone) aboutZone.classList.remove('hidden');
    if(toolsEl) toolsEl.style.display='none';
  }else{
    if(landing) landing.classList.add('hidden');
    if(drawZone) drawZone.classList.remove('hidden');
    if(aboutZone) aboutZone.classList.remove('hidden');
    if(toolsEl) toolsEl.style.display='';
  }
}

if(navHome) navHome.addEventListener('click',()=>showView('landing'));
if(navDraw) navDraw.addEventListener('click',()=>showView('draw'));
if(ctaStart) ctaStart.addEventListener('click',()=>showView('draw'));

showView('landing');

