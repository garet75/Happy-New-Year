const people = [
  ["Владик","🎅"],
  ["Ростислав","🎄"],
  ["Милена","🎁"],
  ["Надежда","🕯"],
  ["Глеб","⭐"],
  ["Тимур","⛄"],
  ["Илья","🦌"],
  ["Артем","🎉"],
  ["Кристина","🌟"],
  ["Игорь","🔔"],
  ["Матвей","🎁"]
];

const peopleGenitive = [
  "Владика", "Ростислава", "Милены", "Надежды", "Глеба", "Тимура",
  "Ильи", "Артема", "Кристины", "Игоря", "Матвея"
];

const tones = ["red","blue","gold","gold","red","green","red","green","gold","blue","red"];
let currentPerson = -1;
let selectedFileId = null;

const cards = document.getElementById("cards");
const modal = document.getElementById("modal");
const viewer = document.getElementById("viewer");
const modalTitle = document.getElementById("modalTitle");
const fileList = document.getElementById("fileList");
const stats = document.getElementById("stats");
const workspace = document.getElementById("workspace");
const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");
const toast = document.getElementById("toast");

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, s => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[s]));
}

function formatSize(bytes){
  if (!Number.isFinite(bytes)) return "неизвестный размер";
  if (bytes < 1024) return `${bytes} Б`;
  const units=["КБ","МБ","ГБ","ТБ","ПБ"];
  let n=bytes/1024, i=0;
  while(n>=1024 && i<units.length-1){n/=1024;i++;}
  return `${n.toFixed(n>=100?0:n>=10?1:2)} ${units[i]}`;
}

function fileIcon(type,name){
  const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
  if(type.startsWith("image/")) return "🖼";
  if(type.startsWith("video/")) return "🎬";
  if(type.startsWith("audio/")) return "🎵";
  if(type === "application/pdf" || ext === "pdf") return "📕";
  if(["zip","rar","7z","tar","gz"].includes(ext)) return "📦";
  if(["doc","docx","odt","rtf"].includes(ext)) return "📘";
  if(["xls","xlsx","csv"].includes(ext)) return "📊";
  if(["ppt","pptx","odp"].includes(ext)) return "📙";
  if(["txt","md","json","xml","html","css","js","py","cpp","h"].includes(ext)) return "📄";
  return "📎";
}

function dbGetByPerson(person){return album.filter(x=>x.person===person)}
async function personTotalFiles(person){
  const items=await dbGetByPerson(person);
  return {count:items.length, bytes:items.reduce((sum,x)=>sum+(x.size||0),0)};
}

async function refreshCards(){
  for(let i=0;i<people.length;i++){
    const el=document.querySelector(`[data-card="${i}"] .file-count`);
    if(!el) continue;
    try{
      const data=await personTotalFiles(i);
      el.textContent = data.count || "";
      el.parentElement.title="Открытка от "+peopleGenitive[i]+(data.count?" · Файлов: "+data.count:"");
    }catch(_){}
  }
}
const desktop=[[50,24],[34,39],[66,39],[24,54],[50,55],[76,54],[34,70],[66,70],[17,85],[50,85.5],[83,85]];
const portrait=[[50,23],[33,38.5],[67,38.5],[21,54],[50,54],[79,54],[34,69.5],[66,69.5],[16,85],[50,85],[84,85]];
const colors={
 red:['#ffac86','#da1f35','#8d001e','#41031a','#ff6548'],
 green:['#95f9c4','#008875','#004031','#001d29','#27cb90'],
 blue:['#aadaff','#2663af','#102c66','#080f32','#418def'],
 gold:['#fffde5','#ffecae','#edb550','#9b520e','#fff4a3']
};
function bauble(tone,i){
 const c=colors[tone],g='url(#g'+i+')';
 const shapes=[
 'M50 0 C76 0 99 21 99 50S76 99 50 99 1 79 1 50 24 0 50 0Z',
 'M50 -2 C56 12 98 12 99 48 C101 81 63 85 50 103 C37 85 -1 81 1 48 C2 12 44 12 50 -2Z',
 'M50 -2 C72 0 83 13 86 20 C105 32 104 66 86 80 Q77 97 50 101 Q23 97 14 80 C-4 66 -5 32 14 20 Q17 3 50 -2Z'
 ];
 const d=shapes[[0,2,1,0,1,0,1,2,2,0,1][i]];
 const pattern=Array.from({length:9},(_,j)=>{
 const x=10+j*10,y=25-0.005*(x-50)**2;
 return `<path d="M${x} ${y-3}l2 3-2 4-2-4zM${x} ${97-y}l2 3-2 4-2-4z"/>`
 }).join('');
 return `<svg class="ball" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
 <defs>
 <linearGradient id="g${i}"><stop stop-color="#bb741e"/><stop offset=".22" stop-color="#fff6bf"/><stop offset=".45" stop-color="#e4a33e"/><stop offset=".62" stop-color="#fff8c9"/><stop offset=".9" stop-color="#c58223"/><stop offset="1" stop-color="#ffeea6"/></linearGradient>
 <radialGradient id="b${i}" cx=".38" cy=".24" r=".78">${c.map((color,k)=>`<stop offset="${[0,.26,.59,.84,1][k]}" stop-color="${color}"/>`).join('')}</radialGradient>
 <clipPath id="edge${i}"><path d="${d}"/></clipPath></defs>
 <ellipse cx="50" cy="-10" rx="4" ry="6" stroke="${g}" stroke-width="2" fill="none"/>
 <path d="${d}" fill="url(#b${i})" stroke="${g}" stroke-width="2"/>
 <g clip-path="url(#edge${i})">
 <g fill="${g}">${pattern}</g>
 <g fill="none" stroke="${g}" stroke-width="1.4"><path d="M4 20Q50 44 96 20M4 80Q50 56 96 80M10 10Q50 31 90 10M10 90Q50 69 90 90"/>
 <path stroke-width="2" stroke-dasharray=".2 4" stroke-linecap="round" d="M4 24Q50 48 96 24M4 76Q50 52 96 76"/></g>
 <path d="M50 5l2 7 6 2-6 2-2 6-2-6-6-2 6-2zM50 78l2 6 6 2-6 2-2 7-2-7-6-2 6-2z" fill="#fff5c6"/>
 <ellipse cx="25" cy="21" rx="15" ry="5" fill="white" opacity=".48" transform="rotate(-37 25 21)"/>
 <path d="M72 10Q100 26 94 54 Q95 31 72 10" fill="#fff9df" opacity=".65"/>
 </g>
 <path d="M40 3V-6Q50-10 60-6V3L55 1 50 4 45 1Z" fill="${g}" stroke="#ffe89a" stroke-width=".8"/>
 <path d="M41-4h18M41-1h18" stroke="#8a4b11" stroke-width=".8"/>
 </svg>`;
}
function buildCards(){
 cards.innerHTML="";
 people.forEach(([name],index)=>{
   const [x,y]=desktop[index], [mx,my]=portrait[index];
   const card=document.createElement("button");
   card.className="card";
   card.type="button";
   card.dataset.card=index;
   card.dataset.tone=tones[index];
   card.style.cssText=`--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%`;
   card.setAttribute("aria-haspopup","dialog");
   card.setAttribute("aria-label","Открытка от "+peopleGenitive[index]);
   card.innerHTML=bauble(tones[index],index)+`<span class="name">${escapeHtml(name)}</span><span class="file-count"></span>`;
   card.addEventListener("click",()=>openPerson(index));
   cards.appendChild(card);
 });
 const flakes=document.querySelector('.flakes');
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
   for(let j=0;j<(innerWidth<600?28:64);j++){
    const dot=document.createElement("i"),size=1+Math.random()*2.5;
    dot.style.cssText=`width:${size}px;height:${size}px;left:${Math.random()*100-2}%;opacity:${Math.random()*.56+.2};animation-duration:${Math.random()*15+9}s;animation-delay:-${Math.random()*28}s`;
    flakes.appendChild(dot);
   }
 }
 function fitNames(){
   const names=[...cards.querySelectorAll('.name')];
   names.forEach(el=>{el.style.fontSize='';el.style.transform=''});
   const limit=cards.firstElementChild.offsetWidth*.89;
   const widths=names.map(el=>[el.scrollWidth,parseFloat(getComputedStyle(el).fontSize)]);
   names.forEach((el,i)=>{
     const [w,s]=widths[i];
     if(w>limit){el.style.fontSize=(s*limit/w)+'px';if(el.scrollWidth>limit)el.style.transform='scaleX('+(limit/el.scrollWidth)+')'}
   });
 }
 document.fonts.ready.then(fitNames);
 new ResizeObserver(fitNames).observe(cards);
}

function showToast(message){
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(showToast.t);
  showToast.t=setTimeout(()=>toast.classList.remove("show"),2600);
}

async function openPerson(index){
  currentPerson=index;
  selectedFileId=null;
  modalTitle.textContent="Открытка от "+peopleGenitive[index];
  panel(false);
  dropZone.hidden=true;
  byId("tools").hidden=true;
  document.querySelector(".page").inert=true;
  modal.classList.add("show");
  document.getElementById("close").focus();
  modal.setAttribute("aria-hidden","false");
  await refreshFiles();
}

function closeModal(){
  document.querySelector(".page").inert=false;
  modal.classList.remove("show");
  cards.children[currentPerson]?.focus({preventScroll:true});
  modal.setAttribute("aria-hidden","true");
  renderEmpty();
  panel(false);
  currentPerson=-1;
}
const byId=id=>document.getElementById(id);
let mediaURL=null,busy=false;
function panel(show){
 byId('panel').hidden=!show;
 byId('listBtn').setAttribute('aria-expanded',String(show));
 if(show)byId('hideList').focus();
}
let pendingMedia=null, lastClip=null;
function renderEmpty(){
 if(pendingMedia) pendingMedia.abort();
 pendingMedia=null;
 viewer.querySelectorAll('video,audio').forEach(m=>{
   m.onerror=null;
   m.pause();
   m.removeAttribute('src');
   m.load();
 });
 if(mediaURL?.startsWith('blob:')) URL.revokeObjectURL(mediaURL);
 mediaURL=null;
 viewer.replaceChildren();
 selectedFileId=null;
}
const playerStyle=document.createElement('style');
playerStyle.textContent=`
.modal.show{backdrop-filter:none;-webkit-backdrop-filter:none;background:#00111cf7}
body:has(.modal.show) .flakes i,body:has(.modal.show) .halo{animation-play-state:paused}
.clip-load{display:grid;justify-items:center;gap:16px;text-align:center;padding:16px;color:#ffe9b1;font:16px/1.4 system-ui}
.clip-load progress{width:min(65vw,260px);accent-color:#f5c769}
`;
document.head.appendChild(playerStyle);
function isVideo(r){return r.type.startsWith('video/')||/\.(mp4|mov|m4v|webm|ogv|mkv|avi)$/i.test(r.name)}
async function refreshFiles(preferNew=false){
 const index=currentPerson;
 const items=await dbGetByPerson(index);
 if(currentPerson!==index||!modal.classList.contains('show'))return;
 items.sort((a,b)=>b.id-a.id);
 byId('tools').hidden=!items.length;
 byId('count').textContent='('+items.length+')';
 dropZone.hidden=!!items.length;
 fileList.replaceChildren();
 if(!items.length){panel(false);renderEmpty();return}
 for(const item of items){
  const row=document.createElement('div');
  row.className='file-row';
  row.dataset.id=item.id;
  row.innerHTML='<button class="view"><strong></strong><small></small></button>';
  row.querySelector('strong').textContent=item.name;
  row.querySelector('small').textContent=(isVideo(item)?'Видео · ':'')+formatSize(item.size);
  row.querySelector('.view').title=item.name;
  row.querySelector('.view').onclick=()=>{panel(false);if(selectedFileId!==item.id)renderFile(item)};
  row.classList.toggle('active',item.id===selectedFileId);
  fileList.append(row);
 }
 stats.textContent=formatSize(items.reduce((n,v)=>n+v.size,0))+(album?' · Сохранённая копия':' · Файлы хранятся в этом браузере.');
 if(preferNew||!items.some(it=>it.id===selectedFileId))await renderFile(preferNew?items[0]:items.find(isVideo)||items[0]);
}
byId('listBtn').onclick=()=>panel(byId('panel').hidden);
byId('hideList').onclick=()=>{panel(false);byId('listBtn').focus()};
byId('full').onclick=async()=>{
 const video=viewer.querySelector('video');
 try{
  const target=video||viewer;
  if(video?.webkitEnterFullscreen && /iPhone|iPod/.test(navigator.userAgent))video.webkitEnterFullscreen();
  else if(target.requestFullscreen)await target.requestFullscreen();
  else if(video?.webkitEnterFullscreen)video.webkitEnterFullscreen();
  else if(target.webkitRequestFullscreen)target.webkitRequestFullscreen();
  else throw Error();
 }catch{showToast('Браузер не поддерживает полноэкранный режим.')}
};
function renderFile(record){
  renderEmpty();
  selectedFileId=record.id;
  fileList.querySelectorAll('.file-row').forEach(row=>row.classList.toggle('active',Number(row.dataset.id)===record.id));
  const openVideo=(blob,start=false)=>{
    const video=document.createElement('video');
    video.controls=true;
    video.playsInline=true;
    video.preload='auto';
    video.setAttribute('webkit-playsinline','');
    const url=mediaURL=blob?URL.createObjectURL(blob):record.url;
    video.onerror=()=>{
      if(mediaURL!==url)return;
      if(blob){
        URL.revokeObjectURL(url);
        lastClip=null;
        openVideo(null);
      }else{
        viewer.replaceChildren();
        renderGeneric(record);
      }
    };
    viewer.replaceChildren(video);
    video.src=url;
    if(start)video.play().catch(()=>{});
  };
  if(lastClip?.url===record.url)return openVideo(lastClip.blob);
  lastClip=null;
  if(location.protocol==='file:')return openVideo(null);
  const box=document.createElement('div'), label=document.createElement('span');
  const bar=document.createElement('progress'), skip=document.createElement('button');
  box.className='clip-load';
  label.textContent='Загружаем открытку…';
  label.setAttribute('role','status');
  bar.setAttribute('aria-label','Загрузка видео');
  skip.className='btn';
  skip.textContent='Смотреть сразу';
  box.append(label,bar,skip);
  viewer.replaceChildren(box);
  const xhr=pendingMedia=new XMLHttpRequest();
  const stream=(event)=>{
    if(pendingMedia!==xhr)return;
    pendingMedia=null;
    xhr.abort();
    openVideo(null,event?.type==="click");
  };
  skip.onclick=stream;
  xhr.open('GET',record.url);
  xhr.responseType='blob';
  xhr.timeout=60000;
  xhr.onprogress=e=>{
    if(pendingMedia!==xhr)return;
    const total=e.lengthComputable?e.total:record.size;
    if(total>0){
      bar.max=total;
      bar.value=e.loaded;
      label.textContent='Загружаем открытку… '+Math.min(100,Math.floor(100*e.loaded/total))+'%';
    }
  };
  xhr.onload=()=>{
    if(pendingMedia!==xhr)return;
    if(xhr.status!==200||!xhr.response?.size)return stream();
    pendingMedia=null;
    const blob=xhr.response.slice(0,xhr.response.size,'video/mp4');
    lastClip={url:record.url,blob};
    openVideo(blob);
  };
  xhr.onerror=xhr.ontimeout=stream;
  xhr.send();
}
function renderGeneric(record){
  const box=document.createElement("div");
  box.className="empty";
  box.innerHTML=`<span class="big">${fileIcon(record.type||"",record.name)}</span><strong style="display:block;color:#ffe9b1;margin-bottom:7px">${escapeHtml(record.name)}</strong><span>Этот формат нельзя показать прямо в окне браузера.<br>Файл сохранён без преобразования — его можно скачать.</span>`;
  const btn=document.createElement("button");
  btn.className="btn primary";btn.textContent="⬇ Скачать файл";
  btn.addEventListener("click",async()=>{
    const url=record.url;
    const a=document.createElement("a");a.href=url;a.download=record.name;
    document.body.appendChild(a);a.click();a.remove();
  });
  box.appendChild(document.createElement("br"));box.appendChild(btn);viewer.appendChild(box);
}
document.getElementById("close").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&modal.classList.contains("show")&&!document.fullscreenElement){
  if(!byId("panel").hidden)panel(false);else closeModal();
 }
});
buildCards();
refreshCards();
