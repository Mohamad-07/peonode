/**
 * Audit: horizontal alignment of blog detail pages.
 *
 * For every blog page it computes the effective desktop geometry
 * (px from the shell's left content edge) of the template title header,
 * breadcrumbs, the content body column (baseline), Quick Summary /
 * Key Takeaways / Pros-Cons regions, FAQ blocks and CTA candidate blocks,
 * and flags any region whose content does not start exactly where the
 * body text starts (the alignment contract). Also reports:
 *   - tables without an overflow-x-auto ancestor
 *   - <main> inside the blog article (invalid HTML)
 *
 * Scope is the template's <article class="blog-article"> so it works for
 * content components with any root element. Blocks whose content is
 * centered (text-center / justify-center) are treated as intentionally
 * symmetric and never flagged.
 *
 * Usage:  node scripts/audit-blog-alignment.js
 * Env:    BASE_URL (default http://localhost:3000)
 * Exit:   1 when any flag is raised.
 *
 * Geometry assumes a desktop viewport >= 1216px (lg shell padding,
 * md:px-0 resolves to 0), so widths are stable server-side.
 */
const fs = require("fs");
const path = require("path");
const http = require("http");

const BASE = process.env.BASE_URL || "http://localhost:3000";
const BLOGS_DIR = path.join(__dirname, "..", "content", "blogs");

const MAXW = {
  xs: 320, sm: 384, md: 448, lg: 512, xl: 576,
  "2xl": 672, "3xl": 768, "4xl": 896, "5xl": 1024, "6xl": 1152, "7xl": 800,
};
const PXS = { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64 };

/** Shell content width: max-w-6xl (1152) minus lg:px-8 (2 * 32). */
const SHELL_INNER = 1088;

const VOID = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input",
  "link", "meta", "param", "source", "track", "wbr",
]);

// ------------------------------------------------- precompiled class regexes
const RE_MAXW = /(?:^|\s)max-w-(xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl)(?:\s|$)/;
const RE_PX = /(?:^|\s)px-(\d+)(?:\s|$)/;
const RE_RESP_PX = /(?:^|\s)(sm|md|lg|xl):px-(\d+)(?:\s|$)/g;
const RE_AUTO = /(?:^|\s)mx-auto(?:\s|$)/;
const RE_CONTAINER = /(?:^|\s)container(?:\s|$)/;
const RE_CENTER = /(?:^|\s)text-center(?:\s|$)/;
const RE_JCENTER = /(?:^|\s)justify-center(?:\s|$)/;
const RE_P_UNIF = /(?:^|\s)p-(\d+)(?:\s|$)/;
const RE_P_ARB = /(?:^|\s)p-\[(\d+)px\]/;
const RE_BG = /(?:^|\s)(?:bg-|border(?:\s|-))/;
const BP_ORDER = { xl: 4, lg: 3, md: 2, sm: 1 };

// ---------------------------------------------------------------- parsing

function parseHtml(html) {
  const root = { tag: "#root", cls: "", kids: [], text: "", parent: null };
  const stack = [root];
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (m[2]) {
      const tag = m[2].toLowerCase();
      if (m[1]) {
        for (let i = stack.length - 1; i > 0; i--) {
          if (stack[i].tag === tag) { stack.length = i; break; }
        }
      } else {
        const cls = (/class="([^"]*)"/.exec(m[3]) || [, ""])[1];
        const node = { tag, cls, kids: [], text: "", parent: stack[stack.length - 1] };
        stack[stack.length - 1].kids.push(node);
        if (!VOID.has(tag) && !m[0].endsWith("/>")) stack.push(node);
      }
    } else if (m[4]) {
      const txt = m[4].replace(/\s+/g, " ").trim();
      if (txt) {
        const t = stack[stack.length - 1];
        t.text += (t.text ? " " : "") + txt;
      }
    }
    if (stack.length > 500) stack.length = 2;
  }
  return root;
}

function walk(node, fn) {
  fn(node);
  node.kids.forEach((k) => walk(k, fn));
}

function textOf(node) {
  let t = "";
  walk(node, (n) => { t += " " + n.text; });
  return t.trim();
}

function isDescendant(node, ancestor) {
  let p = node.parent;
  while (p) {
    if (p === ancestor) return true;
    p = p.parent;
  }
  return false;
}

// ---------------------------------------------------------------- geometry

const specCache = new Map(); // class strings repeat across pages: parse once

function parseSpec(cls) {
  let spec = specCache.get(cls);
  if (spec) return spec;
  const s = " " + cls + " ";
  const mx = RE_MAXW.exec(s);
  const auto = RE_AUTO.test(s);
  const container = RE_CONTAINER.test(s);
  const center = RE_CENTER.test(s);
  const justifyCenter = RE_JCENTER.test(s);
  // horizontal padding effective at desktop (>= lg): the largest matching
  // breakpoint variant wins in Tailwind's cascade, then the bare px-* value.
  const basePx = RE_PX.exec(s);
  let pad = null;
  let respBp = 0;
  for (const m of s.matchAll(RE_RESP_PX)) {
    const order = BP_ORDER[m[1]];
    if (order > respBp) { respBp = order; pad = PXS[m[2]] ?? 0; }
  }
  if (pad === null) pad = basePx ? (PXS[basePx[1]] ?? 0) : 0;
  const hasPx = !!basePx || respBp > 0;
  // all-sides padding for content-edge cascade: uniform p-* and p-[Npx].
  // px-* overrides p-* on the x-axis in Tailwind's cascade, so when any
  // horizontal padding class exists it is authoritative (incl. md:px-0).
  const pUnif = RE_P_UNIF.exec(s);
  const pArb = RE_P_ARB.exec(s);
  const padAll = hasPx
    ? pad
    : Math.max(
        pUnif ? (PXS[pUnif[1]] ?? 0) : 0,
        pArb ? Number(pArb[1]) : 0
      );
  // visual container (background/border): its interior padding is design,
  // so the box edge is what must align, not the text inside it.
  const hasBg = RE_BG.test(s);
  spec = {
    maxW: mx ? MAXW[mx[1]] : null,
    maxWName: mx ? mx[1] : null,
    pad, padAll, auto, container, center, justifyCenter, hasBg,
    hasMaxW: !!mx,
    hasPx,
  };
  specCache.set(cls, spec);
  return spec;
}

const isShell = (n) => /max-w-6xl/.test(n.cls) && /lg:px-8/.test(n.cls);

/** Box (border-box left/width) in shell-content coordinates; caches on node. */
function boxOf(node) {
  if (node._box) return node._box;
  const spec = node._spec || (node._spec = parseSpec(node.cls));
  let box;
  if (node.tag === "#root" || isShell(node)) {
    box = { left: 0, width: SHELL_INNER };
  } else {
    const p = node.parent;
    const pb = boxOf(p);
    const ps = p._spec || (p._spec = parseSpec(p.cls));
    const pc = {
      // children sit inside the parent's full padding box (px-* AND p-*),
      // not just its horizontal px-* classes
      left: pb.left + (isShell(p) ? 0 : ps.padAll),
      width: pb.width - (isShell(p) ? 0 : ps.padAll * 2),
    };
    let w = spec.maxW != null ? Math.min(spec.maxW, pc.width) : pc.width;
    if (spec.container && spec.maxW == null) w = pc.width;
    box = {
      left: pc.left + (spec.auto ? (pc.width - w) / 2 : 0),
      width: w,
    };
  }
  node._box = box;
  return box;
}

/** Content edge (where text inside a box starts), cascades through padding. */
function contentEdge(node) {
  const spec = node._spec || (node._spec = parseSpec(node.cls));
  return boxOf(node).left + spec.padAll;
}

/**
 * The left edge that must align with the reference:
 *  - visual containers (bg/border) align by their BOX edge (interior padding
 *    is design),
 *  - plain text bands align by their CONTENT edge (their own padding steps
 *    the text and must be accounted for).
 */
function ownLeft(node) {
  const spec = node._spec || (node._spec = parseSpec(node.cls));
  return spec.hasBg ? boxOf(node).left : contentEdge(node);
}

// ---------------------------------------------------------------- detection

const FAQ_RE = /\b(faqs?|frequently asked)\b/i;
const CTA_RE =
  /\b(ready to|get started|start (your|free|building)|try (it|this|our)|choose|upgrade|sign up|buy now|claim|boost|contact us|work with|hire|book (a|your)|download|subscribe|see (our|the|plans)|view (plans|deals|pricing|all)|shop|compare (now|providers)|check (prices|deals)|launch|switch to|get (your|started|the|a|an)|find (out|the)|explore)\b/i;

function findHeading(root, re) {
  let hit = null;
  walk(root, (n) => {
    if (!hit && ["h1", "h2", "h3"].includes(n.tag) && re.test(textOf(n))) hit = n;
  });
  return hit;
}

function fetchPage(url, attempts = 4, hops = 0) {
  // plain node:http with a fresh connection per attempt: the dev server
  // stalls on pooled keep-alive sockets after ~25 sequential requests
  return new Promise((resolve, reject) => {
    let tries = 0;
    const attempt = () => {
      const req = http.get(url, { agent: false }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          if (hops >= 10) return reject(new Error(`too many redirects at ${url}`));
          const next = new URL(res.headers.location, url).toString();
          return fetchPage(next, attempts, hops + 1).then(resolve, reject);
        }
        if (res.statusCode !== 200 && res.statusCode !== 404) {
          res.resume();
          if (++tries < attempts) return void setTimeout(attempt, 1000);
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (c) => { data += c; });
        res.on("end", () => resolve({ ok: res.statusCode === 200, status: res.statusCode, text: () => Promise.resolve(data) }));
        res.on("error", (e) => { if (++tries < attempts) return void setTimeout(attempt, 1000); reject(e); });
      });
      req.setTimeout(45000, () => req.destroy(new Error("timeout")));
      req.on("error", (e) => { if (++tries < attempts) return void setTimeout(attempt, 1000); reject(e); });
    };
    attempt();
  });
}

// ---------------------------------------------------------------- audit

async function auditPage(slug) {
  const flags = [];
  const res = await fetchPage(`${BASE}/blogs/${slug}`);
  if (!res.ok) return { slug, error: `HTTP ${res.status}` };
  const html = await res.text();
  if (html.includes('content="not-found"')) return { slug, error: "not-found (404)" };
  const root = parseHtml(html);

  // content scope = template <article class="blog-article">
  let scope = null;
  walk(root, (n) => { if (!scope && n.tag === "article" && /blog-article/.test(n.cls)) scope = n; });
  if (!scope) return { slug, error: "blog-article not found" };

  // invalid HTML: <main> anywhere inside the article
  let mainsInside = 0;
  walk(scope, (n) => { if (n.tag === "main") mainsInside++; });
  if (mainsInside > 0) flags.push(`<main> x${mainsInside} nested inside <article> (invalid HTML)`);

  // body column: max-w + mx-auto/container element carrying most text
  const pickBody = (requireAuto) => {
    let best = null;
    let bestScore = -1;
    walk(scope, (n) => {
      if (!["article", "section", "div"].includes(n.tag)) return;
      const spec = parseSpec(n.cls);
      if (!spec.hasMaxW) return;
      if (requireAuto && !(spec.auto || spec.container)) return;
      const score = textOf(n).length;
      if (score > bestScore) { bestScore = score; best = n; }
    });
    return best;
  };
  const body = pickBody(true) || pickBody(false) || scope;

  const bodySpec = body._spec || (body._spec = parseSpec(body.cls));
  const bodyBox = boxOf(body);
  const bodyTextLeft = bodyBox.left + bodySpec.pad;
  const bodyTextWidth = bodyBox.width - bodySpec.pad * 2;

  // --- regions: depth-1 children of body/scope, plus depth-2 children that carry max-w
  const regionFlags = [];
  const seenRegion = new Set();
  const consider = (n, depth) => {
    if (seenRegion.has(n)) return;
    seenRegion.add(n);
    if (![ "div", "section", "nav", "aside", "article" ].includes(n.tag)) return;
    if (n === body) return;
    const spec = n._spec || (n._spec = parseSpec(n.cls));
    if (!(spec.hasMaxW || spec.auto || spec.hasPx)) return; // uniform p-* cards are fine
    if (spec.center || spec.justifyCenter) return; // symmetric content reads as intentional
    if (spec.auto) return; // mx-auto = symmetric island, centered by construction
    if (depth >= 2 && !spec.hasMaxW) return; // card interiors (accordion rows etc.)
    // Reference edge: depth-1 regions must meet the body text; deeper
    // elements are measured against their padded parent's content edge so
    // card interiors cascade instead of inheriting a false step.
    const parent = n.parent;
    const pSpec = parent && (parent._spec || (parent._spec = parseSpec(parent.cls)));
    const ref = depth === 1
      ? bodyTextLeft
      : (pSpec && pSpec.padAll > 0 ? contentEdge(parent) : bodyTextLeft);
    const delta = ownLeft(n) - ref;
    if (Math.abs(delta) <= 0.5) return;
    regionFlags.push({ n, spec, delta, box: boxOf(n), ref });
  };
  for (const r of [body, scope]) {
    r.kids.forEach((k) => {
      consider(k, 1);
      k.kids.forEach((kk) => {
        consider(kk, 2);
        kk.kids.forEach((kkk) => consider(kkk, 3));
      });
    });
  }

  const reported = [];
  for (const r of regionFlags) {
    const covered = reported.some(
      (o) => isDescendant(r.n, o.n) && Math.abs(o.delta - r.delta) < 0.5
    );
    if (covered) continue;
    reported.push(r);
    const w = Math.abs(r.box.width - r.spec.padAll * 2 - bodyTextWidth) > 0.5
      ? `, width ${Math.round(r.box.width - r.spec.padAll * 2)} vs body ${Math.round(bodyTextWidth)}`
      : "";
    flags.push(
      `region <${r.n.tag}> "${r.n.cls.slice(0, 64)}" starts ${Math.round(Math.abs(r.delta))}px ` +
      `${r.delta > 0 ? "right" : "left"} of body text${w}`
    );
  }

  // --- FAQ block: nearest ancestor that is a direct child of body (or scope)
  let faqInfo = "none";
  const faqHeading = findHeading(scope, FAQ_RE);
  if (faqHeading) {
    let cur = faqHeading;
    while (cur.parent && cur.parent !== body && cur.parent !== scope) cur = cur.parent;
    if (cur === faqHeading || cur === body) {
      faqInfo = "in body column";
    } else {
      const spec = cur._spec || (cur._spec = parseSpec(cur.cls));
      const delta = ownLeft(cur) - bodyTextLeft;
      faqInfo = `<${cur.tag}> ${cur.cls.slice(0, 58) || "(no class)"}`;
      if (Math.abs(delta) > 0.5 && !spec.center && !spec.justifyCenter && !spec.auto) {
        flags.push(`FAQ block starts ${Math.round(Math.abs(delta))}px ${delta > 0 ? "right" : "left"} of body text`);
      }
    }
  }

  // --- CTA candidates: depth-1 blocks with action headings
  const ctaInfo = [];
  for (const r of [body, scope]) {
    for (const child of r.kids) {
      if (!["div", "section"].includes(child.tag) || child === body) continue;
      // wrappers that contain the body (the content root) are not visual blocks
      if (isDescendant(body, child)) continue;
      const heading = findHeading(child, CTA_RE);
      if (!heading) continue;
      const hText = textOf(heading).slice(0, 44);
      const spec = child._spec || (child._spec = parseSpec(child.cls));
      const delta = ownLeft(child) - bodyTextLeft;
      ctaInfo.push(`"${hText}" <${child.tag}> ${child.cls.slice(0, 40) || "(none)"}`);
      if (Math.abs(delta) > 0.5 && !spec.center && !spec.justifyCenter && !spec.auto) {
        flags.push(`CTA "${hText}" starts ${Math.round(Math.abs(delta))}px ${delta > 0 ? "right" : "left"} of body text`);
      }
    }
  }

  // --- Quick Summary / Key Takeaways / ProsCons labels
  const label = (h) => {
    if (!h) return "none";
    let cur = h;
    while (cur.parent && cur.parent !== body && cur.parent !== scope) cur = cur.parent;
    if (!cur || cur === body || cur === h) return "in body column";
    const spec = parseSpec(cur.cls);
    return `<${cur.tag}> ${cur.cls.slice(0, 46) || "(no class)"}${spec.pad ? " (pad " + spec.pad + ")" : ""}`;
  };
  const qsInfo = label(findHeading(scope, /\bquick summary\b/i));
  const ktInfo = label(findHeading(scope, /\bkey takeaways\b/i));
  const pcInfo = label(findHeading(scope, /\bpros and cons\b/i));

  // --- tables without overflow-x-auto
  let tables = 0;
  let tablesBad = 0;
  walk(scope, (n) => {
    if (n.tag !== "table") return;
    tables++;
    let p = n.parent;
    let ok = false;
    while (p && p !== scope) {
      if (/(^|\s)overflow-x-auto(\s|$)/.test(" " + p.cls + " ")) { ok = true; break; }
      p = p.parent;
    }
    if (!ok) tablesBad++;
  });
  if (tablesBad) flags.push(`${tablesBad}/${tables} tables lack overflow-x-auto`);

  // --- template title header + breadcrumbs (outside the article)
  let titleInfo = "-";
  let breadcrumbInfo = "-";
  walk(root, (n) => {
    if (n.tag === "header" && !isDescendant(n, scope) && titleInfo === "-" && findHeading(n, /^./)?.tag === "h1") {
      const spec = n._spec || (n._spec = parseSpec(n.cls));
      const box = boxOf(n);
      const delta = box.left + spec.pad - bodyTextLeft;
      titleInfo = `${n.cls.slice(0, 52) || "(no class)"} (delta ${Math.round(delta)}px)`;
      if (Math.abs(delta) > 0.5) {
        flags.push(`title header starts ${Math.round(Math.abs(delta))}px ${delta > 0 ? "right" : "left"} of body text`);
      }
    }
    if (n.tag === "nav" && isShell(n.parent) && breadcrumbInfo === "-") {
      const spec = n._spec || (n._spec = parseSpec(n.cls));
      const box = boxOf(n);
      const delta = box.left + spec.pad - bodyTextLeft;
      breadcrumbInfo = `${n.cls.slice(0, 38) || "(no class)"} (delta ${Math.round(delta)}px)`;
      if (Math.abs(delta) > 0.5) {
        flags.push(`breadcrumbs start ${Math.round(Math.abs(delta))}px ${delta > 0 ? "right" : "left"} of body text`);
      }
    }
  });

  return {
    slug,
    body: `${bodySpec.maxWName ? "max-w-" + bodySpec.maxWName : "(no max-w)"}${bodySpec.auto ? " mx-auto" : ""}${bodySpec.container ? " container" : ""}${bodySpec.pad ? " px~" + bodySpec.pad : " px0"} left=${Math.round(bodyTextLeft)} w=${Math.round(bodyTextWidth)}`,
    title: titleInfo,
    breadcrumbs: breadcrumbInfo,
    faq: faqInfo,
    cta: ctaInfo.join(" | ") || "none",
    qs: qsInfo,
    kt: ktInfo,
    pc: pcInfo,
    tables: `${tables - tablesBad}/${tables}`,
    flags,
  };
}

// ---------------------------------------------------------------- main

(async () => {
  const files = fs.readdirSync(BLOGS_DIR).filter((f) => f.endsWith(".js") && f !== "index.js");
  const entries = files.map((f) => {
    const src = fs.readFileSync(path.join(BLOGS_DIR, f), "utf8");
    const m = /slug:\s*"([^"]+)"/.exec(src);
    return { file: f, slug: m ? m[1] : f.replace(/\.js$/, "") };
  });

  const results = [];
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    const heap = Math.round(process.memoryUsage().heapUsed / 1048576);
    process.stderr.write(`[${i + 1}/${entries.length}] ${e.slug} (heap ${heap}MB)\n`);
    try {
      results.push(await auditPage(e.slug));
    } catch (err) {
      results.push({ slug: e.slug, error: (err && err.message) || String(err) || "unknown error" });
    }
  }
  // normalize: every result carries flags[]; anything else becomes an error
  results.forEach((r) => {
    if (!Array.isArray(r.flags)) {
      r.error = r.error || "no result";
      r.flags = [];
    }
  });

  const errors = results.filter((r) => r.error);
  const clean = results.filter((r) => !r.error && r.flags.length === 0);
  const bad = results.filter((r) => !r.error && r.flags.length > 0);

  console.log(`Blog alignment audit — ${entries.length} pages (desktop geometry >=1216px)\n`);

  for (const r of results) {
    if (r.error) {
      console.log(`x ${r.slug}: ${r.error}`);
      continue;
    }
    console.log(`${r.flags.length ? "x" : "ok"} ${r.slug}`);
    console.log(`    body: ${r.body}`);
    console.log(`    title: ${r.title}`);
    console.log(`    breadcrumbs: ${r.breadcrumbs}`);
    console.log(`    FAQ: ${r.faq} | QS: ${r.qs} | KT: ${r.kt} | ProsCons: ${r.pc} | tables: ${r.tables}`);
    if (r.cta !== "none") console.log(`    CTA: ${r.cta}`);
    r.flags.forEach((f) => console.log(`    FLAG: ${f}`));
  }

  console.log(`\nSummary: ${clean.length} aligned, ${bad.length} flagged, ${errors.length} errors.`);

  const counts = {};
  bad.forEach((r) => r.flags.forEach((f) => {
    const key = f
      .replace(/\d+/g, "N")
      .replace(/"([^"]{0,40})[^"]*"/g, '"..."')
      .replace(/\s+/g, " ")
      .slice(0, 100);
    counts[key] = (counts[key] || 0) + 1;
  }));
  console.log("\nFlag frequency:");
  Object.entries(counts).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`  ${v}x  ${k}`));

  process.exit(bad.length || errors.length ? 1 : 0);
})();
