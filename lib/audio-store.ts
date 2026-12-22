const DB_NAME = "azhyro-audio";
const STORE_NAME = "tracks";
export type StoredAudioTrack = { id: string; name: string; mimeType: string; sizeBytes: number; durationMs: number; savedAt: number };
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open(DB_NAME,1);
    request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE_NAME))request.result.createObjectStore(STORE_NAME);};
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error??new Error("Could not open audio storage."));
  });
}
export async function saveAudioTrack(id:string,file:File):Promise<void>{
  const db=await openDb();
  await new Promise<void>((resolve,reject)=>{const tx=db.transaction(STORE_NAME,"readwrite");tx.objectStore(STORE_NAME).put(file,id);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error??new Error("Could not save audio."));tx.onabort=()=>reject(tx.error??new Error("Audio save was cancelled."));});
  db.close();
}
export async function getAudioTrack(id:string):Promise<Blob|null>{
  const db=await openDb();
  const result=await new Promise<Blob|null>((resolve,reject)=>{const request=db.transaction(STORE_NAME,"readonly").objectStore(STORE_NAME).get(id);request.onsuccess=()=>resolve((request.result as Blob|undefined)??null);request.onerror=()=>reject(request.error??new Error("Could not load audio."));});
  db.close();return result;
}
export async function deleteAudioTrack(id:string):Promise<void>{
  const db=await openDb();
  await new Promise<void>((resolve,reject)=>{const tx=db.transaction(STORE_NAME,"readwrite");tx.objectStore(STORE_NAME).delete(id);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error??new Error("Could not delete audio."));});
  db.close();
}
