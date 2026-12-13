---
theme: ../../packages/theme-arcadia
title: 'Software Engineering in 2026'
titleTemplate: 'When Code Is Cheap'
routerMode: hash
layout: section
---

<h1 style="font-size:64px !important;text-align:center">When Code Is Cheap</h1>

---
layout: section
title: 'Software Engineering in 2026'
---

<ul class="opening-list">
  <li v-click="1"><ph-code-bold class="ic code" />Generating <span class="code">code</span> becomes cheap</li>
  <li v-click="2"><ph-magnifying-glass-bold class="ic verify" /><span class="verify">Design and verification</span> still not
    <ul>
      <li v-click="3" class="p1"><ph-compass-bold class="ic" />Understanding the domain <span v-click="6" class="pillar">DDD as Code</span></li>
      <li v-click="4" class="p2"><ph-seal-check-bold class="ic" />Proving the design is correct <span v-click="7" class="pillar">Formal Verification</span></li>
      <li v-click="5" class="p3"><ph-flask-bold class="ic" />Validating the result <span v-click="8" class="pillar">Verification Contract</span></li>
    </ul>
  </li>
</ul>

<!-- Answer to the Markdown problem: when code is cheap, what remains are the three pillars of software engineering. Clicks 3-5: the three problems; 6-8: the technique for each (DDD, FV, SbE). All three happen BEFORE handing the spec to the agent. -->

<style>
.opening-list { list-style: none; margin: 0; padding: 0; text-align: left; }
.opening-list li { font-size: 40px !important; font-weight: 700; line-height: 1.3 !important; margin: 0.5em 0 !important; color: #31394d; }
.opening-list .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #6b7785; }
.opening-list ul { list-style: none; margin: 0.5em 0 0 1.6em; padding: 0; }
.opening-list ul li { font-size: 32px !important; font-weight: 700; margin: 0.45em 0 !important; }
.opening-list .pillar { margin-left: 0.4em; padding: 0 0.35em; border-radius: 6px; font-size: 0.8em; color: #fff; }
.opening-list .p1 .pillar { background: #00abc5; }
.opening-list .p2 .pillar { background: #f7a81b; color: #31394d; }
.opening-list .p3 .pillar { background: #3fb27f; }
.opening-list .code { color: #00abc5; }
.opening-list .verify { color: #f7a81b; }
</style>

---
layout: default
title: 'The three pillars of agentic engineering'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/three-pillars-of-agentic-engineering-comic.webp" todo="Three pillars comic" h="437px" />
</div>

<!-- Architect (DDD), scientist (FV), site inspector (SbE) feed the robot; its fast stream of code is filtered by the examples gate. Today: mostly pillar 1, a first look at pillar 2. -->

---
layout: two-columns
title: 'Spec-Driven Development: Two Loops'
---

::left::

<div v-click="1">

### Human in the Loop

<Shot src="/two-loops-human-in-the-loop-featured.png" todo="HITL loop image" h="260px" />

DDD → models you can read and approve

</div>

::right::

<div v-click.hide="2">

### Away From Keyboard

<Shot src="/two-loops-afk-featured.png" todo="AFK loop image" h="260px" />

Agents implement the approved models

</div>

<!--
Two loops. AFK first: fully agentic, orchestrator + subagents, only after the human approves the models.
Then HITL: discovery + modeling (Event Storming, ZFL, ZDL), human reviews projections.
Today we focus on HITL. Everything until "Away from Keyboard" section is the HITL loop.
-->

---
layout: section
title: 'Spec-Driven Development'
---

<h1 style="font-size:64px !important;text-align:center">The problem</h1>

---
layout: default
title: 'Markdown is the bottleneck'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/Markdown-Mayhem_%20LLM-Paper-Flood.png" todo="LLM flooding a developer with Markdown" h="437px" />
</div>

<!-- Only the problem: LLMs generate Markdown faster than anyone can read it. The developer drowns. Leads into "Markdown is the bottleneck". -->

---
layout: default
title: 'The problem: Markdown is the bottleneck'
hide: true
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/markdown-is-the-bottleneck-featured.webp" todo="Markdown is the bottleneck (blog featured image)" h="437px" />
</div>

<!-- The problem. LLMs write Markdown faster than any human can read it. Nobody reads it all; decisions slip in as "approved". Reading Markdown is the bottleneck. -->

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">The proposal</h1>

---
layout: section
title: 'The proposal'
---

<h1 class="ddd-title">Domain Driven Design</h1>

<h1 v-click="1" class="ddd-ascode">as code</h1>

<!-- The proposal: DDD. Click: as code. Next slide shows what "as code" means. -->

<style>
.ddd-title { font-size: 48px !important; }
.ddd-ascode { color: #00abc5 !important; font-size: 76px !important; margin-top: -4px !important; }
</style>

---
layout: section
title: 'Domain Driven Design'
titleAccent: ' as code'
---

<div class="p2-row">

<img v-click="1" class="p2-blueprints" src="/Layered-EventStorming-Blueprint-Stack.png" alt="Event Storming, state machine and class diagram blueprints" />

<div v-click="2" class="p2-models">
<span class="p2-arrow">→</span>
<div class="p2-files">
<div class="p2-file zfl">
<b>place-order.zfl <small>Process Level</small></b>

```zfl
when OrderCreated do authorizePayment {
    service PaymentsProcessing
    emits PaymentAuthorized
    emits PaymentDeclined
}
```

</div>
<div class="p2-file zdl">
<b>payments-processing.zdl <small>Design Level</small></b>

```zfl
service PaymentsProcessingService {
  @asyncapi(channel: "order-created")
  authorizePayment(AuthorizePaymentInput)
    withEvents [PaymentAuthorized |
                         PaymentDeclined]
}
```

</div>
</div>
</div>

</div>

<!-- Variant B: ZDL shows a service (command + events) instead of the aggregate, to connect with Event Storming. What "as code" means. Clicks: 1 the blueprints (Event Storming, state machines, class diagrams), 2 they become real code: ZFL (process level) + ZDL (design level). -->

<style>
.p2-row { display: flex; align-items: center; justify-content: center; gap: 28px; }
.p2-blueprints { height: 235px; width: auto; flex: none; transform: rotate(-9deg); }
.p2-models { display: flex; align-items: center; gap: 18px; }
.p2-arrow { font-size: 48px; color: #31394d; }
.p2-files { display: flex; flex-direction: column; gap: 12px; text-align: left; }
.p2-file { border-left: 6px solid #31394d; border-radius: 6px; box-shadow: 0 4px 14px rgba(49,57,77,.18); background: #fff; padding: 6px 10px 2px; }
.p2-file.zfl { border-left-color: #f7a81b; }
.p2-file.zdl { border-left-color: #00abc5; }
.p2-file b { display: block; font-size: 16px; color: #31394d; margin-bottom: 4px; }
.p2-file b small { font-weight: 400; color: #6b7785; margin-left: 8px; }
.p2-file .slidev-code { margin: 0 !important; --slidev-code-font-size: 15px; --slidev-code-line-height: 1.4; }
</style>

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">EventStorming as Code</h1>

---
layout: default
title: 'Event Storming: two zoom levels'
---

<div style="margin:-10px -55px 0;height:415px;display:flex;align-items:center;justify-content:center;padding:0 20px">
<Shot src="/event-storming-two-levels.png" todo="Event Storming: process + design levels" h="405px" />
</div>

<!-- Two zoom levels we turn into code: Process Level (ZFL) and Design Level (ZDL). Big Picture stays on the wall. -->

---
layout: default
title: 'ZFL: Process Level Event Storming as Code'
---

<div style="margin:-32px -55px -38px;height:455px;display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:0 12px;box-sizing:border-box">
<Shot src="/zfl-eventflow-code.png" todo="ZFL event flow code (screenshot)" h="440px" />
<Shot src="/eventstorming-events-commands-policies.jpg" todo="Process Level Event Storming board" h="440px" />
</div>

<!-- ZFL: Process Level as code. Same mapping as ZDL: each sticky has its keyword. Built this year on top of the ZDL experience. -->

---
layout: default
title: 'ZFL: Process Level Event Storming as Code'
hide: true
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/event-storming-zfl-eventflow-and-systems.webp" todo="ZFL editor + event flow + systems" h="437px" />
</div>

<!-- ZFL: Process Level as code. Built this year on top of the ZDL experience. Delivers what it promises so far, but not production-proven yet. -->

---
layout: default
title: 'ZDL: Design Level Event Storming as Code'
---

<div style="margin:-32px -55px -38px">
<Shot src="/EventStorming-ZDL-Mapping.png" todo="2023 image: Event Storming design level mapped to ZDL" h="455px" />
</div>

<!-- ZDL: Design Level as code. Built 2023, in production projects for 4 years. Gave me the experience building DSLs, parsers and IDE editors (highlighting, autocomplete, preview). -->

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">How do I know it works?</h1>

<!-- Leave the question open for a moment. Answer: I built a fictional company with them. -->

---
layout: cover
title: 'Arcadia Editions'
---

<Shot src="/arcadia-editions-logo.png" todo="Arcadia Editions logo (centered)"" />

---
layout: about-me
title: ''
---

<img class="iv-about-photo" src="/ivangsa-springio-2025.webp" alt="Ivan Garcia Sainz-Aja speaking at Spring I/O 2025" style="width:300px;aspect-ratio:3/4;border-radius:8px;object-position:center" />

<div class="iv-about-copy">
  <h1 class="iv-about-name">Ivan Garcia Sainz-Aja</h1>
  <p class="iv-about-handle">ivangsa@gmail.com · ivangsa.com</p>
  <ul class="iv-about-list">
    <li><strong>Tech Lead</strong> &amp; <strong>Architect</strong>, 20+ years</li>
    <li><strong>Spring Boot</strong> ecosystem expert</li>
    <li>AsyncAPI <strong>TSC Member</strong> and <strong>Ambassador</strong></li>
    <li>Maintainer of <strong>ZenWave360</strong></li>
  </ul>
</div>

<!-- Why me: ZDL in production since 2023, ZFL this year. Arcadia Editions: why I built it. -->

---
layout: default
title: 'Arcadia Editions @ GitHub'
---

<p style="position:absolute;right:24px;bottom:12px;font-size:20px;color:#6b7785;margin:0">github.com/arcadia-editions</p>

<div style="margin:-22px -55px 0">
<Shot src="/arcadia-editions-github-screenshot.png" todo="Screenshot: Arcadia Editions GitHub org main page" h="405px" />
</div>


---
layout: default
title: 'Arcadia Editions in numbers'
---

<p class="hw-lead">I built Arcadia Editions using <b>only the models as specs</b> for the agents</p>

<div class="hw-grid">
<div>
<table class="ms">
<thead><tr><th></th><th>LOC</th><th>NCLOC</th><th>Tokens (est.)</th></tr></thead>
<tbody>
<tr class="zfl"><td>place-order-flow.zfl</td><td>346</td><td>178</td><td>~3.5k</td></tr>
<tr><td>orders-checkout.zdl</td><td>184</td><td>149</td><td>~1.5k</td></tr>
<tr><td>catalog-inventory.zdl</td><td>263</td><td>193</td><td>~1.9k</td></tr>
<tr><td>catalog-products.zdl</td><td>107</td><td>90</td><td>~0.7k</td></tr>
<tr><td>payments-processing.zdl</td><td>252</td><td>174</td><td>~2.2k</td></tr>
<tr><td>fulfillment-shipping.zdl</td><td>157</td><td>117</td><td>~1.2k</td></tr>
<tr><td>notifications-consumer.zdl</td><td>145</td><td>116</td><td>~1.1k</td></tr>
</tbody>
<tfoot><tr><td>Total</td><td>1,454</td><td>1,017</td><td>~14k</td></tr></tfoot>
</table>
</div>
<div>

<div class="tree">
  <div class="tn model">ZFL + ZDL</div>
  <div class="kids">
    <div class="row">
      <div class="tn impl"><ph-cube-bold />Modular monolith</div>
      <div class="kids">
        <div class="tn impl"><ph-coffee-bold />Spring Boot · Java</div>
        <div class="tn impl"><ph-code-bold />Spring Boot · Kotlin</div>
        <div class="tn impl"><ph-atom-bold />Quarkus</div>
      </div>
    </div>
    <div class="row">
      <div class="tn impl"><ph-circles-four-bold />Microservices</div>
      <div class="kids">
        <div class="tn svc"><ph-hexagon-bold />orders-checkout</div>
        <div class="tn svc"><ph-hexagon-bold />catalog-inventory</div>
        <div class="tn svc"><ph-hexagon-bold />payments-processing</div>
        <div class="tn svc"><ph-hexagon-bold />fulfillment-shipping</div>
        <div class="tn svc"><ph-hexagon-bold />notifications-consumer</div>
      </div>
    </div>
  </div>
</div>

</div>
</div>

<div class="ctx">
  <div class="ctx-lbls top"><span class="l-sys">▼ whole system ~14k</span></div>
  <div class="ctx-bar">
    <div class="ctx-smart" style="width:10%"></div>
    <div class="ctx-sys" style="width:1.4%"></div>
  </div>
  <div class="ctx-lbls">
    <span class="l-smart" style="left:10%">▲ smart zone ~100k</span>
    <span class="l-all">Opus 5.5 context · 1M ▲</span>
  </div>
</div>

<!-- One module = ZFL + its ZDL ≈ 5–7k tokens: an agent working on one module loads even less. Not theory: I tried it. Same models (ZFL + ZDL) as the only spec. Java and Kotlin monoliths and the microservices are done; Quarkus is experimental. Counted from the repos (git ls-files, 2026-11-30): models = arcadia-editions-modulith-api ZDLs + place-order-flow.zfl; NCLOC = non-blank, non-comment lines; tokens = chars/4; classes = .java files per module (src/main, src/test), excluding package-info and shared config. -->

<style>
.hw-lead { font-size: 22px !important; color: #31394d; margin: -14px 0 10px !important; }
.hw-grid { display: grid; grid-template-columns: 1fr auto; gap: 40px; align-items: center; margin: 16px -40px 0 -30px; }
.tree, .tree .row { display: flex; align-items: center; }
.tree .kids { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; margin-left: 12px; padding-left: 12px; }
.tree .kids > * { position: relative; }
.tree .kids > *::before { content: ""; position: absolute; left: -12px; top: 50%; width: 12px; border-top: 2px solid #31394d; }
.tree .kids > *::after { content: ""; position: absolute; left: -12px; top: -3px; bottom: -3px; border-left: 2px solid #31394d; }
.tree .kids > *:first-child::after { top: 50%; }
.tree .kids > *:last-child::after { bottom: 50%; }
.tree .kids > *:only-child::after { display: none; }
.tree .tn { position: relative; display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; border-radius: 8px; padding: 4px 9px; font-size: 12px; font-weight: 600; border: 1.5px solid; }
.tree .row > .tn::after, .tree > .tn::after { content: ""; position: absolute; right: -13.5px; top: 50%; width: 12px; border-top: 2px solid #31394d; }
.tree .tn svg { display: block; width: 14px; height: 14px; flex: none; margin: 0 !important; }
.tree .model { background: #f7a81b; border-color: #d98f0a; color: #31394d; font-size: 14px; }
.tree .impl { background: #00abc5; border-color: #008ba1; color: #fff; }
.tree .wip { background: #e2e8f0; border-color: #9aa5b1; color: #6b7785; }
.tree .svc { background: #e6f7fa; border-color: #00abc5; color: #31394d; font-size: 11px; font-weight: 500; padding: 3px 8px; }
.tree .svc svg { width: 12px; height: 12px; }
.hw-grid h3 { font-size: 17px !important; margin: 0 0 4px !important; color: #31394d; }
.hw-grid .mermaid, .hw-grid svg { margin: 0 auto 8px; }
.ms { width: 88%; margin: 0 auto; border-collapse: collapse; font-size: 14px; }
.ms th, .ms td { padding: 3px 8px !important; border-bottom: 1px solid #e2e8f0; text-align: right; white-space: nowrap; }
.ms th:first-child, .ms td:first-child { text-align: left; }
.ms thead th { color: #6b7785; font-weight: 700; }
.ms tr.zfl td:first-child { color: #d98f0a; font-weight: 700; }
.ms tbody td:first-child { color: #008ba1; }
.ms tfoot td { font-weight: 700; border-top: 2px solid #31394d; border-bottom: none; color: #31394d !important; }
.ms-note { font-size: 13px !important; margin-top: 10px !important; color: #31394d; text-align: center; }
.ctx { margin: 36px 0 0 -10px; }
.ctx-bar { position: relative; height: 24px; background: #e2e8f0; border-radius: 5px; overflow: hidden; }
.ctx-smart { position: absolute; left: 0; top: 0; height: 100%; background: #b5e3cc; border-right: 2px solid #3fb27f; }
.ctx-sys { position: absolute; left: 0; top: 0; height: 100%; background: #f7a81b; min-width: 4px; }
.ctx-lbls { position: relative; height: 20px; margin-top: 4px; font-size: 13px; font-weight: 700; }
.ctx-lbls span { position: absolute; top: 0; white-space: nowrap; }
.l-sys { left: 0; color: #d98f0a; }
.l-smart { transform: translateX(-6px); color: #3fb27f; }
.ctx-lbls.top { margin: 0 0 3px; }
.l-all { right: 0; color: #6b7785; }
</style>

---
layout: default
title: 'Too many balls in the air'
hide: true
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/too-many-balls.png" todo="Too many balls in the air" h="437px" />
</div>

<!--
This year I wasn't researching SDD. I was building a language to digitize Event Storming, a fictional company to test governance, a platform to visualize it all.
Migrating to Java + IntelliJ Platform, running in VS Code and the browser. All with agents.
Saturdays integrating and releasing libraries in order, one after another. I hit the ceiling.
-->

---
layout: default
title: 'Arcadia Editions in Miro'
---

<div style="margin:20px -55px 10px">
<Shot src="/003-event-storming-arcadia-editions.jpg" todo="First Miro Event Storming" />
</div>

---
layout: default
title: 'ZFL: Building Blocks'
---

```zfl
// policy: when <event> do <command>, and the events it emits
when OrderCreated do authorizePayment {
    emits PaymentAuthorized
    emits PaymentDeclined
    emits PaymentFailed
}
```

---
layout: default
title: 'ZFL: Building Blocks'
---

```zfl
// sync calls: call + response
when StartOrderCheckout do startOrderCheckout {
    call reserveStock
    on StockReservedResult emits OrderCreated
    on StockUnavailableResult emits StockUnavailable
}

do reserveStock {
    response StockReservedResult
    response StockUnavailableResult
}
```

---
layout: default
title: 'ZFL: Building Blocks'
---

```zfl
// outcomes name each branch; service says who owns the command
when OrderCreated do authorizePayment {
    service PaymentsProcessing.PaymentsProcessingService
    @outcome(authorized)
    emits PaymentAuthorized
    @outcome(declined)
    emits PaymentDeclined
    @failure @outcome(failed)
    emits PaymentFailed
}
```

---
layout: default
title: 'ZFL Projections - Event Flow'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/zfl-eventflow-to-the-side.png" todo="ZDL: Event Flow" h="437px" />
</div>

---
layout: default
title: 'ZFL Projections - Systems'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/zfl-systems.png" todo="ZFL Systems" h="437px" />
</div>

---
layout: default
title: 'ZFL Projections - Sequence Diagrams'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/zfl-sequence-diagrams-to-the-side.png" todo="ZFL: Sequence diagrams" h="437px" />
</div>

---
layout: section
title: 'Zoom in'
---

<div class="zoom-stage">
  <div class="zoom-word">ZFL to ZDLs</div>
  <div v-click class="zoom-glass">
    <img src="/magnifying-glass.png" alt="Magnifying glass" />
  </div>
</div>

<!-- Zoom from the business flow (ZFL) into each bounded context (ZDLs). -->

<style>
.zoom-stage { position: relative; width: 860px; height: 380px; margin: -20px auto 0; }
.zoom-word {
  position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%);
  text-align: center; font-size: 110px; font-weight: 700; color: #31394d; white-space: nowrap;
  z-index: 1;
}
.zoom-glass {
  position: absolute; width: 380px; height: 380px; left: 442px; top: 36px;
  transform: rotate(-20deg); /* more negative = more horizontal handle */
  z-index: 0; /* behind the letters once in place */
  /* z-index flips after the 0.9s move: glass enters in front, then goes behind */
  transition: transform 0.9s cubic-bezier(.2,.8,.2,1), opacity 0.6s ease, z-index 0s linear 0.9s;
}
.zoom-glass.slidev-vclick-hidden { opacity: 0 !important; transform: translate(220px, 80px) rotate(10deg) scale(.7); z-index: 2; }
.zoom-glass img { width: 100%; height: 100%; mix-blend-mode: multiply; }
</style>

---
layout: default
title: 'From ZFL: what we have to build'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/zfl-systems.png" todo="ZFL Systems" h="437px" />
</div>

<!-- Same Systems projection, different question: from one ZFL we know which systems to build, and which commands and events each one implements. -->

---
layout: default
title: 'One business flow: many bounded contexts'
---

<div style="display:flex;justify-content:center">

```mermaid {scale: 0.70}
%%{init: {"layout": "dagre", "flowchart": {"rankSpacing": 200, "wrappingWidth": 600}}}%%
flowchart LR
  ZFL("<span style='display:inline-flex;align-items:center;white-space:nowrap'><img src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzEzOTRkIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGNpcmNsZSBjeD0iNSIgY3k9IjYiIHI9IjIuNSIvPjxjaXJjbGUgY3g9IjUiIGN5PSIxOCIgcj0iMi41Ii8+PGNpcmNsZSBjeD0iMTkiIGN5PSIxMiIgcj0iMi41Ii8+PHBhdGggZD0iTTcuNSA2aDRhMyAzIDAgMCAxIDMgM3YwTTcuNSAxOGg0YTMgMyAwIDAgMCAzLTN2ME0xNC41IDEySDE2LjUiLz48L3N2Zz4K' style='display:inline-block;width:24px;height:24px;max-width:24px;flex:none;vertical-align:middle;margin-right:10px'/>place-order-flow.zfl</span>"):::flow
  ZFL --> A("<span style='display:inline-flex;align-items:center;white-space:nowrap'><img src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEyIDIgMyA3djEwbDkgNSA5LTVWN3oiLz48cGF0aCBkPSJNMyA3bDkgNSA5LTVNMTIgMTJ2MTAiLz48L3N2Zz4K' style='display:inline-block;width:22px;height:22px;max-width:22px;flex:none;vertical-align:middle;margin-right:10px'/>orders-checkout.zdl</span>"):::ctx
  ZFL --> B("<span style='display:inline-flex;align-items:center;white-space:nowrap'><img src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEyIDIgMyA3djEwbDkgNSA5LTVWN3oiLz48cGF0aCBkPSJNMyA3bDkgNSA5LTVNMTIgMTJ2MTAiLz48L3N2Zz4K' style='display:inline-block;width:22px;height:22px;max-width:22px;flex:none;vertical-align:middle;margin-right:10px'/>catalog-inventory.zdl</span>"):::ctx
  ZFL --> C("<span style='display:inline-flex;align-items:center;white-space:nowrap'><img src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEyIDIgMyA3djEwbDkgNSA5LTVWN3oiLz48cGF0aCBkPSJNMyA3bDkgNSA5LTVNMTIgMTJ2MTAiLz48L3N2Zz4K' style='display:inline-block;width:22px;height:22px;max-width:22px;flex:none;vertical-align:middle;margin-right:10px'/>payments-processing.zdl</span>"):::ctx
  ZFL --> D("<span style='display:inline-flex;align-items:center;white-space:nowrap'><img src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEyIDIgMyA3djEwbDkgNSA5LTVWN3oiLz48cGF0aCBkPSJNMyA3bDkgNSA5LTVNMTIgMTJ2MTAiLz48L3N2Zz4K' style='display:inline-block;width:22px;height:22px;max-width:22px;flex:none;vertical-align:middle;margin-right:10px'/>fulfillment-shipping.zdl</span>"):::ctx
  ZFL --> E("<span style='display:inline-flex;align-items:center;white-space:nowrap'><img src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEyIDIgMyA3djEwbDkgNSA5LTVWN3oiLz48cGF0aCBkPSJNMyA3bDkgNSA5LTVNMTIgMTJ2MTAiLz48L3N2Zz4K' style='display:inline-block;width:22px;height:22px;max-width:22px;flex:none;vertical-align:middle;margin-right:10px'/>notifications-consumer.zdl</span>"):::ctx
  classDef flow fill:#f7a81b,stroke:#d98f0a,color:#31394d,rx:14,ry:14,font-size:20px
  classDef ctx fill:#00abc5,stroke:#008ba1,color:#fff,rx:14,ry:14,font-size:18px
  linkStyle default stroke:#31394d,stroke-width:2px
```

</div>

---
layout: default
title: 'ZDL: Design Level Event Storming as Code'
---

<div style="margin:-32px -55px -38px">
<Shot src="/EventStorming-ZDL-Mapping.png" todo="2023 image: Event Storming design level mapped to ZDL" h="455px" />
</div>

---
layout: default
title: 'Built to last'
---

# What outlives the code?

<div style="height:300px;display:flex;align-items:center;justify-content:center">
  <ul class="outlives">
    <li v-click>Data</li>
    <li v-click>APIs</li>
    <li v-click>Events</li>
  </ul>
</div>

<style>
.outlives { list-style: none; margin: 0; padding: 0; text-align: left; }
.outlives li { display: flex; align-items: center; gap: 0.4em; font-size: 54px !important; font-weight: 700; line-height: 1.1 !important; margin: 0.18em 0 !important; color: #31394d; }
/* checkbox marker: cyan box with a check */
.outlives li::before {
  content: "✓"; flex: none; width: 1.4em; height: 1.4em; box-sizing: border-box;
  border: 0.14em solid #00abc5; border-radius: 0.2em;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.57em; font-weight: 900; line-height: 1; color: #00abc5;
}
</style>

<!-- Agentic coding makes code cheap. Rewrite the app in a year. Data, APIs, events must last. -->

---
layout: default
title: 'Built to last: Data'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:2px 10px 0;display:flex;align-items:flex-start;justify-content:center">
<Shot src="/zdl-data.png" todo="ZDL: Order aggregate" h="438px" />
</div>

---
layout: default
title: 'Built to last: APIs'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:2px 10px 0;display:flex;align-items:flex-start;justify-content:center">
<Shot src="/zdl-apis.png" todo="ZDL: OrdersCheckoutService" h="425px" />
</div>

---
layout: default
title: 'Built to last: Events'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/zdl-events.png" todo="ZDL: OrderConfirmed event" h="400px" />
</div>

---
layout: default
title: 'Connected Graph: ZFL ↔ ZDL'
---

<div class="link-panes">
<div class="link-pane zfl">
<b>place-order-flow.zfl</b>
<pre>systems {
  <span v-mark="{ at: 1, type: 'box', color: '#f7a81b' }">@zdl("catalog-inventory-api/domain-model.zdl")</span>
  CatalogInventory { ... }
}
&nbsp;
@compensates(reserveStock)
when <span v-mark="{ at: 1, type: 'underline', color: '#00abc5' }">PaymentDeclined</span>, ...
  do <span v-mark="{ at: 1, type: 'circle', color: '#3fb27f' }">releaseStock</span> {
    service CatalogInventory.InventoryService
    emits <span v-mark="{ at: 1, type: 'underline', color: '#9b6bd6' }">StockReleased</span>
}</pre>
</div>
<div class="link-pane zdl">
<b v-mark="{ at: 1, type: 'box', color: '#f7a81b' }">catalog-inventory-api/domain-model.zdl</b>
<pre>service InventoryService for (StockReservation) {
&nbsp;
  @asyncapi(api: PaymentsProcessingApi,
    channel: "<span v-mark="{ at: 1, type: 'underline', color: '#00abc5' }">payment-declined-event-v1</span>")
  @transition(from: [RESERVED, CONFIRMED],
              to: RELEASED)
  <span v-mark="{ at: 1, type: 'circle', color: '#3fb27f' }">releaseStock</span>(ReleaseStockInput)
    withEvents <span v-mark="{ at: 1, type: 'underline', color: '#9b6bd6' }">StockReleased</span>
}</pre>
</div>
</div>

<p v-click="1" class="link-verdict">ZFL + ZDLs → one connected graph, deterministically parseable.</p>

<!-- Every name in the ZFL points to something real in a ZDL. 1: system → ZDL file. 2: command → service method (with its state transition). 3: event consumed → AsyncAPI channel. 4: event emitted → ZDL event. Not a drawing: links you can follow, by parser or by LLM. -->

<style>
.link-panes { display: flex; gap: 20px; margin-top: -6px; }
.link-pane { flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 10px 14px; background: #fff; border: 2px solid #31394d; border-top-width: 8px; border-radius: 8px; }
.link-pane.zfl { border-top-color: #f7a81b; }
.link-pane.zdl { border-top-color: #00abc5; }
.link-pane b { font-size: 16px; color: #31394d; align-self: flex-start; }
.link-pane pre { margin: 0; font-family: 'Roboto Mono', Consolas, monospace; font-size: 14px; line-height: 1.45; color: #31394d; white-space: pre; background: none; }
.link-verdict { margin-top: 14px !important; font-size: 24px; font-weight: 700; text-align: center; color: #31394d; }
</style>

---
layout: default
title: 'Connected Graph'
---

<MetroMap />

<p style="margin-top:6px;font-size:24px;font-weight:700;text-align:center">Models become a connected graph.</p>

---
layout: default
title: 'Connected Graph: the parser'
hide: true
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/zenwave-architecture-github.png" todo="Screenshot: deterministic parser library (architecture repo on GitHub)" h="437px" />
</div>

---
layout: default
title: 'LLMs reason on the graph too'
---

<p style="margin:-10px 0 14px;font-size:26px;font-weight:700;text-align:center">“What happens to the stock if the payment is declined?”</p>

<GraphTrace :step="5" />

<p style="margin-top:10px;font-size:22px;text-align:center;color:#31394d">
Stock is released <span style="color:#6b7785">(compensates reserveStock)</span> and the order is cancelled.
</p>

<!-- Option 1. No parser: the agent follows the links. Click by click: authorize → declined → releaseStock → StockReleased/cancelOrder → OrderCancelled. -->


---
layout: default
title: 'Connected graph · agents'
hide: true
---

# LLMs reason on the graph too

No library needed: agents read ZFL + ZDLs and follow the links.

---
layout: default
title: 'What is formal verification?'
hide: true
---

<div class="fv">
  <div class="fv-col tests">
    <small>Tests</small>
    <b>Check the cases you thought of</b>
    <span>A few paths, chosen by a human</span>
  </div>
  <div v-click="1" class="fv-col proof">
    <small>Formal verification</small>
    <b>Check every possible state</b>
    <span>All interleavings, all orderings, all failures</span>
  </div>
</div>

<div v-click="2" class="fv-props">
  <p><b>Safety</b> · something bad never happens <em>"never ship an unpaid order"</em></p>
  <p><b>Liveness</b> · something good eventually happens <em>"a declined payment always releases the stock"</em></p>
</div>

<!-- Define it before using it. Tests sample the behaviour; formal verification (model checking) explores every reachable state of a model and checks properties. Two kinds of property: safety and liveness. Reference tool: TLA+. -->

<style>
.fv { display: flex; gap: 28px; justify-content: center; margin-top: 6px; }
.fv-col { display: flex; flex-direction: column; gap: 6px; width: 380px; padding: 14px 20px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); }
.fv-col.tests { border-left: 6px solid #9aa5b1; }
.fv-col.proof { border-left: 6px solid #f7a81b; }
.fv-col small { font-size: 15px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; }
.fv-col b { font-size: 28px; line-height: 1.2; color: #31394d; }
.fv-col span { font-size: 18px; color: #31394d; }
.fv-props { margin-top: 30px; }
.fv-props p { margin: 0.4em 0 !important; font-size: 22px; color: #31394d; }
.fv-props em { color: #6b7785; }
</style>

---
layout: default
title: 'Why formal verification?'
hide: true
---

<div class="why">
  <p class="why-lead">In an event-driven flow, the bugs live <span class="hl">between</span> services</p>
  <ul class="why-list">
    <li v-click="1">Race conditions between events</li>
    <li v-click="2">Lost or missing compensations</li>
    <li v-click="3">Stuck states: orders that never finish</li>
  </ul>
  <p v-click="4" class="why-end">Tests rarely find them. Exploring every state does.</p>
</div>

<!-- DRAFT, content to review. Why, not how: the hard bugs in event-driven flows are in the interleavings between services, not inside one service. Tests sample a few paths; model checking explores all of them. -->

<style>
.why-lead { margin: 0 0 18px !important; font-size: 32px !important; font-weight: 700; color: #31394d; }
.why-lead .hl { color: #f7a81b; }
.why-list { list-style: none; margin: 0; padding: 0; }
.why-list li { font-size: 28px !important; font-weight: 600; margin: 0.4em 0 0 1em !important; color: #31394d; }
.why-list li::before { content: "⚠"; margin-right: 0.5em; color: #f7a81b; }
.why-end { margin-top: 26px !important; font-size: 28px !important; font-weight: 700; color: #00abc5; }
</style>

---
layout: default
title: 'Towards formal verification'
hide: true
---

# Towards formal verification?

<div style="height:300px;display:flex;align-items:center;justify-content:center">
  <ul class="tbd">
    <li v-click>ZFL links the state machines of each ZDL into one flow</li>
    <li v-click>Every action has its compensation</li>
    <li v-click>Each ZDL state machine is valid by itself</li>
    <li v-click>With discipline → verifiable business flows</li>
  </ul>
</div>

<!-- Pointer only, not a promise. Building blocks are in ZFL; needs discipline. Orange = not green yet, not red: still to be proven. -->

<style>
.tbd { list-style: none; margin: 0; padding: 0; text-align: left; }
.tbd li { display: flex; align-items: center; gap: 0.6em; font-size: 30px !important; font-weight: 700; line-height: 1.2 !important; margin: 0.35em 0 !important; color: #31394d; }
/* orange checkbox: checks we need to pass; not green yet, not red either */
.tbd li::before {
  content: "✓"; flex: none; width: 1.3em; height: 1.3em; box-sizing: border-box;
  border: 0.12em solid #f7a81b; border-radius: 0.2em;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.85em; font-weight: 900; line-height: 1; color: #f7a81b;
}
</style>

---
layout: section
title: 'Formal Verification'
---

<h1 style="font-size:64px !important;text-align:center">Formal Verification</h1>

<!-- Pillar 2: proving the design is correct. Experiments with the models and TLA+. -->

---
layout: default
title: 'What is formal verification?'
hide: true
---

<div class="fv">
  <div class="fv-col tests">
    <small>Tests</small>
    <b>Check the cases you thought of</b>
    <span>A few paths, chosen by a human</span>
  </div>
  <div v-click="1" class="fv-col proof">
    <small>Formal verification</small>
    <b>Check every possible state</b>
    <span>All interleavings, all orderings, all failures</span>
  </div>
</div>

<div v-click="2" class="fv-props">
  <p><b>Safety</b> · something bad never happens <em>"never ship an unpaid order"</em></p>
  <p><b>Liveness</b> · something good eventually happens <em>"a declined payment always releases the stock"</em></p>
</div>

<!-- Define it before using it. Tests sample the behaviour; formal verification (model checking) explores every reachable state of a model and checks properties. Two kinds of property: safety and liveness. Reference tool: TLA+. -->

<style>
.fv { display: flex; gap: 28px; justify-content: center; margin-top: 6px; }
.fv-col { display: flex; flex-direction: column; gap: 6px; width: 380px; padding: 14px 20px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); }
.fv-col.tests { border-left: 6px solid #9aa5b1; }
.fv-col.proof { border-left: 6px solid #f7a81b; }
.fv-col small { font-size: 15px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; }
.fv-col b { font-size: 28px; line-height: 1.2; color: #31394d; }
.fv-col span { font-size: 18px; color: #31394d; }
.fv-props { margin-top: 30px; }
.fv-props p { margin: 0.4em 0 !important; font-size: 22px; color: #31394d; }
.fv-props em { color: #6b7785; }
</style>

---
layout: default
title: 'Why formal verification?'
hide: true
---

<div class="why">
  <p class="why-lead">In an event-driven flow, the bugs live <span class="hl">between</span> services</p>
  <ul class="why-list">
    <li v-click="1">Race conditions between events</li>
    <li v-click="2">Lost or missing compensations</li>
    <li v-click="3">Stuck states: orders that never finish</li>
  </ul>
  <p v-click="4" class="why-end">Tests rarely find them. Exploring every state does.</p>
</div>

<!-- DRAFT, content to review. Why, not how: the hard bugs in event-driven flows are in the interleavings between services, not inside one service. Tests sample a few paths; model checking explores all of them. -->

<style>
.why-lead { margin: 0 0 18px !important; font-size: 32px !important; font-weight: 700; color: #31394d; }
.why-lead .hl { color: #f7a81b; }
.why-list { list-style: none; margin: 0; padding: 0; }
.why-list li { font-size: 28px !important; font-weight: 600; margin: 0.4em 0 0 1em !important; color: #31394d; }
.why-list li::before { content: "⚠"; margin-right: 0.5em; color: #f7a81b; }
.why-end { margin-top: 26px !important; font-size: 28px !important; font-weight: 700; color: #00abc5; }
</style>

---
layout: default
title: 'Towards formal verification'
hide: true
---

# Towards formal verification?

<div style="height:300px;display:flex;align-items:center;justify-content:center">
  <ul class="tbd">
    <li v-click>ZFL links the state machines of each ZDL into one flow</li>
    <li v-click>Every action has its compensation</li>
    <li v-click>Each ZDL state machine is valid by itself</li>
    <li v-click>With discipline → verifiable business flows</li>
  </ul>
</div>

<!-- Pointer only, not a promise. Building blocks are in ZFL; needs discipline. Orange = not green yet, not red: still to be proven. -->

<style>
.tbd { list-style: none; margin: 0; padding: 0; text-align: left; }
.tbd li { display: flex; align-items: center; gap: 0.6em; font-size: 30px !important; font-weight: 700; line-height: 1.2 !important; margin: 0.35em 0 !important; color: #31394d; }
/* orange checkbox: checks we need to pass; not green yet, not red either */
.tbd li::before {
  content: "✓"; flex: none; width: 1.3em; height: 1.3em; box-sizing: border-box;
  border: 0.12em solid #f7a81b; border-radius: 0.2em;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.85em; font-weight: 900; line-height: 1; color: #f7a81b;
}
</style>

---
layout: default
title: 'When correct pieces behave incorrectly'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/three-pillars-formal-verification-featured.webp" todo="FV featured: green services, one red path" h="437px" />
</div>

<p class="cp-question">What about the scenarios we haven't thought of?</p>

<!-- Pillar 2. Easy: one endpoint, one topic. Hard: the system as a whole. Concurrent processes, events in any order, timers expire, operations fail, compensations fire. Each service correct in isolation, the system incorrect. We draw diagrams, walk scenarios, write tests... for the scenarios we thought of. Formal verification: describe pieces + interactions + what "correct" means (safety: bad never happens; liveness: good eventually happens). Model checker explores every reachable state and gives a counterexample. At design time, before any code. Reference: TLA+ (Lamport). -->

<style>
.cp-question {
  position: absolute; left: 55px; right: 55px; bottom: 18px; margin: 0 !important; padding: 10px 16px;
  background: #fff; border-left: 6px solid #f7a81b; box-shadow: 0 4px 14px rgba(49,57,77,.18);
  font-size: 26px; font-weight: 700; color: #31394d; text-align: center;
}
</style>

---
layout: two-columns
title: 'Formal verification with TLA+'
class: code-tla
---

::left::

```tla
---- MODULE PlaceOrder ----
EXTENDS Naturals
VARIABLES order, stock, payment
vars == <<order, stock, payment>>

Init ==
  /\ order   = "CREATED"
  /\ stock   = "RESERVED"
  /\ payment = "PENDING"

Authorize ==
  /\ payment  = "PENDING"
  /\ payment' = "AUTHORIZED"
  /\ UNCHANGED <<order, stock>>

Decline ==
  /\ payment  = "PENDING"
  /\ payment' = "DECLINED"
  /\ UNCHANGED <<order, stock>>
```

::right::

```tla
ReleaseStock ==   \* compensates reserveStock
  /\ payment = "DECLINED"
  /\ stock   = "RESERVED"
  /\ stock'  = "RELEASED"
  /\ UNCHANGED <<order, payment>>

CancelOrder ==
  /\ stock  = "RELEASED"
  /\ order  = "CREATED"
  /\ order' = "CANCELLED"
  /\ UNCHANGED <<stock, payment>>

Next == Authorize \/ Decline
          \/ ReleaseStock \/ CancelOrder
Spec == Init /\ [][Next]_vars /\ WF_vars(Next)

\* a declined payment never leaks stock
NoLeak == (payment = "DECLINED")
            ~> (stock = "RELEASED" /\ order = "CANCELLED")
===========================
```


<!-- TLA+ = the real thing for formal verification, but nobody on the team reads this. ZFL + ZDL: not 100% of what TLA+ checks, but user friendly. Same flow as the ZFL "when PaymentDeclined do releaseStock" lines. -->

<style>
.code-tla { --slidev-code-font-size: 13px; --slidev-code-line-height: 1.3; }
.tla-verdict {
  position: absolute; left: 55px; right: 55px; bottom: 18px; padding: 10px 16px;
  background: #fff; border-left: 6px solid #f7a81b; box-shadow: 0 4px 14px rgba(49,57,77,.18);
  font-size: 24px; font-weight: 700; color: #31394d;
}
</style>

---
layout: default
title: 'What a formal specification describes'
---

<ul class="fspec">
  <li><ph-circles-four-bold class="ic" />The <b>state</b> of the system and its possible initial states</li>
  <li><ph-arrows-left-right-bold class="ic" />The <b>actions</b> that can change that state</li>
  <li><ph-seal-check-bold class="ic" />The <b>properties</b> we want the system to satisfy</li>
  <li><ph-warning-bold class="ic" />The <b>assumptions</b> under which the system operates</li>
</ul>

<!-- Properties: safety (something bad never happens) and liveness (something desired eventually happens). Model checking explores all reachable states of a finite model; on a violation it gives a counterexample: the sequence of actions that led to it. At design time, before code. Reference language: TLA+ (Lamport). -->

<style>
.fspec { list-style: none; margin: 20px 0 0; padding: 0; }
.fspec li { font-size: 32px !important; line-height: 1.3 !important; margin: 0.55em 0 !important; color: #31394d; }
.fspec li b { color: #d98f0a; }
.fspec .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #f7a81b; }
</style>

---
layout: default
title: "Don't we already have it in our domain models?"
hide: true
---

<table class="fv-map">
  <thead><tr><th>ZFL</th><th>ZDL</th><th>What it tells us</th></tr></thead>
  <tbody>
    <tr><td></td><td><code>@lifecycle</code>, <code>@transition</code></td><td>Aggregate states and transitions</td></tr>
    <tr><td><code>emits</code></td><td><code>withEvents</code></td><td>Possible outcomes of a command</td></tr>
    <tr><td><code>when Event do command</code></td><td><code>@listener</code></td><td>Async interactions between contexts</td></tr>
    <tr><td><code>call</code></td><td><code>@calls</code></td><td>Sync interactions</td></tr>
    <tr><td><code>@time</code></td><td><code>@timer</code></td><td>Time-triggered actions</td></tr>
    <tr><td><code>@compensates</code></td><td></td><td>Compensation relationships</td></tr>
    <tr><td><code>@outcome</code>, <code>end</code></td><td></td><td>Declared outcomes of a business flow</td></tr>
  </tbody>
</table>

<!-- First thought when learning TLA+: with DDD as code we already describe lifecycles, commands, events, transitions and interactions between BCs in a machine-readable language. Much of the structure of a state machine, distributed across aggregates and contexts. Open question: how much translates to a formal spec without inventing design decisions the modeller never made. -->

<style>
.fv-map { width: 100%; border-collapse: collapse; font-size: 20px; color: #31394d; }
.fv-map th { text-align: left; padding: 6px 12px; border-bottom: 3px solid #31394d; }
.fv-map th:nth-child(1) { color: #d98f0a; }
.fv-map th:nth-child(2) { color: #00abc5; }
.fv-map td { padding: 6px 12px; border-bottom: 1px solid #d6dbe1; }
.fv-map code { font-size: 18px; }
</style>

---
layout: default
title: 'One policy: from the models to TLA+'
class: code-sm
hide: true
---

````md magic-move {lines: true}
```zfl
// ZFL: the policy, when StockReleased do cancelOrder
@compensates(startOrderCheckout)
when StockReleased do cancelOrder {
    service OrdersCheckout.OrdersCheckoutService
    emits OrderCancelled
}
```

```zfl {2-3}
// ZDL: who listens, and from which states
@listener(zdl: CatalogInventoryZdl, event: StockReleased)
@transition(from: [CREATED, CONFIRMED], to: CANCELLED)
cancelOrder(CancelOrderInput) Order withEvents OrderCancelled
```

```tla
\* TLA+: the same step as an action
CancelOrder ==
  /\ "StockReleased" \in pending
  /\ IF order \in {"CREATED", "CONFIRMED"}
     THEN /\ order' = "CANCELLED"
          /\ Emit("StockReleased", {"OrderCancelled"})
     ELSE /\ UNCHANGED order
          /\ Emit("StockReleased", {})
  /\ UNCHANGED <<reservation, payment>>
```

```tla {2-3}
\* TLA+: what the models don't say
\* the ELSE branch: what happens in an unexpected state?
\* `pending`: how events are delivered, in which order
NoHoldOnCancelledOrder ==
  Quiescent => ~(order = "CANCELLED" /\ payment = "AUTHORIZED")
```
````

<!-- Trigger, guard and target state come straight from the models. The ELSE branch, event delivery and the property itself do not: they come from prose or assumptions. -->

---
layout: default
title: 'ZFL Projections - Event Flow with System Lanes'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/eventflow-lanes.png" todo="Event Flow with Lanes" h="437px" />
</div>

---
layout: two-columns
title: 'ZFL → state machine per bounded context'
---

::left::

<h3 style="font-size:1.4em">Process level: transitions between systems</h3>

```mermaid {scale: 0.7}
sequenceDiagram
    Customer->>Orders: startOrderCheckout
    Orders->>Payments: authorizePayment
    Payments-->>Orders: PaymentAuthorized
    Orders->>Orders: confirmOrder
```

<p style="font-size:0.8em">Each system owns its state machine. Zoom in: <b>Orders</b></p>

::right::

<div style="border-left:2px solid #ccc;padding-left:24px;margin-left:24px">

```mermaid {scale: 0.75}
stateDiagram-v2
    [*] --> CREATED : startOrderCheckout
    CREATED --> CONFIRMED : confirmOrder
    CREATED --> CANCELLED : cancelOrder
    CONFIRMED --> CANCELLED : cancelOrder
    CANCELLED --> [*]
```

</div>

---
layout: default
title: 'An experiment: model-checking Arcadia Editions'
---

<div class="xp">
<div class="xp-col">
<b class="xp-h">Exploring every path · Place Order flow</b>
<table class="xp-t">
  <tbody>
    <tr><td>Parsing</td><td>7 of 7 files conform to their grammars</td></tr>
    <tr><td>Static checks ZFL ↔ ZDL</td><td><strong>19 errors</strong></td></tr>
    <tr><td>All paths, one order</td><td>220 states · 8 final states · <strong class="bad">3 incorrect</strong></td></tr>
    <tr><td>Repaired design</td><td>312 states · <strong class="ok">no incorrect final states</strong></td></tr>
  </tbody>
</table>
</div>
<div v-click class="xp-col">
<b class="xp-h">How far from TLA+? <small>0 = vocabulary · 100 = mechanical translation</small></b>
<table class="xp-t">
  <tbody>
    <tr><td>Current Arcadia domain models</td><td class="n">30–45</td></tr>
    <tr><td>With stricter modelling discipline</td><td class="n">45–58</td></tr>
    <tr><td>With five additional language conventions</td><td class="n">65–80</td></tr>
    <tr><td>Reference TLA+ specification</td><td class="n">100</td></tr>
  </tbody>
</table>
</div>
</div>

<!-- Independent agent run: only the two grammars, their docs and the Arcadia models (1 ZFL + 6 ZDLs). ~1,200 lines of Python, no TLA+ tooling. 19 errors from static analysis alone. 3 incorrect final states: customer charged for a cancelled order, orphaned payment hold, fulfillment scheduled on a cancelled order. First one: race between happy path and reservation timer. Catch: it had to assume event delivery, timers, unexpected states; properties came from prose. Scores: one agent's judgment, one slice of one flow, reference spec not reviewed nor run through TLC. Not verification coverage. Missing: execution semantics, outcome↔state link, explicit correct end states. Markdown SDD spec: ~5–10 (different scale). -->

<style>
.xp { display: flex; gap: 24px; margin-top: 4px; }
.xp-col { flex: 1; padding: 10px 14px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-top: 6px solid #f7a81b; border-radius: 6px; }
.xp-h { display: block; font-size: 18px; color: #31394d; margin-bottom: 6px; }
.xp-h small { display: block; font-weight: 400; font-size: 13px; color: #6b7785; }
.xp-t { width: 100%; border-collapse: collapse; font-size: 16px; color: #31394d; }
.xp-t td { padding: 7px 6px; border-bottom: 1px solid #d6dbe1; vertical-align: top; }
.xp-t td:first-child { color: #6b7785; }
.xp-t td.n { text-align: right; font-weight: 700; white-space: nowrap; }
.xp-t .bad { color: #d64545; }
.xp-t .ok { color: #3fb27f; }
</style>

---
layout: default
title: 'ZFL is not 100% of TLA+'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/tla-vs-zfl-zdl.webp" todo="Same rule: TLA+ vs ZFL + ZDL" h="437px" />
</div>

<p v-click class="cp-question">ZFL is not 100% of TLA+ … but humans can read it.</p>

<!-- How many of us write a TLA+ spec for every business flow? I don't. But I do write domain models. If they give a useful subset of FV with a small extra modelling effort: a warning in the IDE, the same checks in CI. Doesn't replace TLA+ or an expert. Still a hypothesis: blog post on ivangsa.com. -->

<style>
.cp-question {
  position: absolute; left: 55px; right: 55px; bottom: 18px; margin: 0 !important; padding: 10px 16px;
  background: #fff; border-left: 6px solid #f7a81b; box-shadow: 0 4px 14px rgba(49,57,77,.18);
  font-size: 26px; font-weight: 700; color: #31394d; text-align: center;
}
</style>

---
layout: section
title: 'Verification Contract'
---

<h1 style="font-size:64px !important;text-align:center">Verification Contract</h1>

<!-- Pillar 3: validating the result. -->

---
layout: default
title: 'Verification Contract'
---

<div class="vc-center" style="margin:-34px -40px -38px">
<Shot src="/who-verifies-the-builder-assurance-build-planes.png" todo="Assurance plane / build plane (Sion and April, Fig. 1)" h="380px" />
<p class="vc-src">Sion and April, <a href="https://arxiv.org/abs/2610.28667" target="_blank"><i>Who Verifies the Builder?</i></a> (2026), Fig. 1 (redrawn) · arxiv.org/abs/2610.28667</p>
</div>

<!-- Term from Sion and April: a contract "stating what must be demonstrated before release". Assurance plane separate from build plane; Phase A spec-first without access to the implementation, frozen; Phase B implementation-aware; evidence → Assurance Report → human release decision. -->

<style>
.vc-center { height: 457px; display: flex; flex-direction: column; justify-content: center; }
.vc-src { text-align: center; font-size: 16px !important; color: #6b7785; margin-top: 10px !important; }
.vc-src a { color: #008ba1; }
</style>

---
layout: default
title: 'Verification Contract'
---

<div class="vc-center" style="margin:-34px 0 -38px">
<p class="vc-lead">As Sion and April define it, a Verification Contract is:</p>

<ul class="vc">
  <li>A list of <b>falsifiable guarantees</b> per requirement</li>
  <li>Written in natural language, and <b>approved by a human</b></li>
  <li>Stating <b>which techniques and evidence</b> are required to support each guarantee</li>
</ul>
</div>

<style>
.vc-center { height: 457px; display: flex; flex-direction: column; justify-content: center; }
.vc-lead { font-size: 26px !important; color: #6b7785; margin: 0 !important; }
.vc { list-style: none; margin: 30px 0 0; padding: 0; }
.vc li { font-size: 28px !important; margin: 0.6em 0 !important; color: #31394d; padding-left: 1.2em; text-indent: -1.2em; }
.vc li::before { content: "▸"; display: inline-block; width: 1.2em; text-indent: 0; color: #3fb27f; }
</style>

---
layout: default
title: 'Executable Verification Contract'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;position:relative">
<div style="height:100%;display:flex;align-items:center;justify-content:center">
<Shot src="/behaviour-validation-loops-planes-full.webp" todo="Human in the loop / baseline / AFK loop with VC and EVC" h="437px" />
</div>
<div v-click class="evc-reveal">
<Shot src="/behaviour-validation-hitl-baseline-afk.webp" todo="HITL / baseline / AFK" h="437px" />
</div>
</div>

<style>
.evc-reveal { position: absolute; inset: 0; padding: 10px; background: var(--iv-white, #fff); display: flex; align-items: center; justify-content: center; }
</style>

<!-- VC and EVC produced in the human in the loop (Phase A in the human loop: agent drafts the EVC, human decides), frozen in an approved baseline, read-only for the agents. Phase B in the AFK loop produces the Assurance Report. Changes to VC/EVC go back to spec + human review, never through the implementing agent: shifting behaviour validation left. -->

---
layout: default
title: 'Executable Verification Contract'
---

# Executable Verification Contract

<ul class="bv">
  <li v-click>Specification by Example</li>
  <li v-click>Acceptance TDD</li>
  <li v-click>Property-Based Testing</li>
</ul>

<blockquote v-click class="bv-quote">Building this Executable Verification Contract <b>upfront</b> against real environments is the hard part.</blockquote>

<!-- Well-known techniques to build the EVC: acceptance examples (given/when/then), properties and invariants, stateful sequence tests, forbidden scenarios. All need a known initial state (given), actions (when) and the oracle (then). The hard part: doing it upfront, against real environments. -->

<style>
.bv { list-style: none; margin: 30px 0 0; padding: 0; }
.bv li { font-size: 36px !important; font-weight: 700; margin: 0.5em 0 !important; color: #31394d; }
.bv li::before { content: "▸"; margin-right: 0.5em; color: #3fb27f; }
.bv-quote { font-size: 24px !important; border-left: 4px solid #3fb27f; padding-left: 14px; margin-top: 36px; color: #31394d; }
</style>

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">Extra Ball</h1>

<!-- Extra Ball 1/5: deterministic code generation -->

---
layout: section
title: 'Deterministic Generation'
---

<h1 style="font-size:64px !important;text-align:center">Deterministic Generation</h1>


---
layout: default
title: 'Deterministic Generation'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/zenwave-website-light.png" todo="Screenshot: ZenWave website" h="437px" />
</div>

<!-- Flashback: ZenWave -->

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">Extra Ball</h1>

<!-- Extra Ball 2/5: architecture manifest -->

---
layout: section
title: 'Architecture Manifest'
---

<h1 style="font-size:64px !important;text-align:center">Architecture Manifest</h1>

---
layout: default
title: 'Architecture Manifest'
---

<div class="am-yml">

```yaml
"orders-checkout":
  id: "orders.checkout.orders-checkout"
  repository: "orders-checkout-api"
  version: "0.1.0"
  artifacts:
    - type: asyncapi
      path: "asyncapi.yml"
      version: "0.1.0"
      releaseGroup: asyncapi-all
    - type: asyncapi-client
      path: "asyncapi-client.yml"
      version: "0.1.0"
      releaseGroup: asyncapi-all
  consumers:
    - "payments.payment-processing.payments-processing#asyncapi-client"
    - "fulfillment.shipping.fulfillment-shipping#asyncapi-client"
    - "notifications.customer-communications.notifications-consumer#asyncapi-client"
```

</div>

<style>
.am-yml { margin-top: 4px; }
.am-yml .slidev-code { --slidev-code-font-size: 17px; --slidev-code-line-height: 1.38; }
</style>

---
layout: default
title: 'Architecture Manifest'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/015-release-to-manifest-loop.webp" todo="Release to manifest loop" h="437px" />
</div>

---
layout: default
title: 'Architecture Platform for VSCode'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/zenwave-platform-vscode.png" todo="Screenshot: ZenWave platform in VS Code" h="437px" />
</div>

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">Extra Ball</h1>

<!-- Extra Ball 4/5: generating an EventCatalog from the Architecture Manifest -->

---
layout: default
title: 'Generating an EventCatalog from Architecture Manifest'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/eventcatalog-screenshot-light.png" todo="Screenshot: Event Catalog" h="437px" />
</div>

<!-- The Event Catalog generated from the manifest. -->

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">Extra Ball</h1>

<!-- Extra Ball 5/5: provisioning Kafka from AsyncAPI with Terraform -->

---
layout: default
title: 'Provisioning Kafka from AsyncAPI with Terraform'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/015-public-vs-client-contract.webp" todo="Public vs client contract" h="437px" />
</div>

---
layout: section
title: 'Software Engineering in 2026'
---

<h1 style="font-size:64px !important;text-align:center">When Code Is Cheap</h1>

<!-- Closing the circle: back to the opening question. -->

---
layout: section
title: 'Software Engineering in 2026'
---

<ul class="opening-list">
  <li><ph-code-bold class="ic code" />Generating <span class="code">code</span> becomes cheap</li>
  <li><ph-magnifying-glass-bold class="ic verify" /><span class="verify">Design and verification</span> still not
    <ul>
      <li class="p1"><ph-compass-bold class="ic" />Understanding the domain <span v-click="1" class="pillar">DDD as Code</span></li>
      <li class="p2"><ph-seal-check-bold class="ic" />Proving the design is correct <span v-click="2" class="pillar">Formal Verification</span></li>
      <li class="p3"><ph-flask-bold class="ic" />Validating the result <span v-click="3" class="pillar">Verification Contract</span></li>
    </ul>
  </li>
</ul>

<!-- Recap: same opening slide, now with the answers. DDD: fully answered today (DDD as code: ZFL + ZDL). FV: a first look, still a hypothesis (ZFL + ZDL → TLA+). SbE: examples agreed and approved BEFORE handing the spec to the agent; independent check of the code (acceptance tests in the demo). Series on ivangsa.com. -->

<style>
.opening-list { list-style: none; margin: 0; padding: 0; text-align: left; }
.opening-list li { font-size: 40px !important; font-weight: 700; line-height: 1.3 !important; margin: 0.5em 0 !important; color: #31394d; }
.opening-list .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #6b7785; }
.opening-list ul { list-style: none; margin: 0.5em 0 0 1.6em; padding: 0; }
.opening-list ul li { font-size: 32px !important; font-weight: 700; margin: 0.45em 0 !important; }
.opening-list .pillar { margin-left: 0.4em; padding: 0 0.35em; border-radius: 6px; font-size: 0.8em; color: #fff; }
.opening-list .p1 .pillar { background: #00abc5; }
.opening-list .p2 .pillar { background: #f7a81b; color: #31394d; }
.opening-list .p3 .pillar { background: #3fb27f; }
.opening-list .code { color: #00abc5; }
.opening-list .verify { color: #f7a81b; }
</style>

---
layout: default
title: 'Software Engineering in 2026'
hide: true
---

<div class="recap">
  <p class="recap-q">Code is cheap. <span class="verify">Design and verification</span> still not.</p>
  <div class="recap-row spec">
    <span class="q"><ph-compass-bold class="ic" />Understanding the domain</span>
    <span v-click="1" class="a">→ DDD as code: ZFL + ZDL</span>
  </div>
  <div class="recap-row prove">
    <span class="q"><ph-seal-check-bold class="ic" />Proving the design</span>
    <span v-click="2" class="a">→ towards Formal Verification</span>
  </div>
  <div class="recap-row sbe">
    <span class="q"><ph-flask-bold class="ic" />Validating the result</span>
    <span v-click="3" class="a">→ Specification by Example</span>
  </div>
</div>

<!-- Recap: the three pillars of agentic engineering. Pillar 1: fully answered today (DDD as code). Pillar 2: a first look, still a hypothesis (ZFL + ZDL → TLA+). Pillar 3: concrete examples agreed and approved BEFORE handing the spec to the agent; an independent check of the code it produces (acceptance tests in the demo). Series on ivangsa.com. -->

<style>
.recap { display: flex; flex-direction: column; gap: 22px; margin-top: 10px; }
.recap .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #6b7785; }
.recap-q { margin: 0 0 6px !important; font-size: 36px !important; font-weight: 700; color: #31394d; }
.recap-q .verify { color: #f7a81b; }
.recap-row { display: flex; align-items: baseline; gap: 18px; margin-left: 1.2em; font-size: 30px; font-weight: 700; color: #31394d; }
.recap-row .q { flex: none; width: 450px; }
.recap-row .a { font-weight: 700; color: #31394d; }
.recap-row.spec .q, .recap-row.spec .q .ic, .recap-row.spec .a { color: #00abc5; }
.recap-row.prove .a { color: #f7a81b; }
.recap-row.sbe .a { color: #3fb27f; }
</style>

---
layout: outro
title: 'Contact'
---

<div class="ct">
  <img class="ct-photo" src="/ivangsa-springio-2025.webp" alt="Ivan Garcia Sainz-Aja" />
  <div class="ct-copy">
    <div class="ct-name">Ivan Garcia Sainz-Aja</div>
    <div class="ct-role">Tech Lead &amp; Architect · Maintainer of ZenWave360</div>
    <div class="ct-line"><ph-envelope-simple-bold class="ct-ic" />ivangsa@gmail.com</div>
    <div class="ct-line"><ph-globe-bold class="ct-ic" />ivangsa.com</div>
    <div class="ct-line"><ph-github-logo-bold class="ct-ic" />github.com/ZenWave360</div>
  </div>
</div>

<!-- Ask: a pilot on one real business flow. Everything shown today runs end to end on Arcadia Editions; the pilot does the same on their domain and stack. -->

<style>
.ct { display: flex; align-items: center; gap: 56px; align-self: stretch; justify-content: center; height: 100%; }
.ct-photo { width: 220px; height: 220px; border-radius: 50%; object-fit: cover; object-position: 50% 30%; border: 5px solid #00abc5; flex: none; }
.ct-name { font-size: 40px; font-weight: 700; color: #31394d; line-height: 1.1; }
.ct-role { font-size: 20px; color: #6b7785; margin: 8px 0 26px; }
.ct-line { display: flex; align-items: center; font-size: 28px; font-weight: 700; color: #00abc5; margin: 10px 0; }
.ct-ic { width: 30px; height: 30px; margin-right: 14px; color: #f7a81b; flex: none; }
</style>

---
title: 'Resources'
---

# Resources

<div class="res-grid">
<div>

**Arcadia Editions**

- [github.com/arcadia-editions](https://github.com/arcadia-editions)
- [arcadia-editions-architecture (ZFL flows)](https://github.com/arcadia-editions/arcadia-editions-architecture)
- [arcadia-editions-modulith-api (ZDLs)](https://github.com/arcadia-editions/arcadia-editions-modulith-api)
- [Modular monolith · Kotlin + Spring Boot](https://github.com/arcadia-editions/arcadia-editions-modulith-service-kotlin)
- [Arcadia blog series](https://ivangsa.com/articles/arcadia/)

**ZenWave**

- [zenwave360.io](https://www.zenwave360.io/)
- [ZenWave SDD skills](https://github.com/ZenWave360/zenwave-sdd)
- [ZenWave Platform · VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=ZenWave360.zenwave-platform)

**Formal verification**

- [TLA+: a high-level view (Leslie Lamport)](https://lamport.org/tla/high-level-view.html)

</div>
<div>

**Three pillars of agentic engineering**

- [When code is cheap: the three pillars of agentic engineering](https://ivangsa.com/articles/three-pillars-of-agentic-engineering/)
- [Three pillars: Domain-Driven Design as code](https://ivangsa.com/articles/three-pillars-domain-driven-design-as-code/)
- [Three pillars: Formal Verification in the age of agentic engineering](https://ivangsa.com/articles/three-pillars-formal-verification/)
- [Three pillars: Behaviour Validation in the age of agentic engineering](https://ivangsa.com/articles/three-pillars-behaviour-validation/)

**Spec-Driven Development**

- [Reading Markdown is the bottleneck](https://ivangsa.com/articles/sdd-markdown-is-the-bottleneck/)
- [From EventStorming to a model your agents can read](https://ivangsa.com/articles/sdd-from-event-storming-to-a-model-your-agents-can-read/)
- [Two loops: Model-Driven Human in the Loop](https://ivangsa.com/articles/sdd-two-loops-model-driven-human-in-the-loop/)
- [Two loops: Agentic Away from Keyboard](https://ivangsa.com/articles/sdd-two-loops-agentic-away-from-keyboard-loop/)
- [DM-SDD: use domain models instead of Markdown](https://ivangsa.com/articles/dm-sdd-domain-model-spec-driven-development/)
- [You can't design event-driven systems in Markdown specs](https://ivangsa.com/articles/whats-wrong-with-spec-driven-development-and-how-to-fix-it/)

</div>
</div>

<style>
.res-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 36px; font-size: 13px; line-height: 1.35; }
.res-grid p { margin: 10px 0 2px !important; font-size: 13px !important; color: #00abc5; }
.res-grid ul { margin: 0; padding-left: 1.1em; }
.res-grid li { font-size: 13px !important; line-height: 1.35 !important; margin: 0 !important; }
.res-grid a { border-bottom: none; }
</style>

<!-- Not shown live: it's here for whoever opens the slides from the QR. -->
