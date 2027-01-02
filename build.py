"""Reapply Citydrome extensions to the shipped 0.53 game, then refresh both manifests."""
import hashlib
import json
from pathlib import Path
import re
import subprocess

base = Path('assets/game.8296b00bb9.js')
assert hashlib.sha256(base.read_bytes()).hexdigest().startswith('8296b00bb9')
game = base.read_text()

def hook(old, new):
    global game
    if game.count(old) != 1:
        raise ValueError(f'Expected one hook for {old!r}, found {game.count(old)}')
    game = game.replace(old, new)

# Generate built-in tracks on demand, retaining the original card distances.
hook('track:new Un(r,o0(r))', 'len:club.lengths[r.id]*100,get track(){return this.cachedTrack??=new Un(r,o0(r))}')
hook('P0=18.2,Ov=600', 'P0=1000/60+.5,Ov=500')
hook('this.goal=Math.max(P0,o<60?o*1.1:0)', 'this.goal=P0')
hook('ko.frame(hi,Ra)', 'club.adapt(hi,Ra)')
hook('info:`'+'${gi[fe.settings.quality]} ', 'info:`'+'${gi[fe.settings.quality]} ${so.w}×${so.h} ')
hook('lr.addEventListener("webglcontextlost",()=>{vo.error', 'lr.addEventListener("webglcontextlost",event=>{event.preventDefault();club.lost=true;vo.error')
hook('()=>{Lf=!0}', '()=>{Lf=true;club.restore()}')
hook('if(hi=e-ir,ir=e,pa)return;', 'if(hi=e-ir,ir=e,pa||club.lost)return;')
hook('this.tGo,this.tFr,this.tRes', 'this.tGo,this.tFr,this.btn("Race club","resume clubEntry",()=>club.open()),this.tRes')
hook('this.bNew),zt("div","oway"', 'this.bNew,this.publicRace=t.btn("Public race","sm",()=>this.enter("*"))),zt("div","oway"')
hook('if(document.hidden)return;let a=this.pads.poll()', 'if(document.hidden||club.menu?.open||club.replaying)return;let a=this.pads.poll()')
hook('this.pRe=this.btn("Restart race"', 'this.replayButton=this.btn("Instant replay","",()=>club.replay()),this.pRe=this.btn("Restart race"')
hook('this.pMark.hidden=!this.settings.diag', 'this.replayButton.hidden=o||!xe?.film?.length,this.pMark.hidden=!this.settings.diag')
hook('function Wu(){', 'function Wu(){club.cleanup();')
hook('f.S.add(f.fleet.group)', 'club.prepare(f),f.S.add(f.fleet.group)')
hook('cars:p.map(S2)', 'cars:p.map((id,index)=>club.spec(id,index,e,h))')
hook('let u=this.inp;', 'let u=t.secondInput||this.inp;')
hook('r&&r.connected&&(r.buttons.length', 'r&&r.connected&&!club.reserved(r)&&(r.buttons.length')
hook('let d=Mo.read(t);', 'club.readSecond(e);let d=Mo.read(t);')
hook('let r=o.me;e.fleet.update', 'let r=o.me;club.frame(e,t);e.fleet.update')
hook('pi(xe.S),vo.snap(lr)', 'pi(xe.S),club.secondView(xe),vo.snap(lr)')
hook('function ek({maps:e,', 'function ek({career,maps:e,')
hook('We=new Pr({maps:e,', 'We=new Pr({career,maps:e,')
hook('_f=()=>Pr.load(mi,', 'tourSlot=careerStorage(mi,of),_f=(career=false)=>Pr.load(tourSlot(career),')
hook('function Bf(){We=null,Pr.clear(mi)}','function Bf(){Pr.clear(tourSlot(We?.cfg.career));We=null}')
hook('&&We.save(mi),{race:o+1', '&&(We.save(tourSlot(We.cfg.career)),club.award(We)),{race:o+1')
hook('We.save(mi),Yu()},c=_f()', 'We.save(tourSlot(career)),Yu()},c=_f(career)')
hook('onContinue(){t(),We=_f()', 'onContinue(career=false){t(),We=_f(career)||_f(true)')
hook('let e=_f();return{resume:', 'let e=_f()||_f(true);return{resume:')
hook('function ok(){if(!We)return Wr();', 'function ok(){if(!We)return Wr();if(We.cfg.career&&!We.done){We=null;return zf()}')
# Encourage earlier passes, keeping the inside line only when there is room.
hook('9+Math.max(0,at)*2.4', '11+Math.max(0,at)*2.8')
hook('1.6-n.aggr*1.9', 'K < -bt-3 ? 1.4-n.aggr*1.85 : 1.7-n.aggr*.8')
hook('this.lights=Ht(this.lights,n,', 'this.lights=Ht(this.lights,Math.min(1,n*1.25),')
# Finish only after both local drivers arrive, or the race timeout expires.
hook('t.t=="finish"&&t.id==o&&', 't.t=="finish"&&(e.second?e.second.finished&&e.race.me.finished&&!e.endAt:t.id==o)&&')
hook('name:E.name,cls:E.cls,color:E.c1,color2:E.c2,place:v.place', 'name:(e.second?.id===v.id?"P2 · ":"")+E.name,cls:E.cls,color:E.c1,color2:E.c2,place:v.place')
hook('player:v.player,status:v.dnf', 'player:v.id===o.player,status:v.dnf')
hook('x0(this.bNew,n)', 'this.publicRace.hidden=s.kind!=="server",x0(this.bNew,n)')
# Reuse existing instancing, particles and light passes.
hook('a*.72*uK*clamp(hk,0.,1.)','a*(.74-.12*uWet)*uK*clamp(hk,0.,1.)')
hook('vec3(1.,.80,.50)*a*mix(.10,.3,uNight)', 'vec3(1.,.89,.72)*a*mix(.10,.37,uNight)')
hook('pow(z,1.8)*.8*(1.-x*x)*(1.+uWet*.8)', 'pow(z,1.8-uWet*.35)*.8*(1.-x*x)*(1.+uWet*1.1)')
hook('M.s+=t*9*M.h*this.k', 'M.s+=t*(9+3*_)*M.h*this.k')
hook('b.i||0,$,K,.13,ft,ct','b.i||0,$,K,.12+.04*_,ft,ct')
hook('Math.min(28,o*1.7)*this.k','Math.min(34,o*1.9)*this.k')
hook('r.fill??.81','r.fill??(le.uMove.value ? .94 : .81)')
hook('up*(.22+abs(sin(t))*.07)', 'up*(.22+abs(sin(t))*.11)')
# Avoid pinning shader programs under memory pressure. Share the frame
# budget between two views and avoid temporal history across cameras.
hook('function NM(){let e=Ye.info.programs;', 'function NM(){if(club.constrained())return;let e=Ye.info.programs;')
hook('h=e.scale*(Ll||ko.step.scale)', 'h=e.scale*(Ll||ko.step.scale)*(xe?.o?.split&&!e.picked ? .75 : 1)')
hook('so.taa=s<=1&&!r&&!Jo', 'so.taa=s<=1&&!r&&!Jo&&!xe?.o?.split')
hook('kf+=t)>.5', 'kf+=Math.min(hi/1000,2))>.5')
hook('if(!Tl||pa||Ll)', 'if(!Tl||pa||Ll||xe?.o?.split)')
hook('if(document.hidden||club.menu?.open||club.replaying)return;', 'if(document.hidden||club.menu?.open||club.replaying||club.blockPad)return;')
hook('One creates a room, the others join.', 'Create a private room or join a public race. Public names, positions and lap times are visible to spectators.')
hook('var j3=So+"v1"', '\n'+Path('src/career.js').read_text()+'\n'+Path('src/club.js').read_text()+'\nvar j3=So+"v1"')

game = game.replace('0.53.0','0.54.1')
subprocess.run(['node','--check'], input=game, text=True, check=True)
asset = Path('assets/game.'+hashlib.sha256(game.encode()).hexdigest()[:10]+'.js')
asset.write_text(game)
manifest = json.loads(Path('files.json').read_text())
manifest['version'] = '0.54.1'
for entry in manifest['files']:
    if entry.get('key') == 'game.js':
        entry.update(name=str(asset),size=asset.stat().st_size)
inline = dict(manifest, files=[f for f in manifest['files'] if 'key' in f])
index = Path('index.html')
html, count = re.subn(r'(?<=id="files">).*?(?=</script>)',lambda _:json.dumps(inline,separators=(',',':')),index.read_text())
assert count == 1
index.write_text(html)
for entry in manifest['files']:
    assert Path(entry['name']).is_file()
    entry['size'] = Path(entry['name']).stat().st_size
Path('files.json').write_text(json.dumps(manifest,indent=1))
print(asset)
