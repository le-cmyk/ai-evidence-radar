import {readFile,writeFile,readdir} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const read = name => readFile(new URL('worker/'+name,root),'utf8');
const strip = source => source.replace(/^import .*;$/gm,'').replace(/^export (?!default )/gm,'');
const scoped = (source,exports) => 'const {'+exports+'} = (()=>{\n'+strip(source)+'\nreturn {'+exports+'};\n})();';
const tracks={},narrations={}
for(const file of await readdir(new URL('worker/audio/',root))){
 if(!file.endsWith('.json'))continue
 const id=file.slice(0,-5)
 narrations[id]=JSON.parse(await read('audio/'+file))
 tracks[id]=(await readFile(new URL('worker/audio/'+id+'.webm',root))).toString('base64')
}
const parts=[
 'const tracks='+JSON.stringify(tracks)+';',
 strip(await read('narration.mjs')),
 'const modules='+JSON.stringify({'/software.js':await read('software.js'),'/three.js':await read('three.js'),'/world.js':await read('world.js')})+';',
 'const art="'+(await readFile(new URL('worker/islands.webp',root))).toString('base64')+'";',
 'const client='+JSON.stringify('const narrations='+JSON.stringify(narrations)+';\n'+await read('temml.min.js')+';\n'+await read('notation.js')+';\n'+await read('diagrams.js')+';'+await read('player.js')+'\n'+await read('explore.js')+'\n'+await read('client.js'))+';',
 strip(await read('systems.mjs')),strip(await read('lessons.mjs')),strip(await read('paths.mjs')),strip(await read('rounds.mjs')),strip(await read('practice.mjs')),strip(await read('quiz.mjs')),strip(await read('crossings.mjs')),strip(await read('atlas.mjs')),strip(await read('lab.mjs')),
 scoped(await read('research.mjs'),'research,benchmarkSnapshots,releaseCatalog'),
 strip(await read('styles.mjs')),
 strip(await read('views.mjs')),
 strip(await read('knowledge.mjs')),
 strip(await read('index.js'))
];
await writeFile(new URL('dist/server/index.js',root),parts.join('\n'));
