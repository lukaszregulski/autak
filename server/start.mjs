// One Render service, two games: each game's server is its own process on an inner port, and this one passes connections on by path.
// /ws -> classic (the address its published page already uses), /city/ws -> the new game (sees plain /ws)
import http from 'http';import net from 'net';import path from 'path';import {spawn} from 'child_process';import {fileURLToPath} from 'url';
const dir=path.dirname(fileURLToPath(import.meta.url)),GAMES=[{path:'/ws',file:'classic/server.mjs',port:20481},{path:'/city/ws',file:'city/server.mjs',port:20482}];let closing=false;
const run=g=>{g.p=spawn(process.execPath,[path.join(dir,g.file)],{env:{...process.env,PORT:String(g.port)},stdio:'inherit'});g.p.on('exit',c=>{if(!closing){console.log(g.file,'stopped',c);g.wait=Math.min(60000,(g.wait||500)*2);setTimeout(run,g.wait,g)}})};GAMES.forEach(run);
// healthy once both games have answered; later a crash of one restarts only that one
const up=g=>g.ok||new Promise(ok=>{const s=net.connect(g.port,'127.0.0.1',()=>{s.destroy();ok(g.ok=true)});s.on('error',()=>ok(false))});
const srv=http.createServer(async(q,s)=>{if(!['/autak','/city/autak'].includes((q.url||'').split('?')[0])){s.writeHead(404);return s.end()}const ok=(await Promise.all(GAMES.map(up))).every(Boolean);s.writeHead(ok?200:503,{'content-type':'application/json','cache-control':'no-store'});s.end('{"autak":1}')});
srv.on('upgrade',(q,a,head)=>{a.on('error',()=>{});const g=GAMES.find(g=>g.path==(q.url||'').split('?')[0]);if(!g)return a.destroy();
  const b=net.connect(g.port,'127.0.0.1',()=>{let h=`GET /ws HTTP/1.1\r\n`;for(let i=0;i<q.rawHeaders.length;i+=2)h+=q.rawHeaders[i]+': '+q.rawHeaders[i+1]+'\r\n';b.write(h+'\r\n');if(head.length)b.write(head);a.setNoDelay(true);b.setNoDelay(true);a.pipe(b).pipe(a)});b.on('error',()=>a.destroy());a.on('close',()=>b.destroy());b.on('close',()=>a.destroy())});
srv.listen(+process.env.PORT||8080);for(const s of ['SIGTERM','SIGINT'])process.on(s,()=>{closing=true;for(const g of GAMES)g.p.kill();process.exit()});
