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
        assert not errors, errors
        browser.close()
        server.shutdown()
        print("Xbox Auto, controller navigation and WebGL recovery passed")

if __name__ == "__main__":
    assert Path("files.json").exists(), "Run from the checkout root"
    smoke()
