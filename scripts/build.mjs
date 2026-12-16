import './render-travel-map.mjs';
import {mkdir, copyFile, cp} from 'node:fs/promises';
await mkdir('dist', {recursive:true});
for (const file of ['index.html', 'manifest.webmanifest', 'style.css', 'places.js', 'trip-data.js', 'app.js', 'language-switch.js', 'print-options.js']) await copyFile(file, `dist/${file}`);
await cp('assets', 'dist/assets', {recursive:true});
for(const language of ['en','es'])await cp(language, `dist/${language}`, {recursive:true});
console.log('Static site built in dist/');
