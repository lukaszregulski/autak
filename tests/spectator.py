"""Exercise the browser against a local Citydrome relay, including a dropped connection."""
from contextlib import contextmanager
import os
from socket import socket
import subprocess
from threading import Thread
from http.server import ThreadingHTTPServer
from browser import Static, which, sync_playwright


@contextmanager
def local_relay():
    with socket() as probe:
        probe.bind(("127.0.0.1", 0))
        port = probe.getsockname()[1]
    process = subprocess.Popen(
        ["node", "server/city/server.mjs"],
        env={**os.environ, "PORT": str(port)},
        stdout=subprocess.PIPE,
    )
    try:
        assert b"Game server on port" in process.stdout.readline()
        yield f"ws://127.0.0.1:{port}/ws"
    finally:
        process.terminate()
        process.wait(timeout=10)


def test_live():
    with local_relay() as relay, ThreadingHTTPServer(("127.0.0.1", 0), Static) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=which("chromium"),
                                     args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"])
        page = browser.new_page(viewport={"width": 960, "height": 540})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_default_timeout(60000)
        page.add_init_script("""
            window.NativeSocket = WebSocket;
            window.WebSocket = class extends NativeSocket {
              constructor() {super('%s'); window.viewer=this;}
            };
        """ % relay)
        page.goto(f"http://127.0.0.1:{server.server_port}/?xbox=1")
        def click(name):
            page.get_by_role("button", name=name, exact=True).click()
        click("Race club")
        click("Live races & fastest laps")
        page.get_by_text("No public races in progress").wait_for()
        page.evaluate("""url => {
          window.driver = new NativeSocket(url);
          driver.onopen=()=>driver.send(JSON.stringify({j:'*',v:2}));
          driver.onmessage=event=>{
            if(JSON.parse(event.data).w)
              driver.send(JSON.stringify({s:{nm:'Host',ask:[1,{do:'start'}]}}));
          };
        }""", relay)
        page.locator('#club button[data-race]').click()
        page.locator('.timingRow').get_by_text('Host').wait_for()
        assert page.locator('#club canvas').evaluate("""c=>c.getContext('2d')
            .getImageData(0,0,c.width,c.height).data.filter((x,i)=>i%4===3&&x).length>2000""")
        page.evaluate("window.old = viewer; viewer.close()")
        page.wait_for_function("viewer!==old && viewer.readyState===1 && document.querySelector('#club').innerText.includes('New York')")
        click("Back")
        page.locator('#club button[data-race]').wait_for()
        click("Back")
        page.wait_for_function("viewer.readyState===3")
        assert not errors, errors
        browser.close()
        server.shutdown()
        print("Live race discovery, track drawing and reconnect passed")


if __name__ == "__main__":
    test_live()
