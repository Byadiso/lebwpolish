// Static Gosia clips first; no remote synthesis service or API key.
import {normalizeAudioText,indexedClip,recoverClip} from './gosiaLookup.js';
export {normalizeAudioText};
let active, manifest;
const listeners=new Set();
export function subscribeAudio(fn){listeners.add(fn);fn(Boolean(active));return ()=>listeners.delete(fn);}
function notify(){for(const fn of listeners)fn(Boolean(active));}
export function stopAudio(){const old=active;active=null;old?.stop();globalThis.speechSynthesis?.cancel();notify();}
export function playAudio(text,{rate=1,lang='pl-PL',onStart=()=>{},onEnd=()=>{},onError=()=>{if(typeof window!=='undefined')window.dispatchEvent(new Event('lebw:audio-error'));},onSource=()=>{},onTime=()=>{}}={}){
 if(typeof text!=='string'||!text.trim())return;
 stopAudio(); let audio,utterance,fallbackStarted=false; const token={stop(){if(audio){audio.pause();audio.removeAttribute('src');audio.load();}onEnd();}};active=token;notify();
 const finish=(error=false)=>{if(active!==token)return;active=null;if(error&&audio){audio.pause();audio.removeAttribute('src');audio.load();}notify();onEnd();if(error)onError();};
 const fallback=()=>{if(active!==token||fallbackStarted)return;fallbackStarted=true;try{const synth=globalThis.speechSynthesis;if(!synth||!globalThis.SpeechSynthesisUtterance)return finish(true);utterance=new SpeechSynthesisUtterance(text);utterance.lang=lang;utterance.rate=rate;const voice=synth.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2).toLowerCase()));if(voice)utterance.voice=voice;utterance.onstart=()=>{if(active===token){onSource('browser');onStart();}};utterance.onend=()=>finish();utterance.onerror=()=>finish(true);synth.speak(utterance);}catch{finish(true);}};
 const cancel=()=>{if(active===token)stopAudio();};
 if(!lang.toLowerCase().startsWith('pl')){fallback();return cancel;}
 const base=import.meta.env?.BASE_URL||'/';
 manifest??=fetch(`${base}audio/gosia/manifest.json`,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Audio index unavailable');return r.json();}).catch(()=>{manifest=null;return {};});
 const release=()=>{if(audio){audio.onerror=null;audio.onended=null;audio.pause();audio.removeAttribute('src');audio.load();audio=null;}};
 const recover=()=>{if(active!==token)return;release();manifest=null;onTime(0,0);fallback();};
 manifest.then(async map=>{if(active!==token)return;let file=indexedClip(map,text);if(!file){manifest=null;file=await recoverClip(text,`${base}audio/gosia/`);}if(active!==token)return;if(!file)return recover();try{audio=new Audio(`${base}audio/gosia/${file}`);audio.playbackRate=rate;audio.preservesPitch=true;const clip=audio;audio.ontimeupdate=()=>{if(active===token&&audio===clip)onTime(clip.currentTime,clip.duration);};audio.onloadedmetadata=audio.ontimeupdate;audio.onended=()=>{if(audio===clip)finish();};audio.onerror=()=>{if(audio===clip)recover();};await clip.play();if(active===token&&audio===clip){onSource('gosia');onStart();}}catch{recover();}}).catch(recover);
 cancel.pause=()=>{if(active!==token)return;if(audio&&!audio.error)audio.pause();else globalThis.speechSynthesis?.pause();};
 cancel.resume=()=>{if(active!==token)return;if(audio&&!audio.error)audio.play().catch(recover);else globalThis.speechSynthesis?.resume();};
 cancel.seek=t=>{if(active===token&&audio&&Number.isFinite(audio.duration))audio.currentTime=t;};
 cancel.setRate=r=>{if(active===token&&audio)audio.playbackRate=r;};
 return cancel;
}
