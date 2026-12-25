// Films the writing desk.   node demo/record.mjs <work folder> <film kit folder>      (demo/desk.mjs must be running on port 8130)
// SPDX-License-Identifier: MIT | Copyright (c) 2026 MASH
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [out, kit] = process.argv.slice(2), { Recorder, launch } = await import(pathToFileURL(path.resolve(kit, 'record.mjs')));
const W = 1440, H = 810, b = await launch(), page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 }), r = new Recorder(page, out, { w: W, h: H }); page.on('pageerror', (e) => console.log(e.message));
const check = async () => { await page.evaluate(() => { delete document.body.dataset.done; }); await r.click('#go', { wait: 50 }); await page.waitForFunction(() => document.body.dataset.done, null, { timeout: 20000 }); await page.waitForTimeout(100); r.t += 0.2; await r.snap(0.25); };
const rewrite = async (n, text) => { const p = page.locator('#paper p').nth(n), bb = await p.boundingBox(); await r.click([bb.x + 150, bb.y + 22], { d: 0.7, wait: 60 }); await p.evaluate((e) => getSelection().selectAllChildren(e)); await page.waitForTimeout(80); r.t += 0.12; await r.snap(); r.hold(0.5); for (const c of text) { await page.keyboard.insertText(c); r.t += 0.045; await r.snap(); } r.hold(0.5); };
await page.goto('http://localhost:8130/'); await page.waitForTimeout(500);
r.chapter('check'); r.cap('Here is a draft.'); await r.snap(); r.hold(2); r.cap('Ask what sounds like a machine.'); await check(); r.hold(1); await r.zoom('mark', 1.5, 0.9); r.hold(1.6); await r.snap(); await r.zoom('#list', 1.5, 0.9); r.hold(1.8); await r.snap(); await r.zoom(null, 1, 0.8);
r.chapter('edit'); r.cap('Now say it in your own words.'); await rewrite(0, 'City trees make streets cooler.'); await rewrite(1, 'That matters most at bus stops, where people have to stand and wait.');
r.cap('Check again.'); await check(); r.hold(2.4); await r.snap(); r.chapter('done');
r.save(); await b.close(); process.exit(0);
