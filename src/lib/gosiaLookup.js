// Shared lookup for the application and standalone Cloze page.
export const normalizeAudioText = text => text.normalize('NFC').trim().replace(/\s+/gu,' ');
const valid = file => typeof file === 'string' && /^[a-f0-9]{64}\.mp3$/.test(file);
export function indexedClip(map,text){
 const key=normalizeAudioText(text);
 if(valid(map?.[key]))return map[key];
 if(valid(map?.[text]))return map[text];
 for(const [old,file] of Object.entries(map||{}))if(valid(file)&&normalizeAudioText(old)===key)return file;
}
export async function hashedClip(text){
 if(!globalThis.crypto?.subtle)return undefined;
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalizeAudioText(text)));
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')+'.mp3';
}

// A guessed filename is not evidence that a recording exists.
export async function recoverClip(text,base){
 const file=await hashedClip(text);if(!file)return;
 try{const response=await fetch(`${base}${file}`,{method:'HEAD',cache:'no-cache'});
 const type=response.headers?.get('content-type')||'';
 if(response.ok&&/^(audio\/|application\/octet-stream)/i.test(type))return file;
 }catch{}
}
