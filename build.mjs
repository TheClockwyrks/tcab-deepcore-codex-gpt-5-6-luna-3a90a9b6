import {cp, mkdir, rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist',{recursive:true});
await cp('index.html','dist/index.html'); await mkdir('dist/src',{recursive:true}); await cp('src/style.css','dist/src/style.css'); await cp('src/main.js','dist/src/main.js'); await cp('assets','dist/assets',{recursive:true});
