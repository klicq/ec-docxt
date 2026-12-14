import { safeLanguage } from './languages'
import { defaultTemplates, defaults, makeSeedDocs, seedPdf, type Doc, type Prefs, type Template } from './data'
const DB='docriva-files',STORE='files'
function openDb():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore(STORE);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
export async function putFile(id:string,blob:Blob){const db=await openDb();return new Promise<void>((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(blob,id);tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(tx.error)}})}
export async function getFile(id:string){const db=await openDb();return new Promise<Blob|undefined>((resolve,reject)=>{const tx=db.transaction(STORE,'readonly'),req=tx.objectStore(STORE).get(id);req.onsuccess=()=>{db.close();resolve(req.result as Blob|undefined)};req.onerror=()=>{db.close();reject(req.error)}})}
export async function deleteFile(id:string){const db=await openDb();return new Promise<void>((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id);tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(tx.error)}})}
export async function clearFiles(){const db=await openDb();return new Promise<void>((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).clear();tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(tx.error)}})}
const read=<T,>(key:string,fallback:T):T=>{try{const s=localStorage.getItem(key);return s?JSON.parse(s) as T:fallback}catch{return fallback}}
export function loadState(){return {docs:read<Doc[]>('docriva-docs',makeSeedDocs()),templates:read<Template[]>('docriva-templates',defaultTemplates),prefs:loadPrefs()}}
export function saveState(docs:Doc[],templates:Template[],prefs:Prefs){localStorage.setItem('docriva-docs',JSON.stringify(docs));localStorage.setItem('docriva-templates',JSON.stringify(templates));localStorage.setItem('docriva-prefs',JSON.stringify(prefs))}
export async function ensureSeedFiles(docs:Doc[]){const sizes:Record<string,number>={};for(const doc of docs.filter(d=>d.id.startsWith('seed-')&&d.file)){let blob=await getFile(doc.id);if(!blob){blob=await seedPdf(doc);await putFile(doc.id,blob)}sizes[doc.id]=blob.size}return sizes}
export function exportBlob(name:string,data:string,type:string){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)}
export function csv(rows:Record<string,unknown>[]){if(!rows.length)return '';const keys=Object.keys(rows[0]);return [keys.join(','),...rows.map(r=>keys.map(k=>`"${String(r[k]??'').replaceAll('"','""')}"`).join(','))].join('\r\n')}

function loadPrefs(){const prefs=read<Prefs>('docriva-prefs',defaults);return {...prefs,language:safeLanguage(prefs.language)}}
