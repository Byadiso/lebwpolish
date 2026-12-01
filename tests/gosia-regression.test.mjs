import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {playAudio,stopAudio,normalizeAudioText} from '../src/lib/polishAudio.js';
import {VALID_SLOT_SENTENCES} from '../src/pages/PolishArena/data.js';
import {GRAMMAR_GUIDE} from '../src/data/grammarGuide.js';
const entries=new Set(JSON.parse(fs.readFileSync(new URL('../scripts/gosia-texts.json',import.meta.url))));
test('all curated Arena sentences and grammar examples collected',()=>{
 for(const triple of VALID_SLOT_SENTENCES)assert.ok(entries.has(normalizeAudioText(triple.map(x=>x.pl).join(' '))));
 for(const g of Object.values(GRAMMAR_GUIDE))for(const e of g.examples){assert.ok(e[2]);assert.ok(entries.has(normalizeAudioText(e[0])));}
});
test('new conjugation and Cloze audio collected',()=>{
 const groups=JSON.parse(fs.readFileSync(new URL('../scripts/gosia-coverage.json',import.meta.url)));
 assert.ok(groups['Verb Workshop'].includes('Mieszkam'));
 assert.ok(groups['Cloze Lab'].length>=154);
 const html=fs.readFileSync(new URL('../public/cloze-b1.html',import.meta.url),'utf8');
 assert.ok(html.includes('speechSynthesis'));assert.ok(html.includes('indexedClip(map,text)'));
});
test('Gosia preferred; missing or failed recording falls back once',async()=>{
 const originals={fetch:globalThis.fetch,Audio:globalThis.Audio,speechSynthesis:globalThis.speechSynthesis,SpeechSynthesisUtterance:globalThis.SpeechSynthesisUtterance};
 let spoken=0,attempts=0,fail=false;
 globalThis.fetch=async()=>({ok:true,json:async()=>({'Existing clip':'a'.repeat(64)+'.mp3'})});
 globalThis.Audio=class {pause(){} removeAttribute(){} load(){} async play(){attempts++;if(fail){this.onerror?.();throw Error('missing');}}};
 globalThis.SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};
 globalThis.speechSynthesis={cancel(){},getVoices(){return []},speak(u){spoken++;u.onstart?.();u.onend?.();}};
 try{
 const source=text=>new Promise(resolve=>playAudio(text,{onSource:resolve,onError:()=>resolve('error')}));
 assert.equal(await source('Existing clip'),'gosia');assert.equal(spoken,0);
 fail=true;assert.equal(await source('Existing clip'),'browser');assert.equal(spoken,1);
 assert.equal(await source('Missing regression clip'),'browser');assert.equal(spoken,2);assert.ok(attempts>=2);
 }finally{stopAudio();Object.assign(globalThis,originals);}
});
test('legacy manifest keys and deterministic filenames are recovered',async()=>{
 const {indexedClip,hashedClip}=await import('../src/lib/gosiaLookup.js');
 const file='b'.repeat(64)+'.mp3';assert.equal(indexedClip({'  zażółć  ':file},'zażółć'),file);
 const {createHash}=await import('node:crypto');assert.equal(await hashedClip('  zażółć  '),createHash('sha256').update('zażółć').digest('hex')+'.mp3');
 assert.equal(fs.readFileSync(new URL('../public/gosia-lookup.js',import.meta.url),'utf8'),fs.readFileSync(new URL('../src/lib/gosiaLookup.js',import.meta.url),'utf8'));
});

test('unindexed missing clip falls back and retry reads refreshed manifest',async()=>{
 const originals={fetch:globalThis.fetch,Audio:globalThis.Audio,speechSynthesis:globalThis.speechSynthesis,SpeechSynthesisUtterance:globalThis.SpeechSynthesisUtterance};
 let available=false, attempts=0;
 globalThis.fetch=async(url,opts)=>opts?.method==='HEAD'?{ok:true,headers:new Headers({'content-type':'text/html'})}:{ok:true,json:async()=>available?{'Retry clip':'c'.repeat(64)+'.mp3'}:{}};
 globalThis.Audio=class{pause(){} removeAttribute(){} load(){} async play(){attempts++;}};
 globalThis.SpeechSynthesisUtterance=class{};globalThis.speechSynthesis={cancel(){},getVoices(){return []},speak(u){u.onstart?.();u.onend?.();}};
 try{const source=()=>new Promise(resolve=>playAudio('Retry clip',{onSource:resolve,onError:()=>resolve('error')}));
 assert.equal(await source(),'browser');assert.equal(attempts,0);available=true;assert.equal(await source(),'gosia');assert.equal(attempts,1);
 }finally{stopAudio();Object.assign(globalThis,originals);}
});
