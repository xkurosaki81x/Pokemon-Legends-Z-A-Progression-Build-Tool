import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
const base='/Pokemon-Legends-Z-A-Progression-Build-Tool/';
const mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.txt':'text/plain; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    if(!url.pathname.startsWith(base))return res.writeHead(404).end();
    const rel=decodeURIComponent(url.pathname.slice(base.length))||'index.html';
    // Deliberately seed a prior-release cache without registering a worker.
    if(rel==='__ci_seed.html')return res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>CI cache seed</title>');
    const target=path.resolve(root,rel);
    if(!target.startsWith(path.resolve(root)+path.sep)||rel.split('/').some(s=>s.startsWith('.'))||rel.startsWith('tests/'))return res.writeHead(403).end();
    if(!Object.hasOwn(mime,path.extname(target)))return res.writeHead(404).end();
    const contents=await fs.readFile(target);
    res.writeHead(200,{'Content-Type':mime[path.extname(target)],'Cache-Control':'no-store'}).end(contents);
  }catch{res.writeHead(404).end();}
});
server.listen(4173,'127.0.0.1',()=>console.log('CI static server ready'));
