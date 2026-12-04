#!/usr/bin/env python3
"""R16 regression: the closed drawer must not reserve any vertical space."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
import shutil
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ROUTES = ("index.html", "painel.html", "admin/minha-area.html",
          "admin/funcionarios.html", "fundamental-1/index.html",
          "admin/evolucao.html")
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
geometry = """() => {
 const bar = document.querySelector('.s360-mobile-bar');
 const drawer = document.querySelector('.s360-mobile-drawer');
 const hero = document.querySelector('.shell > .workspace > header, .s360-shell header, body > header');
 const b = bar.getBoundingClientRect(), h = hero.getBoundingClientRect(), d = drawer.getBoundingClientRect();
 return {gap:h.top-b.bottom, top:h.top, bar:getComputedStyle(bar).display,
   drawer:getComputedStyle(drawer).display, position:getComputedStyle(drawer).position,
   drawerHeight:d.height, open:document.body.classList.contains('s360-menu-open')};
}"""
try:
    with sync_playwright() as p:
        executable = shutil.which("google-chrome") or shutil.which("chromium")
        browser = p.chromium.launch(executable_path=executable, headless=True, args=["--no-sandbox"])
        for route in ROUTES:
            for width in (390, 820, 1280):
                ctx = browser.new_context(viewport={"width":width,"height":844}, is_mobile=width==390, has_touch=width==390)
                ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
                page = ctx.new_page()
                page.goto(base+route, wait_until="domcontentloaded")
                page.wait_for_selector(".s360-mobile-bar", state="attached")
                closed = page.evaluate(geometry)
                if width <= 950:
                    assert closed["drawer"] == "none" and closed["drawerHeight"] == 0 and not closed["open"], (route,width,closed)
                    assert abs(closed["gap"]) <= 4, (route,width,"blank gap",closed)
                    page.locator(".s360-mobile-button").click()
                    opened = page.evaluate(geometry)
                    assert opened["position"] == "fixed" and opened["drawer"] == "flex" and opened["open"], (route,width,opened)
                    assert abs(opened["top"] - closed["top"]) <= 4, (route,width,"content shifted",opened)
                    page.keyboard.press("Escape")
                    again = page.evaluate(geometry)
                    assert again["drawer"] == "none" and abs(again["gap"]) <= 4, (route,width,again)
                    page.locator(".s360-mobile-button").click()
                    page.locator(".s360-mobile-shade").click(position={"x":width-10,"y":100})
                    assert page.evaluate(geometry)["drawer"] == "none", (route,width,"overlay did not close")
                else:
                    assert closed["bar"] == "none" and closed["drawer"] != "none", (route,width,closed)
                if route == "admin/minha-area.html":
                    assert page.locator("#simple-mobile-nav").count() == 0, "Duplicate navigation returned"
                    assert page.locator("#simple-home-cards").count() == 1
                    assert page.locator("#profile-nav").count() == 1
                    assert page.locator("#simple-back-home").count() == 1
                print(f"OK {route} {width}px: {closed}", flush=True)
                ctx.close()
        browser.close()
finally:
    server.shutdown()
