export const MOTION={navigation:200,study:260,flip:300,card:220,sheet:260,press:120,pairError:160,reveal:200,next:200,progress:500,finish:260,toastIn:190,toastOut:170,searchDelay:120};
export const EASE='cubic-bezier(.2,.8,.2,1)';
export const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
export function cardGesture(dx,dy,velocity,width){const threshold=Math.min(72,width*.25);return Math.abs(dx)>Math.abs(dy)&&((Math.abs(dx)>=threshold)||(Math.abs(dx)>20&&Math.abs(velocity)>=.7))?(dx>0?1:-1):0;}
export function sheetGesture(distance,velocity,height){return distance>=height*.25||(distance>24&&velocity>=.7);}
export function gestureVelocity(samples){if(samples.length<2)return 0;const end=samples.at(-1),start=[...samples].reverse().find(p=>end.t-p.t>=35)||samples[0];return (end.x-start.x)/Math.max(1,end.t-start.t);}
export function progressChanges(previous,next,pending={}){const out={...pending};for(const [key,to] of Object.entries(next)){const from=previous?.[key];if(typeof to==='number'&&typeof from==='number'&&Number.isFinite(to)&&to!==from)out[key]={from:out[key]?.from??from,to};}return out;}

const html=s=>{const t=document.createElement('template');t.innerHTML=s;return t.content;};
const nodeKey=n=>n.nodeType!==1?null:n.id?`id:${n.id}`:n.dataset.motionKey?`key:${n.dataset.motionKey}`:n.dataset.pair?`pair:${n.dataset.side}:${n.dataset.pair}`:n.dataset.option!==undefined?`option:${n.dataset.option}`:n.dataset.word?`word:${n.dataset.word}`:n.dataset.nav?`nav:${n.dataset.nav}`:n.dataset.start?`start:${n.dataset.start}`:n.dataset.topic?`topic:${n.dataset.topic}`:n.dataset.dictTopic?`dict:${n.dataset.dictTopic}`:n.dataset.action?`action:${n.dataset.action}`:n.tagName==='DETAILS'?`details:${n.querySelector('summary')?.textContent}`:null;
const same=(a,b)=>a.nodeType===b.nodeType&&(a.nodeType!==1||a.tagName===b.tagName);

export class MotionUI{
 constructor(root){
  this.root=root;this.layers=new Map();this.active=null;this.viewBusy=false;this.stepBusy=false;this.modalBusy=false;this.pending={};this.stats=null;this.counting=new WeakMap();this.removals=new WeakMap();this.disclosures=new WeakMap();this.searchVersion=0;this.modalKey=null;this.flipBusy=null;this.sheetDy=0;this.toastVersion=0;
  this.preference=matchMedia('(prefers-reduced-motion: reduce)');this.reduce=this.preference.matches;this.preference.addEventListener?.('change',e=>{this.reduce=e.matches;});
  root.innerHTML='<div class="app-shell motion-shell"><header class="app-header" id="global-header"></header><main id="main" tabindex="-1"><div class="view-stack" id="view-stack"></div></main><div id="nav-host"></div></div><div id="modal-root"></div><input id="import-file" type="file" accept=".json,application/json" hidden>';
  this.shell=root.querySelector('.app-shell');this.stage=root.querySelector('#view-stack');this.header=root.querySelector('#global-header');this.navHost=root.querySelector('#nav-host');this.modalRoot=root.querySelector('#modal-root');
  document.documentElement.classList.add('motion-ready');this.installViewport();this.installToast();
 }
 get busy(){return this.viewBusy||this.stepBusy;}
 duration(ms){return this.reduce?Math.min(ms,80):ms;}
 animate(el,frames,ms,options={}){if(!el)return Promise.resolve();const a=el.animate(frames,{duration:this.duration(ms),easing:EASE,...options});return a.finished.catch(()=>{});}
 rememberStats(values){this.pending=progressChanges(this.stats,values,this.pending);this.stats={...values};}
 async render({view,header,nav,content,modal,modalKey,studying,instantStep=false}){
  this.shell.classList.toggle('studying',studying);this.patch(this.header,html(header),{quiet:true});this.patch(this.navHost,html(nav),{quiet:true});this.syncNav(studying);
  let layer=this.layers.get(view),fresh=!layer;
  if(fresh){layer=document.createElement('div');layer.className=`screen-layer ${view==='study'?'study-layer':''}`;layer.dataset.view=view;layer.hidden=true;this.stage.append(layer);this.layers.set(view,layer);}
  if(view==='study'&&!fresh)await this.updateStudy(layer,content,instantStep||this.active!==view);else this.patch(layer,html(content),{quiet:fresh||this.active!==view});
  const change=this.active!==view,old=this.layers.get(this.active);const from=this.active;
  if(change){
   this.active=view;this.viewBusy=true;this.stage.setAttribute('aria-busy','true');
   layer.hidden=false;layer.inert=false;layer.removeAttribute('aria-hidden');
   old?.setAttribute('aria-hidden','true');if(old)old.inert=true;
   const enterStudy=view==='study',leaveStudy=from==='study',ms=enterStudy||leaveStudy?MOTION.study:MOTION.navigation;
   const inTransform=this.reduce?'none':enterStudy?'translateX(100%)':leaveStudy?'translateX(-24px)':'translateY(8px)';
   const outTransform=this.reduce?'none':leaveStudy?'translateX(100%)':enterStudy?'translateX(-24px)':'translateY(-4px)';
   if(enterStudy)layer.style.zIndex='3';if(leaveStudy&&old)old.style.zIndex='3';
   this.animateStats(layer);this.animateStats(this.header);
   await Promise.all([this.animate(layer,[{opacity:0,transform:inTransform},{opacity:1,transform:'none'}],old?ms:0),old?this.animate(old,[{opacity:1,transform:'none'},{opacity:0,transform:outTransform}],ms):Promise.resolve()]);
   if(old){old.hidden=true;old.style.zIndex='';}layer.style.zIndex='';this.viewBusy=false;this.stage.removeAttribute('aria-busy');
  }else{this.animateStats(layer);this.animateStats(this.header);}
  await this.syncModal(modal,modalKey);
 }
 syncNav(hide){const nav=this.navHost.querySelector('.bottom-nav');if(!nav)return;const active=nav.querySelector('[aria-current="page"]');const links=[...nav.querySelectorAll('.nav-item')],index=Math.max(0,links.indexOf(active));const indicator=nav.querySelector('.nav-indicator');if(indicator)indicator.style.transform=`translateX(${index*100}%)`;
  const changed=this.navHidden!==hide;this.navHidden=hide;if(!changed)return;
  if(hide){nav.inert=true;nav.setAttribute('aria-hidden','true');this.animate(nav,[{opacity:1,transform:'translateX(-50%) translateY(0)'},{opacity:0,transform:this.reduce?'translateX(-50%)':'translateX(-50%) translateY(10px)'}],180).then(()=>{if(this.navHidden)nav.hidden=true;});}
  else{nav.hidden=false;nav.inert=false;nav.removeAttribute('aria-hidden');this.animate(nav,[{opacity:0},{opacity:1}],180);}
 }
 async updateStudy(layer,source,instant){
  const desired=html(source),oldRoot=layer.querySelector('.study-layout');
  if(!oldRoot){this.patch(layer,desired,{quiet:true});return;}
  const notices=[...desired.children].filter(e=>e.classList.contains('notice'));for(const old of [...layer.children].filter(e=>e.classList.contains('notice')))if(!notices.some(n=>n.id===old.id))old.remove();for(const n of notices){const old=[...layer.children].find(e=>e.id===n.id);if(old)this.morph(old,n,{quiet:true});else layer.insertBefore(n.cloneNode(true),oldRoot);}
  const nextRoot=desired.querySelector('.study-layout');this.patch(oldRoot.querySelector('#study-top'),nextRoot.querySelector('#study-top'),{quiet:true});
  const stage=oldRoot.querySelector('#task-stage'),incoming=nextRoot.querySelector('.task-panel'),current=stage.querySelector('.task-panel:not(.outgoing-task)');
  if(current?.dataset.taskKey===incoming.dataset.taskKey){this.morph(current,incoming,{});return;}
  if(this.stepBusy)return;this.stepBusy=true;stage.setAttribute('aria-busy','true');
  const scroller=oldRoot.querySelector('#task-scroll'),oldScroll=scroller.scrollTop;
  const next=incoming.cloneNode(true);this.prepare(next);stage.style.minHeight=`${current?.getBoundingClientRect().height||0}px`;stage.append(next);stage.style.minHeight=`${Math.max(current?.getBoundingClientRect().height||0,next.getBoundingClientRect().height)}px`;
  if(current){current.classList.add('outgoing-task');current.inert=true;current.setAttribute('aria-hidden','true');current.style.top=`-${oldScroll}px`;}
  scroller.scrollTop=0;
  if(instant){current?.remove();stage.style.minHeight='';this.stepBusy=false;stage.removeAttribute('aria-busy');return;}
  const finish=next.dataset.taskKey.startsWith('finish-'),ms=finish?MOTION.finish:MOTION.next;
  if(finish)next.querySelectorAll('.result-stats>div').forEach((row,i)=>this.animate(row,[{opacity:0,transform:this.reduce?'none':'translateY(6px)'},{opacity:1,transform:'none'}],MOTION.finish,{delay:this.reduce?0:i*50}));
  await Promise.all([this.animate(next,[{opacity:0,transform:this.reduce?'none':`translateY(${finish?14:8}px)`},{opacity:1,transform:'none'}],ms),current?this.animate(current,[{opacity:1},{opacity:0,transform:this.reduce?'none':'translateY(-8px)'}],ms):Promise.resolve()]);
  current?.remove();stage.style.minHeight='';this.stepBusy=false;stage.removeAttribute('aria-busy');

 }
 patch(parent,desired,options={}){if(!parent||!desired)return;const wanted=desired.nodeType===11?[...desired.childNodes]:[...desired.childNodes];this.children(parent,wanted,options);this.prepare(parent);}
 children(parent,wanted,options){
  const previous=[...parent.childNodes].filter(n=>!n.classList?.contains('outgoing-task')),used=new Set();let cursor=parent.firstChild;
  for(const next of wanted){const key=nodeKey(next);let old=key?previous.find(n=>!used.has(n)&&nodeKey(n)===key&&same(n,next)):null;
   if(!old){if(cursor&&!used.has(cursor)&&!nodeKey(cursor)&&!key&&same(cursor,next))old=cursor;else old=previous.find(n=>!used.has(n)&&!nodeKey(n)&&!key&&same(n,next));}
   if(old){used.add(old);this.cancelRemoval(old);if(old!==cursor)parent.insertBefore(old,cursor);this.morph(old,next,options);cursor=old.nextSibling;}
   else{const node=next.cloneNode(true);parent.insertBefore(node,cursor);used.add(node);this.prepare(node);if(!options.quiet&&node.nodeType===1&&node.matches('.motion-reveal'))this.reveal(node,true);cursor=node.nextSibling;}
  }
  for(const old of previous)if(!used.has(old)&&old.parentNode===parent){if(!options.quiet&&old.nodeType===1&&old.matches('.motion-reveal'))this.removeAfterCollapse(old);else old.remove();}
 }
 morph(old,next,options){if(old.nodeType===3||old.nodeType===8){if(old.nodeValue!==next.nodeValue)old.nodeValue=next.nodeValue;return;}if(old.nodeType!==1)return;
  const wasWrong=old.classList.contains('wrong'),newWrong=next.classList.contains('wrong');
  const skipStyle=old.matches('.disclosure-body'),managedNav=old.matches('.bottom-nav');
  for(const attr of [...old.attributes])if(!next.hasAttribute(attr.name)&&!(old.tagName==='DETAILS'&&attr.name==='open')&&!(skipStyle&&attr.name==='style')&&!(managedNav&&['hidden','inert','aria-hidden'].includes(attr.name)))old.removeAttribute(attr.name);
  for(const attr of [...next.attributes])if(!(old.tagName==='DETAILS'&&attr.name==='open')&&!(skipStyle&&attr.name==='style')&&old.getAttribute(attr.name)!==attr.value)old.setAttribute(attr.name,attr.value);
  if(old.tagName==='INPUT'||old.tagName==='TEXTAREA'){if(old.value!==next.value)old.value=next.value;old.disabled=next.disabled;return;}
  if(old.tagName==='DETAILS'){this.wrapDisclosure(old);this.wrapDisclosure(next);}
  if(!old.hasAttribute('data-preserve-children')&&!old.hasAttribute('data-count'))this.children(old,[...next.childNodes],options);
  if(old.tagName==='SELECT'&&old.value!==next.value)old.value=next.value;
  if(newWrong&&!wasWrong&&!this.reduce)this.animate(old,[{transform:'translateX(0)'},{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],MOTION.pairError,{easing:'ease'});
 }
 prepare(root){if(root.nodeType!==1)return;const ds=[...(root.matches('details')?[root]:[]),...root.querySelectorAll('details')];ds.forEach(d=>this.wrapDisclosure(d));}
 wrapDisclosure(d){if(d.querySelector(':scope > .disclosure-body'))return;const s=d.querySelector(':scope > summary');if(!s)return;const body=document.createElement('div');body.className='disclosure-body';for(const n of [...d.childNodes])if(n!==s)body.append(n);d.append(body);}
 async toggleDisclosure(d){this.wrapDisclosure(d);const b=d.querySelector(':scope > .disclosure-body'),summary=d.querySelector(':scope > summary');const prior=this.disclosures.get(d);const open=prior?!prior.open:!d.open;const start=d.open?b.getBoundingClientRect().height:0;prior?.animation.cancel();d.open=true;b.style.height='auto';const target=open?b.getBoundingClientRect().height:0;b.style.overflow='hidden';summary.setAttribute('aria-expanded',String(open));const animation=b.animate(this.reduce?[{opacity:open?0:1},{opacity:open?1:0}]:[{height:`${start}px`,opacity:open?0:1},{height:`${target}px`,opacity:open?1:0}],{duration:this.duration(MOTION.reveal),easing:EASE});const token={animation,open};this.disclosures.set(d,token);await animation.finished.catch(()=>{});if(this.disclosures.get(d)!==token)return;d.open=open;b.style.height='';b.style.overflow='';this.disclosures.delete(d);}
 reveal(el,opening){const height=el.getBoundingClientRect().height,style=getComputedStyle(el),row=el.matches('.word-row'),full={height:`${height}px`,opacity:1,...(row?{paddingTop:style.paddingTop,paddingBottom:style.paddingBottom,borderBottomWidth:style.borderBottomWidth}:{})},empty={height:'0px',opacity:0,...(row?{paddingTop:'0px',paddingBottom:'0px',borderBottomWidth:'0px'}:{})};el.style.overflow='hidden';return this.animate(el,this.reduce?(opening?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}]):opening?[empty,full]:[full,empty],MOTION.reveal).then(()=>{el.style.overflow='';el.style.height='';});}
 removeAfterCollapse(el){if(this.removals.has(el))return;const h=el.getBoundingClientRect().height,style=getComputedStyle(el),row=el.matches('.word-row');el.style.overflow='hidden';const animation=el.animate(this.reduce?[{opacity:1},{opacity:0}]:[{height:`${h}px`,opacity:1,...(row?{paddingTop:style.paddingTop,paddingBottom:style.paddingBottom,borderBottomWidth:style.borderBottomWidth}:{})},{height:'0px',opacity:0,...(row?{paddingTop:'0px',paddingBottom:'0px',borderBottomWidth:'0px'}:{})}],{duration:this.duration(MOTION.reveal),easing:EASE,fill:'forwards'});this.removals.set(el,animation);animation.finished.then(()=>{if(this.removals.get(el)===animation){el.remove();this.removals.delete(el);}}).catch(()=>{});}
 cancelRemoval(el){const a=this.removals.get(el);if(a){a.cancel();this.removals.delete(el);el.style.overflow='';}}
 animateStats(root){for(const el of root.querySelectorAll('[data-count]')){const key=el.dataset.count,target=Number(el.dataset.value);if(el.dataset.value===''||!Number.isFinite(target)){el.textContent=el.dataset.empty||'—';continue;}const change=this.pending[key];if(!change){if(!this.counting.has(el))el.textContent=String(target)+(el.dataset.suffix||'');continue;}delete this.pending[key];const running=this.counting.get(el);if(running)cancelAnimationFrame(running.frame);const from=running?parseFloat(el.textContent):change.from;if(this.reduce){el.textContent=String(target)+(el.dataset.suffix||'');continue;}const start=performance.now(),job={frame:0};const tick=now=>{if(!el.isConnected){this.counting.delete(el);return;}const p=clamp((now-start)/MOTION.progress,0,1),e=1-(1-p)**3;el.textContent=String(Math.round(from+(target-from)*e))+(el.dataset.suffix||'');if(p<1)job.frame=requestAnimationFrame(tick);else this.counting.delete(el);};this.counting.set(el,job);el.textContent=String(from)+(el.dataset.suffix||'');job.frame=requestAnimationFrame(tick);}
  for(const el of root.querySelectorAll('[data-meter]')){const key=el.dataset.meter,change=this.pending[key];if(!change)continue;delete this.pending[key];const prop=el.dataset.axis==='height'?'height':'width';if(!this.reduce)this.animate(el,[{[prop]:`${change.from}%`},{[prop]:`${change.to}%`}],MOTION.progress,{easing:'ease-out'});}
 }
 scheduleSearch(callback){clearTimeout(this.searchTimer);const version=++this.searchVersion;this.searchTimer=setTimeout(()=>{if(version===this.searchVersion)callback();},MOTION.searchDelay);}
 syncList(parent,source){if(!parent)return;const wanted=[...html(source).childNodes];const ids=new Set(wanted.map(nodeKey));const old=[...parent.children],visibleLimit=(parent.closest('.word-scroll')?.getBoundingClientRect().bottom||innerHeight)+120;
  for(const node of old){if(ids.has(nodeKey(node))){this.cancelRemoval(node);continue;}if(node.getBoundingClientRect().top<visibleLimit&&node.getBoundingClientRect().bottom>0)this.removeAfterCollapse(node);else node.remove();}
  for(let i=0;i<wanted.length;i++){const desired=wanted[i],key=nodeKey(desired);let el=[...parent.childNodes].find(n=>nodeKey(n)===key&&same(n,desired));if(el){this.cancelRemoval(el);this.morph(el,desired,{quiet:true});}else{const remaining=new Set(wanted.slice(i+1).map(nodeKey));const anchor=[...parent.childNodes].find(n=>remaining.has(nodeKey(n)));el=desired.cloneNode(true);parent.insertBefore(el,anchor||null);if(el.nodeType===1&&el.getBoundingClientRect().top<visibleLimit)this.reveal(el,true);}}
 }
 async syncModal(source,key){
  if(!source){if(this.modalKey!==null)return this.closeModal();return;}
  if(this.modalKey===key){this.patch(this.modalRoot,html(source),{quiet:true});this.modalRoot.firstElementChild?.classList.add('motion-scrim');this.modalRoot.querySelector('.sheet')?.classList.add('motion-sheet');return;}
  if(this.modalKey!==null)await this.closeModal();
  this.modalKey=key;this.opener=document.activeElement;this.modalRoot.innerHTML=source;this.prepare(this.modalRoot);this.shell.inert=true;this.shell.setAttribute('aria-hidden','true');const backdrop=this.modalRoot.firstElementChild,sheet=backdrop.querySelector('.sheet');this.modalBusy=true;
  backdrop.classList.add('motion-scrim');sheet.classList.add('motion-sheet');this.bindSheetDrag(sheet,backdrop);
  sheet.querySelector('.sheet-close')?.focus({preventScroll:true});
  await Promise.all([this.animate(backdrop,[{backgroundColor:'rgba(38,55,78,0)'},{backgroundColor:'rgba(38,55,78,.27)'}],MOTION.sheet),this.animate(sheet,[{opacity:this.reduce?0:1,transform:this.reduce?'none':'translateY(100%)'},{opacity:1,transform:'none'}],MOTION.sheet)]);if(this.modalKey===key&&!this.closingModal)this.modalBusy=false;
 }
 async closeModal(){if(this.modalKey===null||this.closingModal)return this.closingModal;const backdrop=this.modalRoot.firstElementChild,sheet=backdrop?.querySelector('.sheet');if(!sheet)return;this.modalBusy=true;sheet.inert=true;const matrix=getComputedStyle(sheet).transform;const dy=this.sheetDy||(matrix!=='none'?new DOMMatrixReadOnly(matrix).m42:0),opacity=clamp(1-dy/Math.max(1,sheet.offsetHeight),0,1);sheet.getAnimations().forEach(a=>a.cancel());backdrop.getAnimations().forEach(a=>a.cancel());this.closingModal=(async()=>{await Promise.all([this.animate(backdrop,[{backgroundColor:`rgba(38,55,78,${.27*opacity})`},{backgroundColor:'rgba(38,55,78,0)'}],MOTION.sheet),this.animate(sheet,[{opacity:1,transform:`translateY(${dy}px)`},{opacity:this.reduce?0:1,transform:this.reduce?'none':`translateY(${sheet.offsetHeight+40}px)`}],MOTION.sheet)]);this.modalRoot.replaceChildren();this.modalKey=null;this.modalBusy=false;this.closingModal=null;this.sheetDy=0;this.shell.inert=false;this.shell.removeAttribute('aria-hidden');if(this.opener?.isConnected)this.opener.focus({preventScroll:true});})();return this.closingModal;}
 bindSheetDrag(sheet,backdrop){
  let drag=null;
  const start=(x,y,t,target,source,id)=>{
   if(this.modalBusy||drag)return false;
   const handle=!!target.closest('.sheet-handle');
   if(!handle&&(sheet.scrollTop>1||target.closest('button,input,textarea,select,summary,a')))return false;
   this.sheetDy=0;drag={x,y,source,id,samples:[{x:y,t}],active:handle};return true;
  };
  const move=(x,y,t)=>{
   if(!drag)return false;
   const dx=x-drag.x,dy=y-drag.y;
   if(!drag.active){
    if((Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>8)||dy<0){drag=null;return false;}
    if(dy>8)drag.active=true;
    // Claim a downward touch at the top before the browser starts native scrolling.
    if(!drag.active)return dy>0&&dy>=Math.abs(dx);
   }
   this.sheetDy=Math.max(0,dy);drag.samples.push({x:y,t});drag.samples=drag.samples.filter(p=>t-p.t<100);
   sheet.style.transform=`translateY(${this.sheetDy}px)`;sheet.style.willChange='transform';
   backdrop.style.backgroundColor=`rgba(38,55,78,${.27*clamp(1-this.sheetDy/(sheet.offsetHeight*.9),.05,1)})`;return true;
  };
  const release=async(cancelled=false)=>{
   if(!drag)return;
   const v=gestureVelocity(drag.samples),active=drag.active;drag=null;
   if(!active)return;
   if(!cancelled&&sheetGesture(this.sheetDy,v,sheet.offsetHeight)){this.onDismissModal?.();return;}
   const y=this.sheetDy;this.modalBusy=true;
   await Promise.all([this.animate(sheet,[{transform:`translateY(${y}px)`},{transform:'translateY(0)'}],240),this.animate(backdrop,[{backgroundColor:backdrop.style.backgroundColor},{backgroundColor:'rgba(38,55,78,.27)'}],240)]);
   sheet.style.transform='';sheet.style.willChange='';backdrop.style.backgroundColor='';this.sheetDy=0;this.modalBusy=false;
  };
  // A touch has its own lifecycle. Compatibility pointerup/pointercancel must
  // not finish it, and pointer capture must not hide its original handle.
  sheet.addEventListener('pointerdown',e=>{
   if(e.pointerType==='touch'||e.isPrimary===false||e.button!==0)return;
   if(start(e.clientX,e.clientY,e.timeStamp,e.target,'pointer',e.pointerId))sheet.setPointerCapture(e.pointerId);
  });
  sheet.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||drag?.source!=='pointer'||drag.id!==e.pointerId)return;if(move(e.clientX,e.clientY,e.timeStamp))e.preventDefault();});
  sheet.addEventListener('pointerup',e=>{if(e.pointerType!=='touch'&&drag?.source==='pointer'&&drag.id===e.pointerId)return release();});
  sheet.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch'&&drag?.source==='pointer'&&drag.id===e.pointerId)return release(true);});
  sheet.addEventListener('touchstart',e=>{
   if(e.touches.length!==1){if(drag?.source==='touch')return release(true);return;}
   const p=e.touches[0];start(p.clientX,p.clientY,e.timeStamp,e.target,'touch',p.identifier);
  },{passive:true});
  sheet.addEventListener('touchmove',e=>{
   if(drag?.source!=='touch')return;
   if(e.touches.length!==1)return release(true);
   const p=[...e.touches].find(p=>p.identifier===drag.id);
   if(p&&move(p.clientX,p.clientY,e.timeStamp)&&e.cancelable)e.preventDefault();
  },{passive:false});
  sheet.addEventListener('touchend',e=>{if(drag?.source==='touch'&&[...e.changedTouches].some(p=>p.identifier===drag.id))return release();});
  sheet.addEventListener('touchcancel',()=>{if(drag?.source==='touch')return release(true);});
 }
 async waitFlip(el){if(!el)return;getComputedStyle(el).transform;const animations=el.getAnimations();await Promise.all(animations.map(a=>a.finished.catch(()=>{})));}
 async cancelCard(el,dx){if(!el)return;if(this.reduce){el.style.transform='';el.style.willChange='';el.classList.remove('swipe-left','swipe-right');return;}await this.animate(el,[{transform:`translateX(${dx}px) rotate(${dx/28}deg)`},{transform:'none'}],200);el.style.transform='';el.style.willChange='';el.classList.remove('swipe-left','swipe-right');}
 async throwCard(el,direction,dx=0,velocity=0){if(!el)return;const distance=direction*(Math.max(innerWidth,el.offsetWidth)+100),ms=Math.abs(velocity)>.9?180:MOTION.card;const slope=clamp(Math.abs(velocity)*ms/Math.max(1,Math.abs(distance-dx))*.2,.05,.6),ease=`cubic-bezier(.2,${slope},.5,1)`;const under=el.parentElement.querySelector('.deck-underlay');await Promise.all([this.animate(el,this.reduce?[{opacity:1},{opacity:0}]:[{transform:`translateX(${dx}px) rotate(${dx/28}deg)`,opacity:1},{transform:`translateX(${distance}px) rotate(${direction*18}deg)`,opacity:.7}],ms,{easing:ease,fill:'forwards'}),under?this.animate(under,[{transform:this.reduce?'none':'translateY(6px) scale(.97)'},{transform:'none'}],ms):Promise.resolve()]);}
 installViewport(){let frame=0,previous=0;const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const v=window.visualViewport,h=v?.height||innerHeight,offset=v?.offsetTop||0;document.documentElement.style.setProperty('--visual-height',`${h}px`);const field=document.activeElement,typing=field?.matches('input,textarea');const inset=Math.max(0,innerHeight-h-offset);this.shell.classList.toggle('keyboard-open',typing&&inset>100);if(typing&&Math.abs(h-previous)>70)this.ensureField(field);previous=h;});};window.visualViewport?.addEventListener('resize',update);window.visualViewport?.addEventListener('scroll',update);window.addEventListener('resize',update);this.root.addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))requestAnimationFrame(()=>this.ensureField(e.target));});update();}
 ensureField(field=document.activeElement){if(!field?.matches('input,textarea')||!field.isConnected)return;const scroll=field.closest('.task-scroll,.word-scroll,.screen-layer'),r=field.getBoundingClientRect(),v=window.visualViewport,top=v?.offsetTop||0,bottom=top+(v?.height||innerHeight)-18;if(!scroll)return;const delta=r.bottom>bottom?r.bottom-bottom:r.top<top+90?r.top-top-90:0;if(delta)scroll.scrollBy({top:delta,behavior:this.reduce?'instant':'smooth'});}
 installToast(){const el=document.querySelector('#toast');let origin=null;el.addEventListener('pointerdown',e=>{if(!el.classList.contains('show'))return;origin={x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId);clearTimeout(this.toastTimer);});el.addEventListener('pointermove',e=>{if(!origin)return;const dx=e.clientX-origin.x,dy=e.clientY-origin.y;if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>15){origin=null;return;}el.style.transform=`translateX(calc(-50% + ${dx}px))`;el.style.opacity=String(clamp(1-Math.abs(dx)/240,.2,1));});el.addEventListener('pointerup',e=>{if(!origin)return;const dx=e.clientX-origin.x;origin=null;if(Math.abs(dx)>60)this.hideToast(dx>0?1:-1);else{el.style.transform='';el.style.opacity='';this.toastTimer=setTimeout(()=>this.hideToast(),1500);}});}
 showToast(text){this.toastVersion++;const el=document.querySelector('#toast');clearTimeout(this.toastTimer);el.getAnimations().forEach(a=>a.cancel());el.textContent=text;el.classList.add('show');el.style.transform='';el.style.opacity='';this.animate(el,[{opacity:0,transform:this.reduce?'translateX(-50%)':'translate(-50%,8px)'},{opacity:1,transform:'translate(-50%,0)'}],MOTION.toastIn);this.toastTimer=setTimeout(()=>this.hideToast(),2200);}
 async hideToast(direction=0){const version=this.toastVersion;const el=document.querySelector('#toast');if(!el.classList.contains('show'))return;clearTimeout(this.toastTimer);const transform=getComputedStyle(el).transform,opacity=getComputedStyle(el).opacity;await this.animate(el,[{opacity,transform},{opacity:0,transform:this.reduce?'translateX(-50%)':direction?`translateX(calc(-50% + ${direction*240}px))`:'translate(-50%,4px)'}],MOTION.toastOut);if(version!==this.toastVersion)return;el.classList.remove('show');el.style.transform='';el.style.opacity='';}
}
