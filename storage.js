import {STORAGE_KEY,freshState,validateImport} from './engine.js';

export const BACKUP_KEY='econ-english-lab-last-good-v1';
export const ARCHIVE_KEY='econ-english-lab-before-recovery-v1';
export const TAB_BACKUP_KEY='econ-english-lab-tab-backup-v1';
const ACK_KEY='econ-english-lab-recovery-ack-v1';
const LEGACY_BACKUP_KEY='econ-before-mobile-v2';
export function progressInfo(s){const entries=Object.values(s.items);return {tasks:entries.filter(x=>x.attempts>0).length,attempts:entries.reduce((n,x)=>n+x.attempts,0),history:s.history.length,xp:s.xp,last:Math.max(0,...entries.map(x=>x.last||0).filter(x=>x>0&&x<=8640000000000000),...s.history.map(x=>x.at||0).filter(x=>x>0&&x<=8640000000000000))};}
const hasProgress=s=>{const p=progressInfo(s);return p.attempts>0||p.history>0||p.xp>0;};
const retains=(next,previous)=>Object.entries(previous.items).every(([id,x])=>(next.items[id]?.attempts||0)>=x.attempts);
const priority=s=>{const p=progressInfo(s);return [p.attempts,p.history,p.xp,p.last];};
const better=(a,b)=>{const x=priority(a),y=priority(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return x[i]>y[i];return false;};
const fingerprint=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(16);};
const identity=s=>JSON.stringify({...s,createdAt:0});

export class ProgressVault{
 constructor(tasks,{local=()=>localStorage,tab=()=>sessionStorage}={}){this.tasks=tasks;this.local=local;this.tab=tab;this.blocked=false;}
 decode(raw){try{if(!raw)return null;const input=JSON.parse(raw),state=validateImport(input,this.tasks);if(Number.isFinite(input.createdAt)&&input.createdAt>0)state.createdAt=input.createdAt;return state;}catch{return null;}}
 inspect(){
  const records=[],errors=[];let raw=null,available=true,ack=null;
  const read=(access,key,label,primary=false)=>{try{const value=access().getItem(key);if(primary)raw=value;if(value!==null)records.push({key,label,raw:value,state:this.decode(value)});return value;}catch{errors.push(label);if(primary)available=false;return null;}};
  read(this.local,STORAGE_KEY,'Текущее сохранение',true);
  read(this.local,BACKUP_KEY,'Автоматическая копия');
  read(this.local,LEGACY_BACKUP_KEY,'Копия до обновления дизайна');
  read(this.local,ARCHIVE_KEY,'Данные до восстановления');
  read(this.tab,TAB_BACKUP_KEY,'Копия открытой вкладки');
  try{const active=JSON.parse(this.tab().getItem('econ-active')||'null');if(active?.before){const value=JSON.stringify(active.before);records.push({key:'econ-active.before',label:'Перед последним ответом',raw:value,state:this.decode(value)});}}catch{}
  try{ack=this.local().getItem(ACK_KEY);}catch{}
  const primary=records.find(x=>x.key===STORAGE_KEY),state=primary?.state||freshState(),seen=new Set([identity(state)]),candidates=[];
  for(const r of records){if(!r.state||!hasProgress(r.state)||seen.has(identity(r.state)))continue;seen.add(identity(r.state));candidates.push({...r,info:progressInfo(r.state)});}
  candidates.sort((a,b)=>better(a.state,b.state)?-1:better(b.state,a.state)?1:0);
  const signature=fingerprint(String(raw)+'|'+candidates.map(c=>identity(c.state)).join('|'));
  const invalid=raw!==null&&!primary?.state;
  const missingProgress=!hasProgress(state)&&candidates.length>0;
  return {state,raw,available,invalid,candidates,errors,signature,blocked:(!available||invalid||missingProgress)&&ack!==signature};
 }
 load(){const result=this.inspect();this.blocked=result.blocked;return result;}
 preserveBest(raw){const value=this.decode(raw);if(!value||!hasProgress(value))return;try{const local=this.local(),old=this.decode(local.getItem(BACKUP_KEY));if(!old||better(value,old))local.setItem(BACKUP_KEY,raw);}catch{}}
 save(state,{replace=false}={}){
  if(this.blocked&&!replace)throw Error('Сначала проверь найденные сохранения.');
  const local=this.local(),oldRaw=local.getItem(STORAGE_KEY),old=this.decode(oldRaw);
  if(!replace&&oldRaw!==null&&!old){this.blocked=true;throw Error('Старое сохранение не читается. Оно не перезаписано.');}
  if(!replace&&old&&!retains(state,old)){this.blocked=true;throw Error('В браузере найден более полный прогресс. Он не перезаписан.');}
  // An explicit restore/import/reset keeps the exact previous bytes, including malformed data.
  if(replace&&oldRaw!==null)local.setItem(ARCHIVE_KEY,oldRaw);
  this.preserveBest(oldRaw);
  const raw=JSON.stringify(state);local.setItem(STORAGE_KEY,raw);
  this.preserveBest(raw);
  try{this.tab().setItem(TAB_BACKUP_KEY,raw);}catch{}
  this.blocked=false;
  if(replace){try{local.setItem(ACK_KEY,this.inspect().signature);}catch{}}
  return true;
 }
 report(){const r=this.inspect();return {version:1,checkedAt:new Date().toISOString(),storageAvailable:r.available,currentReadable:!!this.decode(r.raw),current:progressInfo(r.state),backups:r.candidates.map(c=>({source:c.label,...c.info})),readErrors:r.errors};}
}
