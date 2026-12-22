import fs from 'node:fs';
import path from 'node:path';
import {starterDataBlock,writeStarterData} from '../src/starter-data.mjs';
const out=process.argv[2]||'/tmp/hw-starter-preview',origin='https://hidden-worlds-91b.pages.dev';
fs.mkdirSync(path.join(out,'assets'),{recursive:true});writeStarterData(out,origin);fs.copyFileSync('assets/starter-data.css',path.join(out,'assets/starter-data.css'));
for(const l of ['ja','en']){
 const p=path.join(out,l==='ja'?'start':'en/start');fs.mkdirSync(p,{recursive:true});
 fs.writeFileSync(path.join(p,'index.html'),'<!doctype html><html lang="'+l+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/assets/starter-data.css"><style>body{margin:16px;font:16px system-ui;max-width:100%;}*{box-sizing:border-box}a{color:#205845}</style><main>'+starterDataBlock(l,origin)+'</main></html>');
}
