import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { once } from "node:events"
import { setTimeout } from "node:timers/promises"

import { JSDOM } from "jsdom"

// Set SMOKE_BASE_URL to test a running Docker container instead.
const external = process.env.SMOKE_BASE_URL
const port = process.env.SMOKE_PORT || "18080"
const base = external || `http://127.0.0.1:${port}`
const server = external
  ? null
  : spawn(process.execPath, ["scripts/start.mjs"], {
      stdio: "inherit",
      env: { ...process.env, NODE_ENV: "production", PORT: port },
    })
const exited = server ? once(server, "exit") : null

try {
  let ready = false
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server && server.exitCode !== null)
      throw new Error("Production server exited before readiness")
    try {
      const response = await fetch(`${base}/healthz`, {
        signal: AbortSignal.timeout(1000),
      })
      if (response.ok) {
        ready = true
        break
      }
    } catch {
      /* Wait for startup. */
    }
    await setTimeout(500)
  }
  assert.ok(ready, "Production server becomes ready")
  const home = await fetch(base)
  assert.equal(home.status, 200)
  assert.equal(home.headers.get("x-powered-by"), null)
  assert.equal(home.headers.get("x-content-type-options"), "nosniff")
  const csp = home.headers.get("content-security-policy") || ""
  assert.match(csp, /frame-ancestors 'none'/)
  const scriptSrc = csp.match(/script-src ([^;]+)/)?.[1] || ""
  assert.doesNotMatch(scriptSrc, /unsafe-inline|unsafe-eval/)
  const nonce = scriptSrc.match(/'nonce-([^']+)'/)?.[1]
  assert.ok(nonce, "script-src carries a per-request nonce")
  const document = new JSDOM(await home.text()).window.document
  for (const script of document.querySelectorAll("script")) {
    assert.equal(script.getAttribute("nonce"), nonce, "Every script is nonced")
  }
  const again = await fetch(base)
  const againNonce = again.headers
    .get("content-security-policy")
    ?.match(/script-src [^;]*'nonce-([^']+)'/)?.[1]
  assert.ok(againNonce, "Second response carries a nonce")
  assert.notEqual(againNonce, nonce, "Nonce changes per request")
  for (const path of ["/healthz-extra", "/iconXsvg", "/_next/staticky"]) {
    const lookalike = await fetch(new URL(path, base))
    assert.match(
      lookalike.headers.get("content-security-policy") || "",
      /nonce-/,
      `${path} is not excluded from the proxy`
    )
  }
  assert.equal(document.title, "Cambridge Clock")
  assert.equal(document.querySelectorAll("main").length, 1)
  assert.ok(document.querySelector('main#main[tabindex="-1"]'))
  assert.ok(document.querySelector('main [aria-hidden="true"]'))
  assert.equal(document.querySelector("header"), null)
  assert.equal(document.querySelector("footer"), null)
  const author = await fetch(`${base}/author`)
  assert.equal(author.status, 200)
  const authorDocument = new JSDOM(await author.text()).window.document
  assert.equal(authorDocument.title, "Author Clock | Cambridge Clock")
  assert.equal(authorDocument.querySelectorAll("main").length, 1)
  const health = await fetch(`${base}/healthz`)
  assert.deepEqual(await health.json(), { status: "ok" })
  assert.equal(health.headers.get("cache-control"), "no-store")
  const robots = await fetch(`${base}/robots.txt`)
  assert.equal(robots.status, 200)
  assert.match(await robots.text(), /Sitemap: https:\/\//)
  const sitemap = await fetch(`${base}/sitemap.xml`)
  assert.equal(sitemap.status, 200)
  const sitemapText = await sitemap.text()
  assert.match(sitemapText, /<urlset/)
  assert.match(sitemapText, /\/author<\/loc>/)
  assert.equal((await fetch(`${base}/icon.svg`)).status, 200)
  const missing = await fetch(`${base}/this-page-does-not-exist`)
  assert.equal(missing.status, 404)
  const missingDocument = new JSDOM(await missing.text()).window.document
  assert.equal(missingDocument.querySelectorAll("main").length, 1)
  console.log("Production smoke checks passed.")
} finally {
  if (server && server.exitCode === null) {
    server.kill("SIGTERM")
    const forceKill = globalThis.setTimeout(() => server.kill("SIGKILL"), 5000)
    await exited
    globalThis.clearTimeout(forceKill)
  }
}
