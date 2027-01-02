"""Run against the static checkout. Requires Playwright and local Chromium."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from shutil import which
from playwright.sync_api import sync_playwright

class Static(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def smoke():
    with ThreadingHTTPServer(("127.0.0.1", 0), Static) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=which("chromium"),
                                     args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"])
        page = browser.new_page(viewport={"width": 1024, "height": 576})
        page.set_default_timeout(90000)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.add_init_script("""
            window.pad={id:'Xbox',index:0,connected:true,mapping:'standard',
              axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};
            navigator.getGamepads=()=>[pad];
        """)
        page.goto(f"http://127.0.0.1:{server.server_port}/?xbox=1")
        page.get_by_role("button", name="Play", exact=True).wait_for()
        assert page.eval_on_selector("#c", "c=>c.width<=960 && c.height<=540")
        def press(button):
            for value in [1,0]:
                page.evaluate("([i,v])=>pad.buttons[i]={pressed:!!v,value:v}", [button,value])
                page.wait_for_timeout(250)
        press(2)
        page.locator("#club[open]").wait_for()
        press(13)
        press(0)
        page.get_by_role("heading",name="Split screen").wait_for()
        press(1)
        page.locator("#club").wait_for(state="hidden")
        page.evaluate("""() => {
            const c=document.querySelector('#c');
            window.ext=c.getContext('webgl2').getExtension('WEBGL_lose_context');
            c.addEventListener('webglcontextlost',()=>window.lost=true);
            c.addEventListener('webglcontextrestored',()=>window.restored=true);
            ext.loseContext();
        }""")
        page.wait_for_function("window.lost")
        page.evaluate("ext.restoreContext()")
        page.wait_for_function("window.restored")
        press(3)
        page.get_by_text("Graphics quality",exact=True).first.wait_for()
        # A previous release stored career progress in the regular slot.
        page.evaluate("""() => localStorage.setItem("citywheels.tour",JSON.stringify({
          v:1, cfg:{maps:["ny","berlin","tokyo","rome"],car:0,rivals:[1,2,3],
            career:{stage:0,edition:0},laps:2,seed:1},
          results:[[{car:0,place:1},{car:1,place:2},{car:2,place:3},{car:3,place:4}]]
        }))""")
        page.reload()
        page.get_by_role("button", name="Race club", exact=True).click()
        page.locator("#club button").first.click()
        page.get_by_role("button",name="Continue Street Cup · Race 2 / 4").click()
        page.get_by_role("button",name="Next race: Berlin").wait_for()
        assert page.evaluate("""() => localStorage.getItem('citywheels.tour')===null &&
            JSON.parse(localStorage.getItem('citywheels.tour.career')).results.length===1""")
        page.get_by_role("button",name="Menu",exact=True).click()
        page.get_by_role("button",name="Race club",exact=True).wait_for()
        assert page.evaluate("!!localStorage.getItem('citywheels.tour.career')")
        assert not errors, errors
        browser.close()
        server.shutdown()
        print("Xbox Auto, controller navigation WebGL recovery and career migration passed")

if __name__ == "__main__":
    assert Path("files.json").exists(), "Run from the checkout root"
    smoke()
