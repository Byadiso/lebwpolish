import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {tasks} from '../src/data/skillPractice.js';
import {words} from '../src/data/wordBank.js';
import {B1_BLOCKS,B1_CARD_IDS} from '../src/data/b1VocabularyBlocks.js';
import {DIAGNOSTIC} from '../src/data/b1Readiness.js';
import {casePractice} from '../src/data/casePractice.js';
import {GRAMMAR_VAULT} from '../src/data/grammarVault.js';
import {GRAMMAR_GUIDE} from '../src/data/grammarGuide.js';
import {READING_VAULT} from '../src/data/readingVault.js';
import {FORGE_DATA} from '../src/data/ForgeData.js';
import {missions} from '../src/data/journey.js';
import {missions as scenarios} from '../src/data/MissionData.js';
import {VALID_SLOT_SENTENCES} from '../src/pages/PolishArena/data.js';
const unique=a=>assert.equal(new Set(a.map(x=>x.id)).size,a.length);
test('unique stable content IDs',()=>{for(const a of [tasks,words,B1_BLOCKS,DIAGNOSTIC,GRAMMAR_VAULT,READING_VAULT,FORGE_DATA,missions,scenarios])unique(a);assert.equal(new Set(B1_CARD_IDS).size,B1_CARD_IDS.length)});
test('choice answers and required content fields',()=>{for(const t of tasks){assert.ok(t.prompt&&t.feedback);if(t.options){assert.ok(t.correct>=0&&t.correct<t.options.length);assert.equal(new Set(t.options).size,t.options.length)}}for(const t of DIAGNOSTIC)assert.ok(t.answer>=0&&t.answer<t.options.length);for(const c of Object.values(casePractice))for(const q of c.questions)assert.ok(q.options.includes(q.correct));for(const b of B1_BLOCKS)for(const c of b.cards)assert.ok(c.options.includes(c.answer));});
test('grammar lesson and guide compatibility',()=>{for(const l of GRAMMAR_VAULT){const g=GRAMMAR_GUIDE[l.id];assert.ok(g?.title&&g.examples.length>=2&&g.check);assert.ok(l.challenge.options.includes(l.challenge.correct));assert.ok(g.check[2]>=0&&g.check[2]<g.check[1].length)}});
test('reading and sentence-building data',()=>{for(const r of READING_VAULT){assert.ok(r.text&&r.glossary);for(const q of r.questions)assert.ok(q.options.includes(q.correct))}for(const f of FORGE_DATA){assert.ok(f.correctSequence.length&&f.distractors.length);if(f.id.startsWith('deep-'))assert.equal(f.correctSequence.join(' '),f.translation.replace(/[.,]/g,''))}for(const s of VALID_SLOT_SENTENCES){assert.equal(s.length,3);assert.ok(s.every(x=>x.pl&&x.en));}});
test('cloze actual validator and scheduling',()=>{const html=fs.readFileSync(new URL('../public/cloze-b1.html',import.meta.url),'utf8');const data=JSON.parse(html.match(/<script id="starter-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);const ctx=vm.createContext({});vm.runInContext(html.match(/<script id="cloze-core">([\s\S]*?)<\/script>/)[1],ctx);const c=ctx.ClozeCore;const state=c.fresh(data);assert.equal(state.sentences.length,data.length);for(const row of state.sentences)assert.equal(c.blankParts(row)[1].toLowerCase(),row.targetWord.toLowerCase());assert.ok(c.plan(state).newIds.length>0);});

test('phase two content cross references and writing word targets',()=>{
 const newWords=words.filter(w=>w.id.startsWith('phase2-'));
 assert.equal(new Set(newWords.map(w=>w.pl.toLowerCase())).size,newWords.length);
 for(const w of newWords)assert.ok(B1_CARD_IDS.includes(w.id+'-card'));
 const html=fs.readFileSync(new URL('../public/cloze-b1.html',import.meta.url),'utf8');
 const get=id=>JSON.parse(html.match(new RegExp('<script id="'+id+'" type="application/json">([\\s\\S]*?)</script>'))[1]);
 const hints=get('grammar-hints'),topics=get('sentence-topics');
 for(const row of get('starter-data').filter(x=>x.id.startsWith('phase2-'))){assert.ok(hints[row.id]&&topics[row.id]);assert.ok(tasks.some(t=>t.id===row.id));assert.ok(missions.some(t=>t.id===row.id));}
 const writing=fs.readFileSync(new URL('../src/pages/WritingStudio.jsx',import.meta.url),'utf8');
 const prompts=JSON.parse(writing.match(/prompts\.push\(\.\.\.(\[[^\n]+\])\);/)[1]);
 const models=JSON.parse(writing.match(/Object\.assign\(models,(\{[^\n]+\})\);/)[1]);
 for(const p of prompts){const count=[p.opening,models[p.id],p.ending].join(' ').trim().split(/\s+/).length;assert.ok(count>=p.min&&count<=p.max,`${p.id}: ${count}`);}
});

test('consolidated release additions preserve valid data',()=>{
 assert.equal(missions.length,90);assert.equal(GRAMMAR_VAULT.length,43);
 for(const w of words.filter(w=>w.id.startsWith('final-word-')))assert.ok(B1_CARD_IDS.includes(w.id+'-card'));
 const source=fs.readFileSync(new URL('../src/pages/KoniugacjaMaster.jsx',import.meta.url),'utf8');
 const data=source.slice(source.indexOf('const CONJUGATION_DATA ='),source.indexOf('CONJUGATION_DATA["group-m"].verbs.push'));
 const additions=[...source.matchAll(/^CONJUGATION_DATA\[.*?\]\.verbs\.push\((\{.*\})\);$/gm)].map(m=>JSON.parse(m[1]));
 assert.equal(new Set(additions.map(v=>v.infinitive)).size,additions.length);
 for(const v of additions){assert.equal(v.present.length,6);assert.ok(v.past.length>=7&&v.future.length>=2);for(const row of [...v.present,...v.past,...v.future])assert.ok(row.form&&row.example&&row.person)}
 const writing=fs.readFileSync(new URL('../src/pages/WritingStudio.jsx',import.meta.url),'utf8');
 const prompts=[...writing.matchAll(/prompts\.push\(\.\.\.(\[[^\n]+\])\);/g)].map(m=>JSON.parse(m[1])).flat().filter(p=>p.id.startsWith('final-'));
 const models=Object.assign({},...[...writing.matchAll(/Object\.assign\(models,(\{[^\n]+\})\);/g)].map(m=>JSON.parse(m[1])));
 assert.equal(prompts.length,4);for(const p of prompts){const n=[p.opening,models[p.id],p.ending].join(' ').trim().split(/\s+/).length;assert.ok(n>=p.min&&n<=p.max)}
});
