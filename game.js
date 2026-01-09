const drawCanvas=document.getElementById('drawCanvas');
const drawCtx=drawCanvas.getContext('2d');
const toolPencil=document.getElementById('toolPencil');
const toolEraser=document.getElementById('toolEraser');
const sizeRange=document.getElementById('sizeRange');
const colorPicker=document.getElementById('colorPicker');
const undoBtn=document.getElementById('undoBtn');
const resetBtn=document.getElementById('resetBtn');
const saveBtn=document.getElementById('saveBtn');
const confirmModal=document.getElementById('confirmModal');
const confirmOk=document.getElementById('confirmOk');
const confirmCancel=document.getElementById('confirmCancel');
const helpTool=document.getElementById('helpTool');
const helpColorText=document.getElementById('helpColorText');
const helpColorChip=document.getElementById('helpColorChip');
const helpSize=document.getElementById('helpSize');

let currentTool='pencil';
let currentColor=colorPicker.value;
let strokeSize=parseInt(sizeRange.value,10);
let isDrawing=false;
let pointerDown=false;
let lastPoint=null;
let undoStack=[];

const W=drawCanvas.width;
const H=drawCanvas.height;

function fillWhite(ctx){
  ctx.save();
  ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#ffffff';
  ctx.fillRect(0,0,W,H);
  ctx.restore();
}

function clearCanvas(ctx){
  ctx.clearRect(0,0,W,H);
  fillWhite(ctx);
}

function setTool(t){
  currentTool=t;
  toolPencil.classList.toggle('active',t==='pencil');
  toolEraser.classList.toggle('active',t==='eraser');
  drawCtx.globalCompositeOperation=t==='eraser'?'destination-out':'source-over';
  if(helpTool){helpTool.textContent=t==='pencil'?'Lápiz':'Borrador'}
}

function beginStroke(x,y){
  undoStack.push(drawCtx.getImageData(0,0,W,H));
  isDrawing=true;
  lastPoint={x,y};
  drawCtx.lineWidth=strokeSize;
  drawCtx.lineCap='round';
  drawCtx.lineJoin='round';
  if(currentTool==='pencil'){
    drawCtx.strokeStyle=currentColor;
  }
  drawCtx.beginPath();
  drawCtx.moveTo(x,y);
}

function continueStroke(x,y){
  if(!isDrawing) return;
  if(currentTool==='pencil'){
    drawCtx.strokeStyle=currentColor;
  }
  drawCtx.lineTo(x,y);
  drawCtx.stroke();
  lastPoint={x,y};
}

function endStroke(){
  if(!isDrawing) return;
  isDrawing=false;
  drawCtx.closePath();
}

function pointerPos(canvas,e){
  const r=canvas.getBoundingClientRect();
  return {
    x:(e.clientX-r.left)*(canvas.width/r.width),
    y:(e.clientY-r.top)*(canvas.height/r.height)
  };
}

function resetDrawing(){
  clearCanvas(drawCtx);
  undoStack=[];
}

toolPencil.addEventListener('click',()=>setTool('pencil'));
toolEraser.addEventListener('click',()=>setTool('eraser'));
sizeRange.addEventListener('input',()=>{strokeSize=parseInt(sizeRange.value,10);if(helpSize){helpSize.textContent=strokeSize+' px'}});
colorPicker.addEventListener('input',()=>{currentColor=colorPicker.value;if(helpColorText){helpColorText.textContent=currentColor}if(helpColorChip){helpColorChip.style.background=currentColor}});

drawCanvas.addEventListener('pointerdown',(e)=>{
  pointerDown=true;
  drawCanvas.setPointerCapture(e.pointerId);
  const p=pointerPos(drawCanvas,e);
  beginStroke(p.x,p.y);
});

drawCanvas.addEventListener('pointermove',(e)=>{
  if(!pointerDown) return;
  const p=pointerPos(drawCanvas,e);
  continueStroke(p.x,p.y);
});

drawCanvas.addEventListener('pointerup',()=>{
  pointerDown=false;
  endStroke();
});

drawCanvas.addEventListener('pointerleave',()=>{
  pointerDown=false;
  endStroke();
});

undoBtn.addEventListener('click',()=>{
  if(undoStack.length){
    const prev=undoStack.pop();
    drawCtx.putImageData(prev,0,0);
  }
});

function openConfirm(){if(confirmModal)confirmModal.classList.remove('hidden')}
function closeConfirm(){if(confirmModal)confirmModal.classList.add('hidden')}
resetBtn.addEventListener('click',()=>{openConfirm()});
if(confirmOk)confirmOk.addEventListener('click',()=>{resetDrawing();closeConfirm()});
if(confirmCancel)confirmCancel.addEventListener('click',()=>{closeConfirm()});
if(confirmModal)confirmModal.addEventListener('click',(e)=>{if(e.target===confirmModal)closeConfirm()});
document.addEventListener('keydown',(e)=>{if(e.key==='Escape')closeConfirm()});

saveBtn.addEventListener('click',()=>{
  const url=drawCanvas.toDataURL('image/png');
  const a=document.createElement('a');
  a.href=url;
  a.download='obra.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
});

resetDrawing();
setTool('pencil');
if(helpColorText){helpColorText.textContent=currentColor}
if(helpColorChip){helpColorChip.style.background=currentColor}
if(helpSize){helpSize.textContent=strokeSize+' px'}
