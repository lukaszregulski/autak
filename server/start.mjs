// One Render service, two games. Each game's server is its own process on an inner port, and this one passes connections on by path:
// /ws -> AUTAK (the address its published page already uses), /city/ws -> Citydrome (its server sees plain /ws).
// A game's server starts when somebody first asks for that game: starting takes seconds of work, and the free machine is slow, so the game that nobody plays must not take time from the other.
import http from 'http';import net from 'net';import path from 'path';import {spawn} from 'child_process';import {fileURLToPath} from 'url';
const dir=path.dirname(fileURLToPath(import.meta.url)),GAMES=[{path:'/ws',wake:'/autak',file:'classic/server.mjs',port:20481},{path:'/city/ws',wake:'/city/autak',file:'city/server.mjs',port:20482}];let closing=false;
const run=g=>{if(g.p||closing)return;g.p=spawn(process.execPath,[path.join(dir,g.file)],{env:{...process.env,PORT:String(g.port)},stdio:'inherit'});console.log(g.file,'started');
  g.p.on('exit',c=>{if(closing)return;console.log(g.file,'stopped',c);g.wait=Math.min(60000,(g.wait||500)*2);setTimeout(()=>{g.p=null;run(g)},g.wait)})};
// players: open connections to AUTAK and to Citydrome, so that an update can wait until nobody plays
// the page asks its wake address before it opens a room. Render's own health check asks /autak too and must not start a game
const srv=http.createServer((q,s)=>{const u=(q.url||'').split('?')[0],g=GAMES.find(g=>g.wake==u);if(!g){s.writeHead(404);return s.end()}if(!/^Render/i.test(q.headers['user-agent']||''))run(g);s.writeHead(200,{'content-type':'application/json','cache-control':'no-store'});s.end(JSON.stringify({autak:1,players:GAMES.map(g=>g.n||0)}))});
// connects to the game's server, trying again while it is still starting
const reach=(g,a,until,ok)=>{if(a.destroyed)return;const b=net.connect(g.port,'127.0.0.1');b.once('connect',()=>{b.removeAllListeners('error');ok(b)});b.once('error',()=>{b.destroy();if(Date.now()<until)setTimeout(reach,250,g,a,until,ok);else a.destroy()})};
srv.on('upgrade',(q,a,head)=>{a.on('error',()=>{});const g=GAMES.find(g=>g.path==(q.url||'').split('?')[0]);if(!g)return a.destroy();run(g);
  reach(g,a,Date.now()+25000,b=>{let h='GET /ws HTTP/1.1\r\n';for(let i=0;i<q.rawHeaders.length;i+=2)h+=q.rawHeaders[i]+': '+q.rawHeaders[i+1]+'\r\n';b.on('error',()=>a.destroy());b.write(h+'\r\n');if(head.length)b.write(head);a.setNoDelay(true);b.setNoDelay(true);a.pipe(b).pipe(a);g.n=(g.n||0)+1;a.once('close',()=>g.n--);a.on('close',()=>b.destroy());b.on('close',()=>a.destroy())})});
srv.listen(+process.env.PORT||8080);for(const s of ['SIGTERM','SIGINT'])process.on(s,()=>{closing=true;for(const g of GAMES)g.p?.kill();process.exit()});
