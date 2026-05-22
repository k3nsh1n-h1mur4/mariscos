import  path  from 'node:path';
import  url  from 'node:url';
import { readFile } from 'node:fs';

import { readdir } from 'node:fs/promises';

const __dirname = path.basename('/Users/isaacacervanteschaires/Dev/mariscos/src/assets/');
const filesUrl = url.pathToFileURL(__dirname)

console.log(typeof(__dirname))
console.log(typeof(filesUrl))
console.log(filesUrl.href)


export const files = await readdir('/Users/isaacacervanteschaires/Dev/mariscos/src/assets/');
