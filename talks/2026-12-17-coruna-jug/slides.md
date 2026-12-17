---
theme: ../../packages/theme-arcadia
title: 'When Code Is Cheap'
titleTemplate: 'Agentic Engineering: what comes next'
routerMode: hash
layout: section
---

<div class="t1">
  <h1 class="t1-title">Agentic Engineering<span>what comes next</span></h1>
  <div class="t1-bar"><i></i><i></i></div>
  <p class="t1-meta">Coruña JUG · 17 December 2026</p>
</div>

<style>
.t1 { display: flex; flex-direction: column; align-items: center; text-align: center; margin-top: 55px; }
.t1-title { font-size: 66px !important; line-height: 1.05 !important; margin: 0 !important; color: #31394d; }
.t1-title span { display: block; color: #00abc5; font-size: 0.82em; margin-top: 6px; }
.t1-bar { display: flex; gap: 6px; margin: 26px 0 18px; }
.t1-bar i { display: block; height: 6px; border-radius: 3px; width: 90px; background: #00abc5; }
.t1-bar i + i { width: 36px; background: #f7a81b; }
.t1-meta { font-size: 24px !important; color: #6b7785; margin: 0 !important; letter-spacing: .02em; }
</style>

<!-- Second time at Coruña JUG. Last time (19 Nov) was the first public outing of DDD as Code and the door to formal verification. This one is recorded: the first part is a fast recap for whoever was not there; the rest is what happened when the side project became a project. -->

---
layout: default
title: 'Five weeks later'
---

<p class="nw-lead">What is new since 19 November</p>

<ul class="nw">
  <li><ph-columns-bold class="ic" /><b>Four pillars</b>, not three: architecture consistency</li>
  <li><ph-files-bold class="ic" /><b>Template sets</b>: build your own deterministic generator</li>
  <li><ph-browser-bold class="ic" /><b>Self-contained systems</b>: Fulstack DDD as Code</li>
  <li><ph-graph-bold class="ic" /><b>Closer to TLA+</b>: correlations, rules and invariants, and a deterministic model checker</li>
  <li><ph-chart-bar-bold class="ic" /><b>The ledger</b>: what the agents did with the models, in numbers</li>
</ul>

<p class="nw-thread">Deterministic where you can, LLM where you must.</p>

<!-- Agenda and thread of the talk. Every new piece follows the same pattern: a deterministic step first (parser, explorer, generator), the LLM on top of what it produced. First, a fast recap for the recording. -->

<style>
.nw-lead { font-size: 26px !important; font-weight: 700; color: #31394d; margin: -8px 0 18px !important; }
.nw { list-style: none; margin: 0; padding: 0; }
.nw li { font-size: 24px !important; margin: 0.45em 0 !important; color: #31394d; }
.nw .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #00abc5; }
.nw-thread { margin-top: 22px !important; padding: 10px 16px; background: #fff; border-left: 6px solid #9b6bd6; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 26px; font-weight: 700; color: #31394d; text-align: center; }
</style>

---
layout: default
title: '2026 was a wild year for software engineering'
---

<ul class="wy">
  <li v-click><b>Dec–Jan:</b> Senior-level code from the models <span>LLM code you would merge</span></li>
  <li v-click><b>Jan–Feb:</b> Longer autonomous tasks <span>Claude Code and Codex</span></li>
  <li v-click class="bn"><b>Feb–Mar:</b> <em>Bottleneck #1</em> <span>code review</span></li>
  <li v-click><b>Mar–Apr:</b> The age of loops and graphs <span>beyond prompting</span></li>
  <li v-click><b>Apr–May:</b> Spec-Driven Development <span>OpenSpec, Spec Kit,...</span></li>
  <li v-click class="bn"><b>May–Jul:</b> <em>Bottleneck #2</em> <span>markdown spec review and approval</span></li>
  <li v-click><b>Sep–Oct:</b> Formal verification <span>due to the loss of incidental discovery</span></li>
  <li v-click class="bn"><b>Oct–Nov:</b> <em>Bottleneck #3</em> <span>verifying the result: who verifies the builder?</span></li>
  <li v-click><b>Nov–Dec:</b> Architecture consistency <span>keeping entropy low</span></li>
</ul>

<p v-click class="wy-thread">Code became cheap. Software engineering still matter.</p>

<!--
Bottlenecks move: code review, then Markdown specs, then verifying the result.
Feb–Mar, bottleneck #1: agents write more code than anyone can review. Answer: a revival of quality engineering.
Sep–Oct, incidental discovery: we used to live with the software for weeks or months. Developers building it, sprint demos to the PO and stakeholders, integration with other teams, formal QA, user acceptance: each one surfaced design errors the original design never mentioned. An autonomous loop skips all that exposure. Hence formal verification: check the design is right before building it.
Oct–Nov, the other half: verify the result, shift-left. "Who Verifies the Builder? Toward Independent Assurance for Agent-Produced Software" (16 Oct 2026). Design verified upfront, result verified independently of the builder.
-->

<style>
.wy { list-style: none; margin: 0; padding: 0; }
.wy li { font-size: 23px !important; margin: 0.22em 0 !important; color: #31394d; }
.wy li b { color: #00abc5; display: inline-block; min-width: 5.2em; }
.wy li span { color: #6b7785; font-size: 0.85em; margin-left: .4em; }
.wy li em { font-style: normal; font-weight: 700; color: #d98f0a; }
.wy li.bn span { color: #31394d; font-weight: 700; font-size: 1em; }
.wy li strong { color: #00abc5; }
.wy-thread { margin-top: 14px !important; padding: 8px 16px; background: #fff; border-left: 6px solid #9b6bd6; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 24px; font-weight: 700; color: #31394d; text-align: center; }
</style>

---
layout: section
title: 'When Code is Cheap'
---

<ul class="opening-list">
  <li v-click="1"><ph-code-bold class="ic code" />Generating <span class="code">code</span> becomes cheap</li>
  <li v-click="2"><ph-magnifying-glass-bold class="ic verify" /><span class="verify">Design and verification</span> still not
    <ul>
      <li v-click="3" class="p1"><ph-compass-bold class="ic" />Understanding the domain <span v-click="7" class="pillar">DDD as Code</span></li>
      <li v-click="4" class="p2"><ph-seal-check-bold class="ic" />Proving the design is correct <span v-click="8" class="pillar">Formal Verification</span></li>
      <li v-click="5" class="p3"><ph-flask-bold class="ic" />Validating the result <span v-click="9" class="pillar">Verification Contract</span></li>
      <li v-click="6" class="p4"><ph-stack-bold class="ic" />Keeping entropy low <span v-click="10" class="pillar">Deterministic Architecture</span><span v-click="6" class="new">new</span></li>
    </ul>
  </li>
</ul>

<!-- When code is cheap, what is not cheap. Last time: three pillars. The fourth came from the data: agents no longer write slop code, they write slop architecture, and entropy grows with speed. Clicks 3-6 the problems, 7-10 the technique for each. -->

<style>
.opening-list { list-style: none; margin: 0; padding: 0; text-align: left; }
.opening-list li { font-size: 38px !important; font-weight: 700; line-height: 1.3 !important; margin: 0.45em 0 !important; color: #31394d; }
.opening-list .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #6b7785; }
.opening-list ul { list-style: none; margin: 0.4em 0 0 1.6em; padding: 0; }
.opening-list ul li { font-size: 28px !important; font-weight: 700; margin: 0.35em 0 !important; }
.opening-list .pillar { margin-left: 0.4em; padding: 0 0.35em; border-radius: 6px; font-size: 0.8em; color: #fff; }
.opening-list .p1 .pillar { background: #00abc5; }
.opening-list .p2 .pillar { background: #f7a81b; color: #31394d; }
.opening-list .p3 .pillar { background: #3fb27f; }
.opening-list .p4 .pillar { background: #9b6bd6; }
.opening-list .new { margin-left: 0.5em; font-size: 0.55em; color: #9b6bd6; border: 2px solid #9b6bd6; border-radius: 4px; padding: 0 0.3em; position: relative; top: -0.45em; line-height: 1; }
.opening-list .code { color: #00abc5; }
.opening-list .verify { color: #f7a81b; }
</style>

---
layout: default
title: 'Four pillars of agentic engineering'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/four-pillars-of-agentic-engineering-comic.png" todo="Four pillars comic" h="437px" />
</div>

<!-- Architect (DDD), scientist (FV), site inspector (BV) and craftsman (Consistent Architecture) feed the robot; its fast stream of code is filtered by the examples gate. The fourth pillar is new since November. -->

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
layout: default
title: "Specs you'd want to read"
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/specs-you-want-to-read.png" todo="Developer happily reviewing a ZFL spec" h="437px" />
</div>

<!-- Counterpoint to "Markdown is the bottleneck": short, precise, reviewable. Specs you want to read, review and own. -->

---
layout: default
title: 'From Markdown mayhem to specs you want to read'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center;gap:10px">
<div style="flex:1;min-width:0"><Shot src="/Markdown-Mayhem_%20LLM-Paper-Flood.png" todo="LLM flooding a developer with Markdown" h="437px" /></div>
<div style="flex:1;min-width:0"><Shot src="/specs-you-want-to-read.png" todo="Developer happily reviewing a ZFL spec" h="437px" /></div>
</div>

<!-- Before and after: Markdown flood (left) vs specs you want to read (right). -->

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
title: 'Process Level Event Storming'
---

<div class="pes">
<div class="pes-img">
<Shot src="/eventstorming-events-commands-policies.jpg" todo="Process Level Event Storming board" h="400px" />
</div>
<ul class="pes-legend">
  <li><span class="st ev"></span><span><b>Events</b>: business facts, in the past</span></li>
  <li><span class="st cmd"></span><span><b>Commands</b>: what makes them happen</span></li>
  <li><span class="st pol"></span><span><b>Policies</b>: <i>whenever X, then Y</i>, the business rules between them</span></li>
</ul>
</div>

<!-- For the recording. Process Level Event Storming: one business process, end to end, across systems. The key element is not the events but the policies: the rules that connect one fact to the next command. That is what ZFL captures. -->

<style>
.pes { display: flex; flex-direction: column; gap: 22px; margin: -14px -30px 0; }
.pes-img { min-width: 0; }
.pes-img img { width: 100%; max-height: none !important; height: auto !important; }
.pes-legend { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.pes-legend li { font-size: 20px !important; line-height: 1.3 !important; margin: 0 !important; color: #31394d; display: flex; align-items: center; gap: 12px; }
.pes-legend li span, .pes-legend li b, .pes-legend li i { font-size: 20px !important; line-height: 1.3 !important; }
.pes-legend .st { flex: none; width: 26px; height: 26px; box-shadow: 0 2px 6px rgba(49,57,77,.25); }
.st.ev { background: #f7a81b; } .st.cmd { background: #4da3e8; } .st.pol { background: #f4a6c2; }
</style>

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
title: 'ZFL: Building Blocks'
---

```zfl
// business policy: when <Event> do <command>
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
title: 'ZFL: Building Blocks - Sync Calls'
---

<div class="zfl-sync">

```zfl
// call: a synchronous request to another service, inside the command
when StartOrderCheckout do startOrderCheckout {
    service OrdersCheckout.OrdersCheckoutService
    call reserveStock
    on StockReservedResult emits OrderCreated
    on StockUnavailableResult emits StockUnavailable
}

// the callee: who answers, and the possible responses
do reserveStock {
    service CatalogInventory.InventoryService
    response StockReservedResult
    response StockUnavailableResult
}
```

</div>

<style>
.zfl-sync .slidev-code { margin-top: -12px !important; --slidev-code-font-size: 19px; --slidev-code-line-height: 1.35; }
</style>

<!-- Not everything is an event. The checkout calls inventory synchronously: call names the operation, on <Response> maps each response to the event the caller emits. The callee is a plain "do": owner service + its responses. Example from Arcadia Editions: stock is reserved on the customer's request, 409 if sold out. -->

---
layout: default
title: 'ZFL in VS Code: write it, see it'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/event-storming-zfl-eventflow-and-systems.webp" todo="ZFL editor + event flow + systems in VS Code" h="437px" />
</div>

<!-- Write the ZFL in the editor, get the projections live: event flow, systems, sequence diagrams. Same information as the wall, but parseable. -->

---
layout: default
title: 'ZFL Projections - Event Flow'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/zfl-eventflow-to-the-side.png" todo="ZDL: Event Flow" h="437px" />
</div>

---
layout: default
title: 'ZFL Projections - Sequence Diagrams'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/zfl-sequence-diagrams-to-the-side.png" todo="ZFL: Sequence diagrams" h="437px" />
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
title: 'Zoom in'
---

<div class="zi">
  <div v-click="1" class="zi-col">
    <h2>Business flow</h2>
    <div class="zi-flow">
      <div class="zs ev">Order Created</div><span>→</span>
      <div class="zs pol">when order created</div><span>→</span>
      <div class="zs cmd">authorize payment</div><span>→</span>
      <div class="zs ev">Payment Authorized</div>
    </div>
    <p class="zi-sub">one process, end to end</p>
    <p class="zi-tag">Process Level · ZFL</p>
  </div>
  <div v-click="2" class="zi-col zi-right">
    <h2>Software design</h2>
    <div class="zi-bcs">
      <div class="bc"><ph-hexagon-bold />Orders</div>
      <div class="bc"><ph-hexagon-bold />Inventory</div>
      <div class="bc"><ph-hexagon-bold />Payments</div>
    </div>
    <p class="zi-sub">one model per service</p>
    <p class="zi-tag">Design Level · ZDL</p>
    <div v-click="3" class="zi-glass">
      <img src="/magnifying-glass.png" alt="zoom in" />
    </div>
  </div>
</div>

<!-- Zoom from the business flow (one process across systems, ZFL) into the design of each bounded context (one ZDL per service). Clicks: 1 business flow, 2 software design, 3 the magnifier zooms onto the design, then fades out. -->

<style>
.zi { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 60px; margin-top: 30px; }
.zi-right { position: relative; }
.zi-right > *:not(.zi-glass) { position: relative; z-index: 1; }
.zi-col { text-align: center; }
.zi-col h2 { font-size: 34px !important; font-weight: 700; color: #31394d; margin: 0 0 22px !important; }
.zi-flow { display: flex; align-items: center; justify-content: center; gap: 4px; }
.zi-flow span { color: #6b7785; font-size: 16px; }
.zs { width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 10px; line-height: 1.15; padding: 4px; box-sizing: border-box; color: #31394d; box-shadow: 0 2px 6px rgba(49,57,77,.25); }
.zs.ev { background: #f7a81b; } .zs.cmd { background: #4da3e8; } .zs.pol { background: #f4a6c2; }
.zi-bcs { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.bc { display: inline-flex; align-items: center; gap: 8px; width: 180px; justify-content: center; padding: 6px 10px; border: 2px solid #00abc5; border-radius: 8px; background: #e6f7fa; font-size: 18px; font-weight: 600; color: #31394d; }
.bc svg { width: 18px; height: 18px; color: #00abc5; }
.zi-sub { font-size: 20px !important; color: #31394d; margin: 22px 0 4px !important; }
.zi-tag { font-size: 15px !important; color: #9aa5b1; margin: 0 !important; }
.zi-glass {
  position: absolute; width: 300px; height: 300px; left: 50%; top: 50%; margin: -115px 0 0 -130px;
  transform: rotate(-20deg); z-index: 2; opacity: 0; pointer-events: none;
}
.zi-glass:not(.slidev-vclick-hidden) { animation: zi-glass-zoom 2.2s cubic-bezier(.2,.8,.2,1) forwards; }
.zi-glass.slidev-vclick-hidden { opacity: 0 !important; animation: none; }
@keyframes zi-glass-zoom {
  0%   { opacity: 0; transform: translate(220px, 80px) rotate(10deg) scale(.7); }
  40%  { opacity: 1; transform: rotate(-20deg) scale(1.4); }
  65%  { opacity: 1; transform: rotate(-20deg) scale(1.4); }
  100% { opacity: 0; transform: rotate(-20deg) scale(1.75); }
}
.zi-glass img { width: 100%; height: 100%; mix-blend-mode: multiply; }
</style>

---
layout: section
title: 'Zoom in'
---

<div class="zoom-stage">
  <div class="zoom-word">ZFL to ZDLs</div>
  <div class="zoom-glass">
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
  z-index: 0; /* behind the letters */
}
.zoom-glass img { width: 100%; height: 100%; mix-blend-mode: multiply; }
</style>

---
layout: default
title: 'ZDL: Design Level Event Storming as Code'
---

<div style="margin:-32px -55px -38px">
<Shot src="/EventStorming-ZDL-Mapping.png" todo="2023 image: Event Storming design level mapped to ZDL" h="455px" />
</div>

<!-- ZDL: Design Level as code. Built 2023, in production projects for 4 years. Gave me the experience building DSLs, parsers and IDE editors (highlighting, autocomplete, preview). -->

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
title: 'One Model, Many Projections'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/one-model-many-projections.png" todo="One model, many projections" h="437px" />
</div>

<!-- One source (ZFL + ZDL, written with the person in the loop), many projections: event flow, sequence diagrams, class diagram, state machine, OpenAPI, AsyncAPI, code + tests. -->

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
title: 'LLMs reason on the graph too'
---

<p style="margin:-10px 0 14px;font-size:26px;font-weight:700;text-align:center">“What happens to the stock if the payment is declined?”</p>

<GraphTrace :step="5" />

<p style="margin-top:10px;font-size:22px;text-align:center;color:#31394d">
Stock is released <span style="color:#6b7785">(compensates reserveStock)</span> and the order is cancelled.
</p>

<!-- Option 1. No parser: the agent follows the links. Click by click: authorize → declined → releaseStock → StockReleased/cancelOrder → OrderCancelled. -->

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">How do I know it works?</h1>

<!-- Leave the question open for a moment. Answer: I built a fictional company with them. -->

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
title: 'Arcadia Editions in numbers (Dec)'
---

<p class="hw-lead">I built Arcadia Editions using <b>only the models as specs</b> for the agents</p>

<div class="hw-grid">
<div>
<table class="ms">
<thead><tr><th></th><th>LOC</th><th>NCLOC</th><th>Tokens (est.)</th></tr></thead>
<tbody>
<tr class="zfl"><td>place-order-flow.zfl</td><td>364</td><td>200</td><td>~4.1k</td></tr>
<tr><td>orders-checkout.zdl</td><td>210</td><td>173</td><td>~2.0k</td></tr>
<tr><td>catalog-inventory.zdl</td><td>297</td><td>223</td><td>~2.5k</td></tr>
<tr><td>catalog-products.zdl</td><td>120</td><td>101</td><td>~0.8k</td></tr>
<tr><td>payments-processing.zdl</td><td>294</td><td>214</td><td>~3.1k</td></tr>
<tr><td>fulfillment-shipping.zdl</td><td>175</td><td>133</td><td>~1.5k</td></tr>
<tr><td>notifications-consumer.zdl</td><td>163</td><td>132</td><td>~1.4k</td></tr>
</tbody>
<tfoot><tr><td>Total</td><td>1,623</td><td>1,176</td><td>~15.4k</td></tr></tfoot>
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
  <div class="ctx-lbls top"><span class="l-sys">▼ whole system ~15.4k</span></div>
  <div class="ctx-bar">
    <div class="ctx-smart" style="width:10%"></div>
    <div class="ctx-sys" style="width:1.54%"></div>
  </div>
  <div class="ctx-lbls">
    <span class="l-smart" style="left:10%">▲ smart zone ~100k</span>
    <span class="l-all">Opus 5.5 context · 1M ▲</span>
  </div>
</div>

<!-- One module = ZFL + its ZDL ≈ 5–7k tokens: an agent working on one module loads even less. Not theory: I tried it. Same models (ZFL + ZDL) as the only spec. Java and Kotlin monoliths and the microservices are done; Quarkus is experimental. Counted 2026-12-14, after adding invariants and correlations: ZDLs from arcadia-editions-modulith-api @3929676 (2026-12-11), place-order-flow.zfl from arcadia-editions-architecture working copy (HEAD 28b8c6d + uncommitted @zdl URLs). Delta vs 2026-11-30 (same 7 files, 11.8k tokens; the old ~14k total included the OpenAPI): +169 LOC, +159 NCLOC, +3.6k tokens, mostly ZDL invariants and @success/@failure; NCLOC = non-blank, non-comment lines; tokens = chars/4; classes = .java files per module (src/main, src/test), excluding package-info and shared config. -->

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
title: 'The models were not alone'
---

<div class="na">
<div class="na-col">
  <b class="na-h">Java modulith · who wrote the lines</b>
  <div class="na-lbl">Total <small>~17,000 lines</small></div>
  <div class="na-bar">
    <div class="r" style="width:3%"></div>
    <div class="g" style="width:58%">~58% generator</div>
    <div class="a" style="width:39%">~39% agents</div>
  </div>
  <div class="na-two">
    <div>
      <div class="na-lbl">Production <small>~8,000</small></div>
      <div class="na-bar">
        <div class="r" style="width:6%"></div>
        <div class="g" style="width:78%">~77%</div>
        <div class="a" style="width:16%">~16%</div>
      </div>
    </div>
    <div>
      <div class="na-lbl">Tests <small>8,961</small></div>
      <div class="na-bar">
        <div class="g" style="width:40%">40%</div>
        <div class="a" style="width:60%">60%</div>
      </div>
    </div>
  </div>
  <p class="na-p"><span class="k r"></span>archetype <span class="k g"></span>generator <span class="k a"></span>agents · final Java lines, one project · getters/setters excluded (~32% of production, boilerplate) · estimate</p>
</div>
<div class="na-col">
  <b class="na-h">What the tasks were about</b>
  <ul class="na-l">
    <li><span>business logic bodies</span><b>~26%</b></li>
    <li><span>flow tests</span><b>~27%</b></li>
    <li><span>review fixes</span><b>~23%</b></li>
    <li><span>mappers</span><b>~5%</b></li>
  </ul>
</div>
</div>

<ul v-click class="na-verdict">
  <li>Models: the complete <span class="f">functional</span> spec</li>
  <li>Generator: the <span class="t">technical</span> baseline, as executable ADRs</li>
</ul>

<!-- Honest correction of last month's claim. The agents built everything from the models, but on top of code generated from an archetype. The tasks were the last mile: what a deterministic generator cannot know because it reads structure, not meaning. reserveStock becomes a method, an endpoint and a test; what reserving stock means is the agent's job. Test data is not a task: it is produced before the board. Numbers (arm A, git blame on final Java lines; does not count lines written and later deleted): production 11,802 lines = 85% generator (74.5% first generation + 10.2% later regenerations), 4% archetype, 11% agents (1,309 lines); tests 8,961 = 40% generator, 60% agents (5,402). Total 20,763 = ~65% / ~2% / ~32% (last month's figure). 80% of what the agents wrote are tests. Getters/setters are ~32% of production lines; without them ~77% generator / ~16% agents (estimate). Slide shows the without-getters/setters estimate: production ~8,000 lines (11,802 x 0.68): ~6% archetype, ~77% generator, ~16% agents; total ~17,000 (+ 8,961 tests): ~3% / ~58% / ~39% (derived). With getters/setters: production 85/4/11, total 65/2/32. Worst case, counting every regenerated line as hand-written: 21% outside generator + archetype. 55% of the generated files were never touched. -->

<style>
.na { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin-top: 0; }
.na-col { padding: 14px 18px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-radius: 6px; }
.na-h { display: block; font-size: 18px; color: #31394d; margin-bottom: 12px; }
.na-bar { display: flex; height: 44px; border-radius: 6px; overflow: hidden; font-size: 15px; font-weight: 700; }
.na-bar div { display: flex; align-items: center; justify-content: center; color: #fff; }
.na-bar .g { background: #00abc5; } .na-bar .a { background: #9b6bd6; } .na-bar .r { background: #9aa5b1; }
.na-two { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.na-pct { font-size: 12px; font-weight: 700; text-align: right; margin-top: 2px; }
.na-pct .a { color: #9b6bd6; }
.na-lbl { font-size: 15px; font-weight: 700; color: #31394d; margin: 8px 0 4px; }
.na-lbl small { font-weight: 400; color: #6b7785; margin-left: 6px; }
.na-bar { height: 34px !important; }
.na-p .k { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin: 0 3px 0 6px; }
.na-p .k.g { background: #00abc5; } .na-p .k.r { background: #9aa5b1; } .na-p .k.a { background: #9b6bd6; }
.na-p { font-size: 12px !important; color: #6b7785; margin-top: 10px !important; line-height: 1.4 !important; }
.na-l { list-style: none; margin: 0; padding: 0; }
.na-l li { display: flex; justify-content: space-between; font-size: 18px !important; margin: 0.35em 0 !important; color: #31394d; border-bottom: 1px solid #e2e8f0; }
.na-verdict { margin: 22px auto 0 !important; width: fit-content; font-size: 22px; font-weight: 700; color: #31394d; line-height: 1.4 !important; }
.na-verdict li { font-size: 22px !important; margin: 0.2em 0 !important; }
.na-verdict .f { color: #00abc5; } .na-verdict .t { color: #9b6bd6; }
</style>

---
layout: default
title: 'Functional spec vs technical spec'
---

<p class="ft-lead">A Java modular monolith from <b>models + ADRs</b>, <b>no generator</b>: what the agents read</p>

<div class="ft3">
  <div class="fb fn">
    <div class="fb-h">Functional</div>
    <div class="fb-s">what it does</div>
    <div class="fb-w">Models · 1 ZFL + 6 ZDL</div>
    <div class="fb-n">~11.8k</div>
    <div class="fb-m">1,454 LOC · 1,017 NCLOC</div>
  </div>
  <div class="fb tc">
    <div class="fb-h">Technical</div>
    <div class="fb-s">how it is built</div>
    <div class="fb-w">22 ADRs + OpenAPI overlay</div>
    <div class="fb-n">~7.4k</div>
    <div class="fb-m">687 LOC · 482 NCLOC</div>
    <div class="fb-t">~0.9k per task</div>
  </div>
</div>

<div class="ctx">
  <div class="ctx-lbls top"><span class="l-fn">▼ ~19k in total</span></div>
  <div class="ctx-bar">
    <div class="ctx-smart" style="width:10%"></div>
    <div class="ctx-seg" style="left:0;width:1.18%;background:#f7a81b"></div>
    <div class="ctx-seg" style="left:1.18%;width:0.74%;background:#00abc5"></div>
  </div>
  <div class="ctx-lbls">
    <span class="l-smart" style="left:10%">▲ smart zone ~100k</span>
    <span class="l-all">Opus 5.5 context · 1M ▲</span>
  </div>
</div>

<!-- Models are the full functional spec; the deterministic generator holds the technical decisions as executable templates. Experiment: an orchestrator builds the Java modular monolith from the models + 22 approved ADRs, without the generator. Technical spec is smaller than the functional one (~7.4k vs ~11.8k) and each task loads only its ADRs (~0.9k avg over the board, 0.3k-1.9k). The OpenAPI is not counted: it is derived from the ZDL; only the overlay (400/409 the ZDL cannot express, ~0.4k) is a technical decision. Counted 2026-12-14 from arcadia-editions-models-only-experiment @0f01224 (inputs/ + adr-catalog/approved/), chars/4. -->

<style>
.ft-lead { font-size: 22px !important; color: #31394d; margin: -14px 0 16px !important; }
.ft3 { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; width: 78%; margin: 0 auto; }
.fb { border-top: 6px solid; border-radius: 6px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.15); padding: 12px 16px 14px; text-align: center; color: #31394d; }
.fb.fn { border-top-color: #f7a81b; } .fb.tc { border-top-color: #00abc5; }
.fb.vf { border-top-color: #3fb27f; opacity: .5; }
.fb-h { font-size: 22px; font-weight: 700; }
.fb-s { font-size: 14px; color: #6b7785; font-style: italic; margin-bottom: 8px; }
.fb-w { font-size: 15px; font-weight: 600; }
.fb-n { font-size: 40px; font-weight: 800; line-height: 1.2; margin: 4px 0; }
.fb.fn .fb-n { color: #d98f0a; } .fb.tc .fb-n { color: #008ba1; } .fb.vf .fb-n { color: #3fb27f; }
.fb-m { font-size: 13px; color: #6b7785; }
.fb-t { display: inline-block; margin-top: 6px; padding: 1px 8px; border-radius: 10px; background: #e6f7fa; color: #008ba1; font-size: 13px; font-weight: 700; }
.ctx { margin: 30px 0 0 -10px; }
.ctx-bar { position: relative; height: 24px; background: #e2e8f0; border-radius: 5px; overflow: hidden; }
.ctx-smart { position: absolute; left: 0; top: 0; height: 100%; background: #b5e3cc; border-right: 2px solid #3fb27f; }
.ctx-seg { position: absolute; top: 0; height: 100%; min-width: 3px; }
.ctx-lbls { position: relative; height: 20px; margin-top: 4px; font-size: 13px; font-weight: 700; }
.ctx-lbls span { position: absolute; top: 0; white-space: nowrap; }
.ctx-lbls.top { margin: 0 0 3px; }
.l-fn { left: 0; color: #31394d; }
.l-smart { transform: translateX(-6px); color: #3fb27f; }
.l-all { right: 0; color: #6b7785; }
</style>

---
layout: default
title: 'Same functional task, twice the prompt'
---

<div class="pw-wip">experiment in progress · 4 tasks</div>

<table class="pw">
<thead><tr><th>Average of the same 4 tasks (tokens)</th><th class="gen">Models + generator</th><th class="adr">Models + ADRs</th></tr></thead>
<tbody>
<tr><td>Task description</td><td>~130</td><td>~140</td></tr>
<tr><td>ADRs to read</td><td>0</td><td>~1,350</td></tr>
</tbody>
<tfoot><tr><td>Full prompt</td><td>~750</td><td>~1,490</td></tr></tfoot>
</table>

<p class="pw-msg">The functional spec stays the same. Without a generator, the technical spec moves into the context, <b>and it is paid again in every task</b>.</p>

<!-- Do NOT say the generator removes that context: it moves it into code. Its first generation is ~96.7k tokens, and the agent reads the part each task touches (not measured). The 4 tasks are similar, not identical: with ADRs, reserveStock also created the first service and a concurrency test. Experiment still running: median of all prompts 785 tokens with generator (77 prompts) vs 1,246 with ADRs (22 so far). ADRs here are 1.35k per task vs 0.9k board average: these are the first tasks and cite more ADRs. Repeat the measure with all prompts after phase 4. -->

<style>
.pw-wip { position: absolute; top: 14px; right: 24px; padding: 2px 10px; border: 2px dashed #e5484d; border-radius: 6px; color: #e5484d; font-size: 13px; font-weight: 700; background: #fff5f5; z-index: 10; }
.pw { width: 80%; margin: 10px auto 0; border-collapse: collapse; font-size: 22px; }
.pw th, .pw td { padding: 8px 18px !important; border-bottom: 1px solid #e2e8f0; text-align: right; color: #31394d; }
.pw th:first-child, .pw td:first-child { text-align: left; }
.pw thead th { font-size: 16px; color: #6b7785; font-weight: 700; }
.pw thead th.gen { color: #d98f0a; } .pw thead th.adr { color: #008ba1; }
.pw tfoot td { font-weight: 800; font-size: 26px; border-top: 2px solid #31394d; border-bottom: none; }
.pw tfoot td:last-child { color: #008ba1; }
.pw-msg { margin: 34px auto 0 !important; width: 80%; padding: 10px 16px; background: #fff; border-left: 6px solid #00abc5; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 22px; color: #31394d; }
</style>

---
layout: default
title: 'Deterministic Generation'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/zenwave-website-light.png" todo="Screenshot: ZenWave website" h="437px" />
</div>

<!-- Flashback: ZenWave -->

---
layout: default
title: "Don't take my word for it: try it"
---

<div class="bw">
  <div class="bw-bar">
    <span class="bw-dots"><i></i><i></i><i></i></span>
    <span class="bw-url">github.com/arcadia-editions</span>
  </div>
  <img src="/arcadia-editions-try-it-light.png" alt="Analyze Arcadia Editions with your agents + run the microservices" />
</div>

<!-- Clone it, run it, point your own agents at it. The README has a ready-to-paste prompt per aspect: models as specs, the three moduliths, the microservices, how the agents built them, the platform provisioning. -->

<style>
.bw { width: 800px; margin: -14px auto 0; border-radius: 10px; overflow: hidden; background: #fff; box-shadow: 0 10px 30px rgba(49,57,77,.25); border: 1px solid #d0d7de; }
.bw-bar { display: flex; align-items: center; gap: 14px; padding: 8px 12px; background: #eef1f4; border-bottom: 1px solid #d0d7de; }
.bw-dots { display: flex; gap: 6px; }
.bw-dots i { display: block; width: 11px; height: 11px; border-radius: 50%; background: #ff5f57; }
.bw-dots i:nth-child(2) { background: #febc2e; }
.bw-dots i:nth-child(3) { background: #28c840; }
.bw-url { flex: 1; padding: 3px 12px; border-radius: 6px; background: #fff; font-size: 13px; color: #6b7785; font-family: ui-monospace, monospace; }
.bw img { display: block; width: 100%; }
</style>

---
layout: default
title: 'Same model, many stacks'
---

<table class="gl">
  <thead><tr><th>Template set</th><th>Stack</th></tr></thead>
  <tbody>
    <tr><td>quarkus</td><td>Quarkus · JAX-RS · CDI · Hibernate ORM · MapStruct · SmallRye Kafka</td></tr>
    <tr><td>nodejs-rest-api</td><td>TypeScript · Fastify · Prisma · PostgreSQL · Kafka/Avro</td></tr>
    <tr class="ui"><td>node-ssr-htmx</td><td>TypeScript · Fastify · server-rendered TSX (JSX, no React) · htmx · daisyUI</td></tr>
    <tr class="ui"><td>springmvc</td><td>Spring MVC · Thymeleaf · htmx</td></tr>
    <tr class="ui"><td>springmvc-jte</td><td>Spring MVC · jte (typed, compiled templates) · htmx</td></tr>
    <tr><td><i>backend default</i></td><td>Spring Boot · Java / Kotlin <span class="gl-n">(the original, in the SDK)</span></td></tr>
  </tbody>
</table>

<p class="gl-foot">github.com/ZenWave360/zenwave-sdk-template-examples · <span class="gl-ui">■</span> with UI</p>

<!-- Not official generators: examples of what the customization can do. Most were built by agents from a reference app. The ones in blue generate a UI too: next section. -->

<style>
.gl { width: 100%; border-collapse: collapse; font-size: 19px; color: #31394d; }
.gl th { text-align: left; padding: 6px 12px; border-bottom: 3px solid #31394d; }
.gl td { padding: 8px 12px; border-bottom: 1px solid #d6dbe1; }
.gl td:first-child { font-family: 'Roboto Mono', Consolas, monospace; font-size: 17px; color: #9b6bd6; white-space: nowrap; }
.gl tr.ui td:first-child { color: #00abc5; font-weight: 700; }
.gl-n { color: #6b7785; font-size: 15px; }
.gl-foot { margin-top: 16px !important; text-align: center; font-size: 16px; color: #6b7785; }
.gl-ui { color: #00abc5; }
</style>

---
layout: section
title: 'Formal Verification'
---

<h1 style="font-size:64px !important;text-align:center">Formal Verification</h1>

<!-- Pillar 2: proving the design is correct. Experiments with the models and TLA+. -->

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
<div class="xp-col">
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
layout: two-columns
title: 'Closer to TLA+: what the models gained'
class: code-xs
---

::left::

<b class="cl-h">ZFL · correlation, rules and invariants</b>

```zfl
flow PlaceOrderFlow {

  view PlaceOrderView by Order.orderId {
    Order
    StockReservation[].orderId
    Payment.orderId
    Fulfillment.orderId
  }

  rules (PlaceOrderView) {
    @invariant neverChargedAndCancelled
      "An order is never both CANCELLED
       and with a CAPTURED Payment"
    @invariant noShipWithoutCapture
      "A Fulfillment is READY_TO_SHIP
       only if the Payment is CAPTURED"
  }
}
```

::right::

<b class="cl-h">ZDL · outcomes: every branch of a command</b>

```zfl
rules (Order) {
  @invariant cancelledIsFinal "CANCELLED is terminal"
}

@commitOn(AlreadyCancelled)
@success(to: CONFIRMED, returns: Order,
         events: OrderConfirmed)
@failure(from: CANCELLED, error: AlreadyCancelled,
         events: OrderConfirmationRejected)
@transition(from: CREATED, to: CONFIRMED)
confirmOrder(id, AuthorizationInput)
  Order | AlreadyCancelled
  withEvents [OrderConfirmed | OrderConfirmationRejected]
```

<!-- Language changes suggested by the formal verification run (Fable, Nov 15-16). Correlation: the view says which aggregates of different contexts belong to one instance of the flow (by orderId). Rules and invariants: natural language, but in structured blocks anchored to a concept, in both languages. Commands now have a double return type: success | errors (Order | AlreadyCancelled). @transition alone over-approximates (any from -> any to); @success/@failure bind each branch to its from/to, its return or error, and its events. A failure without "to" is a rejection (TLA+ stuttering step). With this the tool builds the transition tree programmatically: validator, flow explorer and state diagram read it; generated code is the same. @commitOn: the error still commits state and events (OrderConfirmationRejected would be lost in a rollback otherwise). Spec: zenwave-specs/dsl-kotlin/command-outcomes.md. Implemented in the SDK/ZDL (release before the talk), not yet in Arcadia Editions models. -->

<style>
.cl-h { display: block; font-size: 17px; color: #31394d; margin-bottom: 6px; }
</style>

---
layout: default
title: 'Verification graph'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot todo="Verification graph (replaces deterministic model checker + one race found three times)" h="437px" />
</div>

<!-- TODO: merge of former slides "A deterministic model checker, inside the parser" and "One race, found three times". -->

---
layout: default
title: 'ZFL is not 100% of TLA+'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/tla-vs-zfl-zdl.webp" todo="Same rule: TLA+ vs ZFL + ZDL" h="437px" />
</div>

<p class="cp-question">ZFL is not 100% of TLA+ … but humans can read it.</p>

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
title: 'Behaviour Validation'
---

# Behaviour Validation

<ul class="bv">
  <li>Specification by Example</li>
  <li>Acceptance TDD</li>
  <li>BDD</li>
  <li>Property-Based Testing</li>
</ul>

<p class="bv-box">Doing this <b>upfront</b>: last month's proposal</p>

<!-- Examples agreed and approved BEFORE handing the spec to the agent; independent check of the code it produces. This is where we left it last month. -->

<style>
.bv { list-style: none; margin: 20px 0 0; padding: 0; }
.bv li { font-size: 34px !important; font-weight: 700; margin: 0.35em 0 !important; color: #31394d; }
.bv li::before { content: "▸"; margin-right: 0.5em; color: #3fb27f; }
.bv-box { position: absolute; left: 55px; right: 55px; bottom: 18px; margin: 0 !important; padding: 10px 16px; background: #fff; border-left: 6px solid #3fb27f; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 26px; font-weight: 700; color: #31394d; text-align: center; }
.bv-box b { color: #3fb27f; }
</style>

---
layout: default
title: 'Verification Contract'
---

<div class="vc-center" style="margin:-34px 0 -38px">
<h1 class="vc-title">Verification Contract:</h1>

<ul class="vc">
  <li>A list of <b>falsifiable guarantees</b> per requirement</li>
  <li>Written in natural language, and <b>approved by a human</b></li>
  <li>Stating <b>which techniques and evidence</b> are required to support each guarantee</li>
</ul>
</div>

<p class="vc-foot">Sion and April, <a href="https://arxiv.org/abs/2610.28667" target="_blank"><i>Who Verifies the Builder?</i></a> (2026) · arxiv.org/abs/2610.28667</p>

<style>
.vc-center { height: 457px; display: flex; flex-direction: column; justify-content: center; }
.vc-title { font-size: 44px !important; font-weight: 700; color: #31394d; margin: 0 0 14px !important; padding-bottom: 8px; border-bottom: 4px solid #3fb27f; align-self: flex-start; }
.vc-foot { position: absolute; left: 55px; right: 55px; bottom: 14px; margin: 0 !important; font-size: 15px !important; color: #6b7785; text-align: center; }
.vc-foot a { color: #008ba1; }
.vc { list-style: none; margin: 30px 0 0; padding: 0; }
.vc li { font-size: 28px !important; margin: 0.6em 0 !important; color: #31394d; padding-left: 1.2em; text-indent: -1.2em; }
.vc li::before { content: "▸"; display: inline-block; width: 1.2em; text-indent: 0; color: #3fb27f; }
</style>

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
title: 'Running the Executable Verification Contract'
---

<div class="ce">
<div class="ce-need">
  <h3>What an EVC needs</h3>
  <ul>
    <li><b>Declarative</b>: YAML, not Java, .NET or JS code</li>
    <li><b>Portable</b>: runs against any implementation, any environment</li>
    <li><b>Talks to everything</b>: HTTP, browser, Kafka, JMS, SQL, OpenAPI, SOAP</li>
    <li><b>Reusable</b> steps and fixtures</li>
    <li><b>Expressions</b> to match only the parts that matter</li>
  </ul>
</div>
<div class="ce-cands">
  <h3>What I evaluated</h3>
  <div class="ce-c" :class="{ out: $clicks >= 1 }"><b>Hurl</b><span>most adopted, but HTTP only · no reusable steps or fixtures</span></div>
  <div class="ce-c" :class="{ out: $clicks >= 1 }"><b>Venom</b><span>many executors, but no HTTP session cookies · web only via Selenium</span></div>
  <div class="ce-c" :class="{ out: $clicks >= 1 }"><b>ZeroCode</b><span>steps and Kafka, but compares whole JSONs · no JSONPath</span></div>
  <div class="ce-c" :class="{ out: $clicks >= 1 }"><b>Karate</b><span>open source, but paid tooling to debug its own DSL</span></div>
  <div class="ce-c win" :class="{ on: $clicks >= 1 }"><b>Citrus</b><span>YAML tests · HTTP, browser, Kafka, JMS, SQL, OpenAPI, SOAP</span></div>
</div>
</div>

<p v-click="1" class="ce-box">Everything an EVC needs: <b>Citrus Framework</b></p>

<!-- Hurl: the most adopted and most GitHub stars, but HTTP only: no Kafka, no mail. No reusable steps, no fixtures: you would need a generator to stitch them. Venom: steps for everything, custom ones too, but it did not keep HTTP session cookies, so no mixing HTTP and web testing; web testing only through Selenium, no XPath over the HTML of an HTTP response. ZeroCode: steps and native Kafka, but assertions compare complete, concrete JSONs; no expression language (JSONPath) to match the dynamic parts. Very little adoption. Karate: open source, but the premium/open-source split is restrictive; the tooling to debug its own DSL is paid, and not cheap. Not community friendly. -->

<style>
.ce { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 34px; margin-top: -6px; }
.ce h3 { font-size: 22px !important; font-weight: 700; color: #31394d; margin: 0 0 10px !important; }
.ce-need ul { list-style: none; margin: 0; padding: 0; }
.ce-need li { font-size: 17px !important; margin: 0.45em 0 !important; color: #31394d; padding-left: 1.1em; text-indent: -1.1em; }
.ce-need li::before { content: "▸"; display: inline-block; width: 1.1em; text-indent: 0; color: #3fb27f; }
.ce-c { display: flex; flex-direction: column; padding: 5px 12px; margin-bottom: 7px; background: #fff; border-left: 5px solid #9aa5b1; border-radius: 6px; box-shadow: 0 2px 8px rgba(49,57,77,.15); transition: opacity .4s ease, transform .4s ease; }
.ce-c b { font-size: 17px; color: #31394d; }
.ce-c span { font-size: 13px; color: #6b7785; }
.ce-c.out { opacity: .35; }
.ce-c.win { border-left-color: #3fb27f; }
.ce-c.win.on { transform: scale(1.04); box-shadow: 0 6px 18px rgba(63,178,127,.35); }
.ce-box { position: absolute; left: 55px; right: 55px; bottom: 18px; margin: 0 !important; padding: 10px 16px; background: #fff; border-left: 6px solid #3fb27f; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 24px; font-weight: 700; color: #31394d; text-align: center; }
.ce-box b { color: #3fb27f; }
</style>

---
layout: default
title: 'Citrus Framework'
---

<div class="cf">
  <div class="cf-chips">
    <span>HTTP</span><span>Browser</span><span>Kafka</span><span>JMS</span><span>SQL</span><span>OpenAPI</span><span>SOAP</span><span>Mail</span>
  </div>
  <Shot src="/citrus-system-under-test.png" todo="Citrus: system under test between HTTP, Kafka and DB" h="290px" />
</div>

<p class="cf-msg">Tests as <b>YAML</b>: data, not code. Run them against <b>any implementation</b>.</p>
<p class="cf-url">citrusframework.org</p>

<!-- The shape of an EVC: black box, the system under test in the middle, every channel it touches around it. The figure shows the Java DSL; the same tests can be written in YAML, which is what makes it an executable contract instead of test code. -->

<style>
.cf { display: flex; flex-direction: column; align-items: center; gap: 14px; margin-top: -22px; }
.cf-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.cf-chips span { padding: 1px 10px; border-radius: 999px; background: #e9f7f0; border: 1px solid #3fb27f; color: #31394d; font-size: 13px; font-weight: 600; }
.cf-msg { position: absolute; left: 55px; right: 55px; bottom: 34px; margin: 0 !important; padding: 8px 16px; background: #fff; border-left: 6px solid #3fb27f; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 22px; font-weight: 700; color: #31394d; text-align: center; }
.cf-msg b { color: #3fb27f; }
.cf-url { position: absolute; right: 55px; bottom: 8px; font-size: 14px !important; color: #6b7785; margin: 0 !important; }
</style>

---
layout: default
title: 'An Executable Verification Contract in YAML'
---

<div class="cy">

```yaml {1-2|4-8|9-12|13-15|all}
name: G08.1 C1 books U1 and My bookings shows it CONFIRMED
description: "REQ-08; evidence: E08.a example; world: W-00"
actions:
  # given: world W-00, an empty mailbox, the clock at 2027-03-10 09:00
  - sql: {dataSource: db, statements: [{file: worlds/W-00.sql}]}
  - http: {client: mailpit, sendRequest: {DELETE: {path: /api/v1/messages}}}
  - http: {client: app, sendRequest: {POST: {path: "/test/clock?now=2027-03-10T09:00:00"}}}
  - selenium: {fillForm: {fields: [{id: username, value: c1@example.test}, ...]}}
  # when: C1 books U1 2027-03-12 10:00 for one
  - selenium: {navigate: {page: "${base_url}/account/bookings/new?unitId=101&date=2027-03-12&startTime=10:00"}}
  - selenium: {fillForm: {fields: [{id: partySize, value: "1"}]}}
  - selenium: {click: {element: {xpath: "//*[@data-testid='submit']"}}}
  # then: My bookings shows it CONFIRMED, U1, 10:00-11:00
  - selenium: {navigate: {page: "${base_url}/account/bookings?upcoming=true"}}
  - selenium: {find: {element: {xpath: "//*[@data-testid='booking'][@data-state='CONFIRMED']"}}}
```

</div>

<p class="cy-foot">One guarantee, one file: <b>SQL</b>, <b>HTTP</b> and the <b>browser</b> in the same contract</p>

<!-- Lightened from a real EVC (another project: sport slot bookings, REQ-08, guarantee G08.1). The full file also declares the endpoints (Postgres datasource, Selenium, app and Mailpit HTTP clients), the login, a precondition (the slot is FREE, no upcoming booking) and the full XPath with unit, date, start and end. Clicks: name and traceability to the requirement · given · when · then. -->

<style>
.cy { margin-top: -18px; }
.cy .slidev-code { font-size: 12.5px !important; line-height: 1.55 !important; }
.cy-foot { position: absolute; left: 55px; right: 55px; bottom: 18px; margin: 0 !important; padding: 8px 16px; background: #fff; border-left: 6px solid #3fb27f; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 22px; font-weight: 700; color: #31394d; text-align: center; }
.cy-foot b { color: #3fb27f; }
</style>

---
layout: default
title: 'Property-Based Testing'
---

<span class="pb-flag">theory · not tried yet</span>

<p class="pb-lead"><b>Rules that hold for any input</b>. The tool generates hundreds of cases and <b>shrinks</b> a failure to the smallest one.</p>
<p class="pb-ex"><span>for any sequence of bookings</span> a slot is never booked twice</p>

<div class="pb">
  <div class="pb-col in">
    <h3>Inside the implementation <em>easy</em></h3>
    <ul>
      <li>Generators straight from the domain types</li>
      <li>Calls the aggregate directly, synchronously</li>
      <li>Fast, isolated runs: shrinking just works</li>
    </ul>
  </div>
  <div class="pb-col out">
    <h3>Black-box, like the EVC <em>hard</em></h3>
    <ul>
      <li>Slow runs over HTTP, browser and Kafka</li>
      <li>Async events: intermediate states unseen</li>
      <li>Every shrink attempt needs a clean system</li>
    </ul>
  </div>
</div>

<div class="pb-tools">
  <span class="pb-lbl">Spring Boot</span>
  <span class="pb-t"><b>jqwik</b> JUnit 5, stateful actions</span>
  <span class="pb-t"><b>jqwik-spring</b> Spring context</span>
  <span class="pb-t"><b>Testcontainers</b> real Postgres, Kafka</span>
  <span class="pb-t"><b>Awaitility</b> async assertions</span>
  <span class="pb-t bb"><b>Schemathesis</b> black-box, from OpenAPI</span>
</div>

<!-- Examples pin the behaviour; properties state rules for any input. PBT = generators + properties (invariants) + shrinking. Much easier inside the implementation: types give generators, the aggregate runs in memory and synchronously, each run is fast and isolated, so shrinking can re-run hundreds of times. Black-box against a deployed system: slow, async (event-driven: you cannot observe every intermediate state, only check invariants at quiescence or as temporal properties over the event trace), and shrinking needs a clean, repeatable system per attempt. The EVC stays the place for examples (ATDD, SbE). Black-box PBT is possible but narrower: Schemathesis for generic API properties (no 5xx, schema conformance), or invariants from the formal spec checked over the Kafka event trace. -->

<style>
.pb-flag { position: absolute; top: 25px; right: 24px; z-index: 10; padding: 4px 14px; border-radius: 16px; background: #f7a81b; color: #31394d; font-size: 16px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
.pb-lead { font-size: 21px !important; color: #31394d; margin: -6px 0 10px !important; }
.pb-lead b { color: #9b6bd6; }
.pb-ex { display: inline-block; margin: 0 0 16px !important; padding: 6px 14px; background: #fff; border-left: 6px solid #9b6bd6; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 19px; font-weight: 700; color: #31394d; }
.pb-ex span { color: #6b7785; font-weight: 400; margin-right: .4em; }
.pb { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.pb-col { padding: 8px 16px 6px; background: #fff; border-radius: 8px; border-top: 5px solid; box-shadow: 0 2px 8px rgba(49,57,77,.15); }
.pb-col.in { border-top-color: #3fb27f; }
.pb-col.out { border-top-color: #f7a81b; }
.pb-col h3 { font-size: 19px !important; font-weight: 700; color: #31394d; margin: 0 0 4px !important; }
.pb-col h3 em { font-style: normal; font-size: .75em; margin-left: .4em; padding: 0 .4em; border-radius: 4px; color: #fff; }
.pb-col.in h3 em { background: #3fb27f; }
.pb-col.out h3 em { background: #f7a81b; color: #31394d; }
.pb-col ul { list-style: none; margin: 0; padding: 0; }
.pb-col li { font-size: 16px !important; margin: .3em 0 !important; color: #31394d; padding-left: 1.1em; text-indent: -1.1em; }
.pb-col li::before { content: "▸"; display: inline-block; width: 1.1em; text-indent: 0; }
.pb-col.in li::before { color: #3fb27f; }
.pb-col.out li::before { color: #f7a81b; }
.pb-tools { position: absolute; left: 55px; right: 55px; bottom: 22px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.pb-lbl { font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #6b7785; margin-right: 4px; }
.pb-t { padding: 3px 10px; border-radius: 14px; background: #fff; border: 2px solid #3fb27f; font-size: 13px; color: #6b7785; }
.pb-t b { color: #31394d; margin-right: .3em; }
.pb-t.bb { border-color: #f7a81b; }
</style>

---
layout: default
title: 'Assurance Report: the only thing a human reviews'
---

<div class="ar-flow">
  <div class="ar-s vc"><b>Verification Contract</b><span>natural language · guarantees · written by a human</span></div>
  <div class="ar-arr">→</div>
  <div class="ar-s evc"><b>Executable VC</b><span>Citrus YAML + properties</span></div>
  <div class="ar-arr">→</div>
  <div class="ar-s impl"><b>Implementation</b><span>the builder runs the EVC</span></div>
  <div class="ar-arr">→</div>
  <div class="ar-s rep"><b>Assurance Report</b><span>evidence per guarantee</span></div>
</div>

<div class="ar-mid">
<div class="ar-doc">
  <div class="ar-dh">
    <ph-file-text-bold class="ar-ic" />
    <div><b>Assurance Report</b><span>REQ-08 · REQ-09 · run #142 · 17 Dec 2026</span></div>
    <div class="ar-sum"><i class="ok">2 pass</i><i class="ko">1 fail</i><i class="ne">1 no evidence</i></div>
  </div>
<table class="ar-t">
  <thead><tr><th>Guarantee</th><th>Evidence</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td><b>G08.1</b> C1 books U1, shows CONFIRMED</td><td>EVC run · screenshot · SQL</td><td class="ok">✔ pass</td></tr>
    <tr><td><b>G08.2</b> a slot is never booked twice</td><td>property · 1000 runs</td><td class="ok">✔ pass</td></tr>
    <tr><td><b>G08.3</b> confirmation email sent</td><td>Mailpit message</td><td class="ko">✘ fail</td></tr>
    <tr class="gap"><td><b>G09.1</b> cancel up to 24h before</td><td>—</td><td class="ne">⚠ no evidence</td></tr>
  </tbody>
</table>
  <div class="ar-sign">Reviewed by: <u></u> <span>☐ approved</span></div>
</div>
</div>

<p class="ar-box">Humans review the <b>evidence</b>, not the code.</p>

<!-- The builder runs the EVC against its implementation, but cannot change it: the contract belongs to the human. The report links every natural-language guarantee to its evidence. The human reviews what failed and what has no evidence, not thousands of lines of code. The key row is the last one: a guarantee with no evidence. This closes "who verifies the builder?" from slide 3. -->

<style>
.ar-flow { display: flex; align-items: stretch; gap: 8px; margin-top: -8px; }
.ar-s { flex: 1; display: flex; flex-direction: column; padding: 8px 12px; background: #fff; border-radius: 8px; border-top: 5px solid #9aa5b1; box-shadow: 0 2px 8px rgba(49,57,77,.15); }
.ar-s b { font-size: 17px; color: #31394d; }
.ar-s span { font-size: 13px; color: #6b7785; line-height: 1.3; }
.ar-s.vc { border-top-color: #3fb27f; }
.ar-s.evc { border-top-color: #00abc5; }
.ar-s.rep { border-top-color: #f7a81b; box-shadow: 0 6px 18px rgba(247,168,27,.35); }
.ar-arr { align-self: center; font-size: 24px; font-weight: 700; color: #9aa5b1; }
.ar-mid { position: absolute; left: 55px; right: 55px; top: 200px; bottom: 74px; display: flex; align-items: center; justify-content: center; filter: drop-shadow(0 8px 14px rgba(49,57,77,.25)); }
.ar-doc { position: relative; width: 740px; padding: 8px 16px 6px; background: #fff; border: 1px solid #d5dbe2; border-radius: 4px; clip-path: polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%); }
.ar-doc::after { content: ""; position: absolute; top: 0; right: 0; width: 26px; height: 26px; background: linear-gradient(225deg, transparent 50%, #d5dbe2 50%); }
.ar-dh { display: flex; align-items: center; gap: 8px; padding-bottom: 5px; border-bottom: 2px solid #f7a81b; }
.ar-ic { width: 24px; height: 24px; color: #d98f0a; }
.ar-dh b { display: block; font-size: 17px; color: #31394d; }
.ar-dh span { font-size: 11px; color: #6b7785; }
.ar-sum { margin-left: auto; margin-right: 18px; display: flex; gap: 6px; }
.ar-sum i { font-style: normal; font-size: 12px; font-weight: 700; padding: 2px 8px; border-radius: 10px; color: #fff; }
.ar-sum .ok { background: #3fb27f; } .ar-sum .ko { background: #d9534f; } .ar-sum .ne { background: #f7a81b; color: #31394d; }
.ar-sign { margin-top: 4px; font-size: 11px; color: #6b7785; text-align: right; }
.ar-sign u { display: inline-block; width: 140px; border-bottom: 1px solid #9aa5b1; margin: 0 14px 0 4px; }
.ar-t { width: 100%; margin-top: 4px; border-collapse: collapse; font-size: 14px; }
.ar-t th { text-align: left; padding: 2px 10px; color: #6b7785; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; }
.ar-t td { padding: 4px 10px; border-top: 1px solid #e3e7ec; color: #31394d; }
.ar-t td b { color: #00abc5; margin-right: .3em; }
.ar-t .ok { color: #3fb27f; font-weight: 700; }
.ar-t .ko { color: #d9534f; font-weight: 700; }
.ar-t .ne { color: #d98f0a; font-weight: 700; }
.ar-t tr.gap td { background: #fff6e3; }
.ar-box { position: absolute; left: 55px; right: 55px; bottom: 18px; margin: 0 !important; padding: 10px 16px; background: #fff; border-left: 6px solid #f7a81b; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 24px; font-weight: 700; color: #31394d; text-align: center; }
.ar-box b { color: #d98f0a; }
</style>

---
layout: section
title: 'The Fourth Pillar'
---

<h1 style="font-size:64px !important;text-align:center">Architecture Consistency</h1>

<!-- Pillar 4. It came out of the data. -->

---
layout: default
title: 'Four pillars: architecture consistency'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/four-pillars-architecture-consistency.png" todo="Four pillars: architecture consistency" h="437px" />
</div>

---
layout: default
title: 'Deterministic tools where you can'
---

<p class="ap-hook">Agents don't write <s>slop code</s> anymore.<br/>They don't produce good architectures on their own.</p>

<div class="vs">
  <div class="vs-c ag">
    <h3><ph-robot-bold />Agents do everything</h3>
    <ul>
      <li>Agents add entropy</li>
      <li>Every task re-decides the same things</li>
      <li>Rules in context: they compete, or get ignored</li>
      <li>Same input, different output</li>
      <li>Budget spent on scaffolding</li>
    </ul>
  </div>
  <div class="vs-x">vs</div>
  <div class="vs-c tl">
    <h3><ph-gear-six-bold />Tools for the repeatable</h3>
    <ul>
      <li>Decided once, applied the same way every time</li>
      <li>Nothing to remember: the tool knows</li>
      <li>Same input, same output</li>
      <li>Budget spent on the last mile</li>
    </ul>
    <p class="vs-tools">linters · architecture tests · generators</p>
  </div>
</div>

<p class="ap-box">Agents build the tools. The tools keep the agents consistent.</p>

<!-- Agents are pattern-copying machines: one bad pattern becomes ten; six modules, six ways to publish an event; entropy grows with speed. With discipline, agents work much better. Best way to keep that discipline: do not ask agents to do everything agentically; use as many deterministic tools as possible. You do not have to write them yourself: ask the agents. Once built they are deterministic, and the agent no longer has to hold all of that in context or memory. A deterministic generator is more than speed: executable ADRs (decisions you don't write down and don't hope people follow), one way to do each thing, model and code in sync (change the model, regenerate), less to review (generated and untouched needs no review), agents spend their budget on the last mile. And yes, it is also fast and costs no tokens. Next: ZenWave, a deterministic generator with your own templates, no Java, no JAR, same idea as Citrus with YAML. -->

<style>
.ap-hook { font-size: 24px !important; font-weight: 700; color: #31394d; text-align: center; margin: -14px 0 18px !important; line-height: 1.35 !important; }
.ap-hook s { color: #6b7785; }
.ap-hook .cp { color: #9b6bd6; }
.ap-hook .en { color: #d98f0a; }
.vs { display: flex; align-items: stretch; gap: 14px; }
.vs-c { flex: 1; padding: 12px 18px; background: #fff; border-top: 6px solid #f7a81b; border-radius: 6px; box-shadow: 0 4px 14px rgba(49,57,77,.18); }
.vs-c.tl { border-top-color: #00abc5; }
.vs-c h3 { display: flex; align-items: center; gap: 8px; font-size: 19px !important; font-weight: 700; color: #31394d; margin: 0 0 8px !important; }
.vs-c h3 svg { width: 26px; height: 26px; flex: none; color: #d98f0a; }
.vs-c.tl h3 svg { color: #00abc5; }
.vs-c ul { list-style: none; margin: 0; padding: 0; }
.vs-c li { font-size: 16px !important; margin: 0.35em 0 !important; color: #31394d; padding-left: 1em; text-indent: -1em; }
.vs-c li::before { content: "▸"; display: inline-block; width: 1em; text-indent: 0; color: #d98f0a; }
.vs-c.tl li::before { color: #00abc5; }
.vs-tools { margin: 8px 0 0 !important; font-size: 14px !important; color: #6b7785; }
.vs-x { align-self: center; font-size: 22px; font-weight: 700; color: #6b7785; }
.ap-box { position: absolute; left: 55px; right: 55px; bottom: 18px; margin: 0 !important; padding: 10px 16px; background: #fff; border-left: 6px solid #00abc5; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 22px; font-weight: 700; color: #31394d; text-align: center; }
</style>

---
layout: default
title: 'Markdown ADRs or executable ADRs?'
---

<div class="aq">
<div class="aq-col md">
  <ph-markdown-logo-bold class="aq-ic" />
  <small>Markdown ADRs</small>
  <b>Write them, and hope</b>
  <span>agents and people follow them · reviewers check them · they drift</span>
</div>
<div class="aq-col ex" v-click>
  <ph-gear-six-bold class="aq-ic" />
  <small>Executable ADRs</small>
  <b>A reference project + a template set</b>
  <span>applied the same way every time · change the template, regenerate</span>
</div>
</div>

<!-- Next experiment, models only: A · models + generator (done) · B · models + Markdown ADRs · C · models + a template set built by an agent. Same models, same tests: how many decisions had to be written, and how much entropy without them? Open question for the room. First step of the experiment: extract every decision the archetype and the generator took that nobody wrote down. If the catalog is ready by Thursday, quote its size here. -->

<style>
.aq { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 40px; }
.aq-col { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; padding: 20px 22px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-top: 8px solid #9aa5b1; border-radius: 6px; }
.aq-col.ex { border-top-color: #9b6bd6; }
.aq-col small { font-size: 15px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; }
.aq-col b { font-size: 26px; color: #31394d; }
.aq-col span { font-size: 18px; color: #31394d; }
.aq-ic { width: 64px; height: 64px; color: #9aa5b1; }
.aq-col.ex .aq-ic { color: #9b6bd6; }
</style>

---
layout: default
title: 'Deterministic Generation'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/zenwave-website-light.png" todo="Screenshot: ZenWave website" h="437px" />
</div>

<!-- Flashback: ZenWave -->

---
layout: default
title: 'Your templates in an afternoon'
---

<div class="lp">
  <div class="lp-s ref"><small><ph-user-bold />you</small><div class="lp-box"><ph-star-bold class="lp-ic" /><b>Reference project</b></div></div>
  <span class="lp-arr">→</span>
  <div class="lp-loop">
    <div class="lp-who"><ph-robot-bold />agent loop</div>
    <div class="lp-row">
      <div class="lp-box ag"><ph-scissors-bold class="lp-ic" /><b>Extract</b></div>
      <span class="lp-arr">→</span>
      <div class="lp-box ag"><ph-gear-bold class="lp-ic" /><b>Generate</b></div>
      <span class="lp-arr">→</span>
      <div class="lp-box or"><ph-check-circle-bold class="lp-ic" /><b>Compile &amp; test</b></div>
    </div>
    <svg class="lp-back" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M84 0 V12 H16 V2" /><path d="M12.5 5 L16 0 L19.5 5" /></svg>
    <div class="lp-back-l">↺ fix the templates, again</div>
  </div>
</div>

<p class="lp-q">Your own generator, from your own project. Built by agents.</p>

<!-- You bring the code your team considers well done; agents do the rest, in a loop: extract the templates (manifest, Handlebars, JS helpers), generate a sample project from a ZDL model, compile and test it with Maven, npm, whatever the stack uses. That compilation and its tests are the oracle; if it fails, fix the templates and go again. The loop is fast because nothing in it builds the generator. Recipe in zenwave-sdk-template-examples/NEW-EXAMPLE.md. Quarkus took two afternoons and generates the whole Arcadia modulith. -->

<style>
.lp { display: flex; align-items: stretch; gap: 10px; margin-top: 40px; }
.lp > .lp-arr { display: flex; align-items: center; padding: 38px 0 46px; }
.lp-s { width: 200px; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0 46px; box-sizing: border-box; }
.lp-s small { line-height: 20px; }
.lp-s small, .lp-who { display: flex; align-items: center; gap: 5px; font-size: 14px; color: #00abc5; text-transform: uppercase; letter-spacing: .05em; font-weight: 700; }
.lp-s small svg, .lp-who svg { width: 18px; height: 18px; }
.lp-who { color: #9b6bd6; justify-content: center; margin-bottom: 6px; line-height: 20px; }
.lp-box { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 10px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-top: 6px solid #00abc5; border-radius: 6px; text-align: center; width: 100%; }
.lp-ic { width: 40px; height: 40px; color: #00abc5; }
.lp-box b { font-size: 18px; color: #31394d; white-space: nowrap; }
.lp-loop { flex: 1; position: relative; padding: 10px 14px 44px; border: 2px dashed #c8b3ea; border-radius: 14px; }
.lp-row { display: flex; align-items: center; gap: 8px; }
.lp-row .lp-box { flex: 1; }
.lp-box.ag { border-top-color: #9b6bd6; } .lp-box.ag .lp-ic { color: #9b6bd6; }
.lp-box.or { border-top-color: #3fb27f; } .lp-box.or .lp-ic { color: #3fb27f; }
.lp-arr { font-size: 26px; color: #31394d; }
.lp-back { position: absolute; left: 14px; right: 14px; bottom: 22px; width: calc(100% - 28px); height: 20px; overflow: visible; }
.lp-back path { fill: none; stroke: #3fb27f; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
.lp-back-l { position: absolute; left: 0; right: 0; bottom: 4px; text-align: center; font-size: 15px; font-weight: 700; color: #3fb27f; }
.lp-q { position: absolute; left: 55px; right: 55px; bottom: 50px; margin: 0 !important; padding: 10px 16px; background: #fff; border-left: 6px solid #9b6bd6; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 24px; font-weight: 700; color: #31394d; text-align: center; }
</style>

---
layout: default
title: 'Template sets: your own generator'
class: code-xs
---

<div class="ts-p">
  <div><ph-file-text-bold /><b>Plain text</b><span>YAML · Handlebars · JS helpers</span></div>
  <div><ph-folder-open-bold /><b>Anywhere</b><span>a folder, a ZIP or a URL</span></div>
  <div><ph-prohibit-bold /><b>No compiling</b><span>the generator stays as is</span></div>
  <div><ph-terminal-bold /><b>Just <code>zw</code></b><span>via JBang</span></div>
</div>

<div class="ts-code">
<div>

```yaml
# zenwave-templates.yml
name: backend-quarkus
requires:
  zenwave-sdk: '>=2.11'
generators:
  backend-quarkus:
    plugin: io.zenwave360.sdk.plugins.ZdlProjectPlugin
    helpers: [zdl, naming, java, helpers/backend.js, helpers/quarkus.js]
    options:
      persistence: { type: string, default: jpa }
      useJMolecules: { type: boolean, default: false }
    templates:
      - slot: aggregate
        template: templates/.../Aggregate.java.hbs
        target: 'src/main/java/{{entitiesPackage}}/{{aggregate.name}}.java'
```

</div>
<div>

```bash
# generate a project from the models
zw -p ZdlProjectPlugin \
   zdlFile=zenwave-model.zdl \
   "templates=./quarkus#backend-quarkus"
```

</div>
</div>

<!-- ZenWave SDK 2.11 template sets, run by ZdlProjectPlugin: templates=<folder>#<section>. Before: Java classes extending the generator, templates inside a JAR on the classpath, build and package to try a change, a Java toolkit. Now: a manifest, Handlebars templates, helpers in JavaScript run by an interpreter; in any folder, a ZIP or over HTTP. Same idea as the EVC in Citrus: text, not code. A template set is a folder: zenwave-templates.yml (the manifest), templates/ (Handlebars), helpers/*.js (logic in JavaScript), ARCHITECTURE.md (the decisions, in prose). Real manifest from zenwave-sdk-template-examples/template-sets/quarkus, trimmed. The template set is the executable ADR, the Markdown only explains it. -->

<style>
.ts-p { margin-top: -8px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.ts-p > div { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2px; padding: 10px 8px; background: #fff; border-top: 6px solid #9b6bd6; border-radius: 6px; box-shadow: 0 4px 14px rgba(49,57,77,.18); }
.ts-p svg { width: 30px; height: 30px; color: #9b6bd6; }
.ts-p b { font-size: 18px; color: #31394d; }
.ts-p span { font-size: 13px; color: #6b7785; }
.ts-code { --slidev-code-font-size: 12px; display: grid; grid-template-columns: 1.25fr 1fr; gap: 16px; margin-top: 16px; }
</style>

---
layout: default
title: 'Same model, many stacks'
---

<table class="gl">
  <thead><tr><th>Template set</th><th>Stack</th></tr></thead>
  <tbody>
    <tr><td>quarkus</td><td>Quarkus · JAX-RS · CDI · Hibernate ORM · MapStruct · SmallRye Kafka</td></tr>
    <tr><td>nodejs-rest-api</td><td>TypeScript · Fastify · Prisma · PostgreSQL · Kafka/Avro</td></tr>
    <tr class="ui"><td>node-ssr-htmx</td><td>TypeScript · Fastify · server-rendered TSX (JSX, no React) · htmx · daisyUI</td></tr>
    <tr class="ui"><td>springmvc</td><td>Spring MVC · Thymeleaf · htmx</td></tr>
    <tr class="ui"><td>springmvc-jte</td><td>Spring MVC · jte (typed, compiled templates) · htmx</td></tr>
    <tr><td><i>backend default</i></td><td>Spring Boot · Java / Kotlin <span class="gl-n">(the original, in the SDK)</span></td></tr>
  </tbody>
</table>

<p class="gl-foot">github.com/ZenWave360/zenwave-sdk-template-examples · <span class="gl-ui">■</span> with UI</p>

<!-- Not official generators: examples of what the customization can do. Most were built by agents from a reference app. The ones in blue generate a UI too: next section. -->

<style>
.gl { width: 100%; border-collapse: collapse; font-size: 19px; color: #31394d; }
.gl th { text-align: left; padding: 6px 12px; border-bottom: 3px solid #31394d; }
.gl td { padding: 8px 12px; border-bottom: 1px solid #d6dbe1; }
.gl td:first-child { font-family: 'Roboto Mono', Consolas, monospace; font-size: 17px; color: #9b6bd6; white-space: nowrap; }
.gl tr.ui td:first-child { color: #00abc5; font-weight: 700; }
.gl-n { color: #6b7785; font-size: 15px; }
.gl-foot { margin-top: 16px !important; text-align: center; font-size: 16px; color: #6b7785; }
.gl-ui { color: #00abc5; }
</style>

---
layout: section
title: 'Self-contained systems'
---

<h1 style="font-size:64px !important;text-align:center">Self-contained systems</h1>

<!-- The model reaches the UI. -->

---
layout: default
title: 'Self-contained Systems'
---

<div class="bw">
  <div class="bw-bar">
    <span class="bw-dots"><i></i><i></i><i></i></span>
    <span class="bw-url">scs-architecture.org</span>
  </div>
  <img src="/scs-architecture-org.png" alt="Self-contained Systems (SCS): an architectural approach that separates a larger system's functionality into many independent, collaborating systems" />
</div>

<!-- scs-architecture.org, created by INNOQ, driven by the community. An architectural approach that separates a larger system's functionality into many independent, collaborating systems. -->

<style>
.bw { width: 600px; margin: -22px auto 0; border-radius: 10px; overflow: hidden; background: #fff; box-shadow: 0 10px 30px rgba(49,57,77,.25); border: 1px solid #d0d7de; }
.bw-bar { display: flex; align-items: center; gap: 14px; padding: 8px 12px; background: #eef1f4; border-bottom: 1px solid #d0d7de; }
.bw-dots { display: flex; gap: 6px; }
.bw-dots i { display: block; width: 11px; height: 11px; border-radius: 50%; background: #ff5f57; }
.bw-dots i:nth-child(2) { background: #febc2e; }
.bw-dots i:nth-child(3) { background: #28c840; }
.bw-url { flex: 1; padding: 3px 12px; border-radius: 6px; background: #fff; font-size: 13px; color: #6b7785; font-family: ui-monospace, monospace; }
.bw img { display: block; width: 100%; }
</style>

---
layout: default
title: 'Self-contained Systems: characteristics'
---

<div class="sc">
  <div class="sc-c"><ph-browser-bold /><b>Own UI</b><span>its features reach users through its own web interface</span></div>
  <div class="sc-c"><ph-shield-check-bold /><b>Autonomous</b><span>works on its own, even if its dependencies are down</span></div>
  <div class="sc-c"><ph-lightning-bold /><b>Asynchronous</b><span>event-driven; no synchronous calls inside its request cycle</span></div>
  <div class="sc-c"><ph-database-bold /><b>Own data &amp; logic</b><span>everything its domain needs, nothing shared</span></div>
</div>

<p class="sc-more">also: one team · optional service API · no shared business logic · hardly shared infrastructure</p>

<p class="sc-box">Deploy it as a <b>microservice</b> or as a <b>module of a modulith</b>: the characteristics stay the same.</p>

<!-- From scs-architecture.org. Autonomous: all data, the logic and the code to render the UI live in the SCS; it fulfils its primary use cases without other systems being available. Asynchronous dependencies: decoupling in time; other SCSs are not called synchronously in the request/response cycle; if the wire is synchronous, replicate data or buffer requests. Own UI: no shared UI, links between SCSs are fine. Own data and logic: both are needed for any meaningful feature. One team owns each SCS (final say on what gets merged). Service API is optional: the SCS has its own UI; an API for mobile or other SCSs may still be useful. No shared business code; common libraries (DB drivers, OAuth) are fine. Hardly shared infrastructure: a shared database with separate schemas can be valid, for cost. SCS is not a deployment choice: a microservice or a module of a modular monolith can both be self-contained. -->

<style>
.sc { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 6px; }
.sc-c { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; padding: 16px 12px; background: #fff; border-top: 6px solid #00abc5; border-radius: 6px; box-shadow: 0 4px 14px rgba(49,57,77,.18); }
.sc-c svg { width: 42px; height: 42px; color: #00abc5; }
.sc-c b { font-size: 21px; color: #31394d; }
.sc-c span { font-size: 15px; color: #6b7785; line-height: 1.35; }
.sc-more { margin-top: 22px !important; text-align: center; font-size: 17px !important; color: #6b7785; }
.sc-box { position: absolute; left: 55px; right: 55px; bottom: 18px; margin: 0 !important; padding: 10px 16px; background: #fff; border-left: 6px solid #00abc5; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 22px; font-weight: 700; color: #31394d; text-align: center; }
.sc-box b { color: #00abc5; }
</style>

---
layout: two-columns
title: 'Fullstack DDD as Code'
class: code-xs
---

::left::

```zfl
@aggregate
@lifecycle(field: status, initial: ACTIVE)
entity Subscription {
  customerEmail String required maxlength(254)
}

input CancelInput {
  @widget("textarea")
  reason String required maxlength(500)
}

@ui("/subscriptions")
service SubscriptionService for (Subscription) {
  @transition(to: ACTIVE)
  subscribe(SubscribeInput) Subscription

  @transition(from: ACTIVE, to: PAUSED)
  pauseSubscription(id, PauseInput) Subscription

  @transition(from: [ACTIVE, PAUSED], to: CANCELLED)
  cancelSubscription(id, CancelInput) Subscription
}
```

::right::

<div class="sm">
<b class="sm-h">From the ZDL</b>
<ul>
  <li>Controllers, one per form and list</li>
  <li>Forms and controls, with stable ids</li>
  <li>Lists with search and paging</li>
  <li>Actions allowed by state, from <code>@transition</code></li>
  <li>i18n keys</li>
</ul>
<b class="sm-h last">The last mile</b>
<ul class="lm">
  <li>Layout, navigation, visual design</li>
  <li>Rich interactions</li>
</ul>
</div>

<!-- Two annotations: @ui on a service, @widget on a field. The model does not describe layout or navigation; it describes what is stable. Stable ids become selectors for UI acceptance tests that survive a redesign. The server is still the authority: the UI hides actions not allowed in that state, and the service rejects them anyway. -->

<style>
.sm { padding-left: 10px; }
.sm-h { display: block; font-size: 19px; color: #00abc5; margin-bottom: 4px; }
.sm-h.last { color: #9b6bd6; margin-top: 18px; }
.sm ul { list-style: none; margin: 0; padding: 0; }
.sm li { font-size: 18px !important; margin: 0.2em 0 !important; padding-left: 1em; text-indent: -1em; }
.sm li::before { content: "▸"; display: inline-block; width: 1em; text-indent: 0; color: #00abc5; }
.sm ul.lm li::before { color: #9b6bd6; }
</style>

---
layout: two-columns
title: 'Every outcome has a screen'
class: code-md
---

::left::

```zfl
@ui(
  onSuccess: "paymentDetails",
  onFailure: {
    VoidFailed: "paymentDetails",
    PaymentNotFound: "paymentsList"
  }
)
voidPayment(VoidPaymentInput)
  Payment | VoidFailed | PaymentNotFound
```

::right::

<div class="oc">
<b class="oc-h">The command declares its results</b>
<ul>
  <li><code>Payment</code> on success</li>
  <li><code>VoidFailed</code>, <code>PaymentNotFound</code> on failure</li>
</ul>
<b class="oc-h">The UI maps each one to a screen</b>
<ul>
  <li>Success: back to the payment</li>
  <li>Void refused: stay on the payment, with the reason</li>
  <li>Not found: back to the list</li>
</ul>
</div>

<!-- Same union return type as in the Closer to TLA+ slide (success | errors): the backend gets one exception per error and a Problem Details response; the UI gets one navigation per outcome. No branch is left to the agent's imagination: what happens after each result is in the model. -->

<style>
.oc { font-size: 17px; color: #31394d; }
.oc-h { display: block; font-size: 18px; margin: 4px 0 6px; }
.oc ul { margin: 0 0 16px !important; }
.oc li { font-size: 17px !important; margin: 0.25em 0 !important; }
.oc code { font-size: 15px; }
</style>

---
layout: default
title: 'Same model, a working UI'
---

<div class="ui3">
  <img src="/ui-subscribe-form.png" alt="Subscribe form" />
  <img src="/ui-subscribe-done.png" alt="Subscription created: ACTIVE, with Pause and Cancel" />
  <img src="/ui-subscriptions-list.png" alt="Subscriptions list with ACTIVE, PAUSED and CANCELLED" />
</div>

<!-- The story, no text needed: subscribe (form from SubscribeInput), "Subscribe: done" with the subscription ACTIVE and only the actions its state allows (Pause, Cancel, from @transition), and the list with search, paging and status. All generated from the subscriptions ZDL. Kept in git in zenwave-sdk-template-examples/showcase, one commit for the archetype and one for the generated code. -->

<style>
.ui3 { display: flex; align-items: flex-start; justify-content: center; gap: 22px; margin: -18px -30px 0; }
.ui3 img { max-height: 420px; max-width: 32%; object-fit: contain; border-radius: 8px; box-shadow: 0 6px 20px rgba(49,57,77,.22); }
</style>

---
layout: default
title: 'Self-contained Systems + Fullstack DDD'
---

<div class="uv uv-bests">
  <div class="uv-best"><span class="bf"><ph-users-three-bold />Best for</span><ul><li>customer-facing</li><li>highly interactive</li></ul></div>
  <div class="uv-x" style="visibility:hidden">vs</div>
  <div class="uv-best scs"><span class="bf"><ph-robot-bold />Best for</span><ul><li>agents</li><li>back-office / admin</li></ul></div>
</div>

<div class="uv">
  <div class="uv-c spa">
    <h3>SPA + API</h3>
    <div class="uv-stack">
      <div class="uv-l fe"><carbon-logo-react /><b>React SPA</b><small>TypeScript</small></div>
      <div class="uv-j">↕</div>
      <div class="uv-l api"><ph-brackets-curly-bold /><b>OpenAPI</b><small>the contract between two worlds</small></div>
      <div class="uv-j">↕</div>
      <div class="uv-l be"><ph-hard-drives-bold /><b>Backend</b><small>Java · Kotlin · ...</small></div>
    </div>
    <p class="uv-m">two languages · two repos · often two teams</p>
  </div>
  <div class="uv-x">vs</div>
  <div class="uv-c scs">
    <h3>Server-rendered UI</h3>
    <div class="uv-stack one">
      <div class="uv-box">
        <div class="uv-l fe"><ph-browser-bold /><b>Server-rendered UI</b><small>templates · htmx</small></div>
        <div class="uv-l be"><ph-hard-drives-bold /><b>Backend</b><small>same language, same repo</small></div>
      </div>
    </div>
    <p class="uv-m">one language · one repo · one vertical slice</p>
  </div>
</div>

<!-- Both can live in a self-contained system; the difference is how much one model can describe. Not for every UI. Front end and back end split by OpenAPI: two repos, two teams, often two languages; the UI would need OpenAPI and the ZDL, merged: a layer of complexity we have not taken on. Right for customer-facing, highly dynamic products. A self-contained system per bounded context: UI rendered on the server, same stack as the back end, the ZDL alone describes all of it; an agent builds a vertical slice without jumping stacks. Right for back-office and admin screens, forms, lists, state transitions. -->

<style>
.uv { display: flex; align-items: stretch; gap: 14px; }
.uv-c { flex: 1; display: flex; flex-direction: column; padding: 10px 16px 12px; background: #fff; border-top: 6px solid #f7a81b; border-radius: 6px; box-shadow: 0 4px 14px rgba(49,57,77,.18); }
.uv-c.scs { border-top-color: #3fb27f; }
.uv-c h3 { font-size: 22px !important; font-weight: 700; color: #31394d; margin: 0 0 8px !important; text-align: center; }
.uv-stack { display: flex; flex-direction: column; align-items: stretch; gap: 2px; flex: 1; }
.uv-stack.one { gap: 8px; }
.uv-box { display: flex; flex-direction: column; gap: 6px; padding: 8px; border: 2px solid #3fb27f; border-radius: 10px; background: #e9f7f0; }
.uv-l { display: grid; grid-template-columns: 32px 1fr; grid-template-rows: auto auto; column-gap: 8px; align-items: center; padding: 6px 10px; border-radius: 8px; background: #f4f6f8; }
.uv-l svg { grid-row: 1 / 3; width: 30px; height: 30px; }
.uv-l b { font-size: 17px; color: #31394d; line-height: 1.1; }
.uv-l small { font-size: 12px; color: #6b7785; }
.uv-box .uv-l { background: #fff; }
.uv-l.fe svg { color: #149eca; } .uv-l.api svg { color: #6ba539; } .uv-l.be svg { color: #31394d; }
.uv-c.scs .uv-l svg { color: #3fb27f; }
.uv-j { text-align: center; font-size: 16px; color: #9aa5b1; line-height: 1; }
.uv-m { margin: 8px 0 4px !important; text-align: center; font-size: 14px !important; color: #6b7785; }
.uv-bests { margin: -14px 0 10px; }
.uv-best { flex: 1; display: flex; flex-direction: row; align-items: center; justify-content: flex-start; gap: 14px; margin: 0 !important; padding: 8px 16px; border-radius: 14px; background: #fef4e1; border: 2px solid #f7a81b; color: #31394d; }
.uv-best.scs { background: #e9f7f0; border-color: #3fb27f; }
.uv-best .bf { display: flex; align-items: center; gap: 8px; font-size: 15px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; font-weight: 700; }
.uv-best svg { width: 22px; height: 22px; flex: none; color: #d98f0a; }
.uv-best.scs svg { color: #3fb27f; }
.uv-best ul { list-style: none; margin: 0; padding: 0; }
.uv-best li { font-size: 18px !important; font-weight: 700; margin: 0.1em 0 !important; }
.uv-best li::before { content: "▸"; margin-right: 0.45em; color: #d98f0a; }
.uv-best.scs li::before { color: #3fb27f; }
.uv-x { align-self: center; font-size: 22px; font-weight: 700; color: #6b7785; }
</style>

---
layout: default
title: 'Same model, many stacks'
---

<table class="gl">
  <thead><tr><th>Template set</th><th>Stack</th></tr></thead>
  <tbody>
    <tr><td>quarkus</td><td>Quarkus · JAX-RS · CDI · Hibernate ORM · MapStruct · SmallRye Kafka</td></tr>
    <tr><td>nodejs-rest-api</td><td>TypeScript · Fastify · Prisma · PostgreSQL · Kafka/Avro</td></tr>
    <tr class="ui"><td>node-ssr-htmx</td><td>TypeScript · Fastify · server-rendered TSX (JSX, no React) · htmx · daisyUI</td></tr>
    <tr class="ui"><td>springmvc</td><td>Spring MVC · Thymeleaf · htmx</td></tr>
    <tr class="ui"><td>springmvc-jte</td><td>Spring MVC · jte (typed, compiled templates) · htmx</td></tr>
    <tr><td><i>backend default</i></td><td>Spring Boot · Java / Kotlin <span class="gl-n">(the original, in the SDK)</span></td></tr>
  </tbody>
</table>

<p class="gl-foot">github.com/ZenWave360/zenwave-sdk-template-examples · <span class="gl-ui">■</span> with UI</p>

<!-- Not official generators: examples of what the customization can do. Most were built by agents from a reference app. The ones in blue generate a UI too: next section. -->

<style>
.gl { width: 100%; border-collapse: collapse; font-size: 19px; color: #31394d; }
.gl th { text-align: left; padding: 6px 12px; border-bottom: 3px solid #31394d; }
.gl td { padding: 8px 12px; border-bottom: 1px solid #d6dbe1; }
.gl td:first-child { font-family: 'Roboto Mono', Consolas, monospace; font-size: 17px; color: #9b6bd6; white-space: nowrap; }
.gl tr.ui td:first-child { color: #00abc5; font-weight: 700; }
.gl-n { color: #6b7785; font-size: 15px; }
.gl-foot { margin-top: 16px !important; text-align: center; font-size: 16px; color: #6b7785; }
.gl-ui { color: #00abc5; }
</style>

---
layout: section
title: 'Agentic Engineering: what comes next'
---

<h1 style="font-size:64px !important;text-align:center">When Code Is Cheap</h1>

<!-- Closing the circle: back to the opening question. -->

---
layout: section
title: 'Agentic Engineering: what comes next'
---

<ul class="opening-list">
  <li><ph-code-bold class="ic code" />Generating <span class="code">code</span> becomes cheap</li>
  <li><ph-magnifying-glass-bold class="ic verify" /><span class="verify">Design and verification</span> still not
    <ul>
      <li class="p1"><ph-compass-bold class="ic" />Understanding the domain <span v-click="1" class="pillar">DDD as Code</span></li>
      <li class="p2"><ph-seal-check-bold class="ic" />Proving the design is correct <span v-click="2" class="pillar">Formal Verification</span></li>
      <li class="p3"><ph-flask-bold class="ic" />Validating the result <span v-click="3" class="pillar">Verification Contract</span></li>
      <li class="p4"><ph-stack-bold class="ic" />Keeping entropy low <span v-click="4" class="pillar">Deterministic Architecture</span></li>
    </ul>
  </li>
</ul>

<p v-click="5" class="cl-thread">Deterministic where you can, LLM where you must.</p>

<!-- Recap with the four answers. The book: When Code Is Cheap, early access on Leanpub. -->

<style>
.opening-list { list-style: none; margin: 0; padding: 0; text-align: left; }
.opening-list li { font-size: 36px !important; font-weight: 700; line-height: 1.3 !important; margin: 0.4em 0 !important; color: #31394d; }
.opening-list .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #6b7785; }
.opening-list ul { list-style: none; margin: 0.4em 0 0 1.6em; padding: 0; }
.opening-list ul li { font-size: 27px !important; font-weight: 700; margin: 0.3em 0 !important; }
.opening-list .pillar { margin-left: 0.4em; padding: 0 0.35em; border-radius: 6px; font-size: 0.8em; color: #fff; }
.opening-list .p1 .pillar { background: #00abc5; }
.opening-list .p2 .pillar { background: #f7a81b; color: #31394d; }
.opening-list .p3 .pillar { background: #3fb27f; }
.opening-list .p4 .pillar { background: #9b6bd6; }
.opening-list .code { color: #00abc5; }
.opening-list .verify { color: #f7a81b; }
.cl-thread { margin-top: 16px !important; font-size: 26px; font-weight: 700; text-align: center; color: #9b6bd6; }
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
- [Template set examples](https://github.com/ZenWave360/zenwave-sdk-template-examples)
- [dsl-kotlin: parser, state machines, flow explorer](https://github.com/ZenWave360/dsl-kotlin)
- [ZenWave SDD skills](https://github.com/ZenWave360/zenwave-sdd)
- [ZenWave Platform · VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=ZenWave360.zenwave-platform)

**Formal verification**

- [TLA+: a high-level view (Leslie Lamport)](https://lamport.org/tla/high-level-view.html)

**Self-contained systems**

- [scs-architecture.org](https://scs-architecture.org/)

**The book**

- [When Code Is Cheap · Leanpub](https://leanpub.com/when-code-is-cheap)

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
