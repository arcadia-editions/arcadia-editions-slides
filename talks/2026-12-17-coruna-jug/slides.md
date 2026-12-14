---
theme: ../../packages/theme-arcadia
title: 'Agentic Engineering: what comes next'
titleTemplate: 'When Code Is Cheap'
routerMode: hash
layout: section
---

<h1 style="font-size:64px !important;text-align:center">When Code Is Cheap</h1>

<p style="text-align:center;font-size:24px;color:#6b7785;margin-top:6px !important">Part 2 · Coruña JUG · 17 December 2026</p>

<!-- Second time at Coruña JUG. Last time (19 Nov) was the first public outing of DDD as Code and the door to formal verification. This one is recorded: the first part is a fast recap for whoever was not there; the rest is what happened when the side project became a project. -->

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
title: 'Five weeks later'
---

<p class="nw-lead">From <span class="side">side project</span> to <span class="proj">project</span>: what is new since 19 November</p>

<ul class="nw">
  <li v-click><ph-columns-bold class="ic" /><b>Four pillars</b>, not three: architecture consistency</li>
  <li v-click><ph-files-bold class="ic" /><b>Template sets</b>: build your own deterministic generator</li>
  <li v-click><ph-browser-bold class="ic" /><b>Self-contained systems</b>: Fulstack DDD as Code</li>
  <li v-click><ph-graph-bold class="ic" /><b>Closer to TLA+</b>: correlations, rules and invariants, and a deterministic model checker</li>
  <li v-click><ph-chart-bar-bold class="ic" /><b>The ledger</b>: what the agents did with the models, in numbers</li>
</ul>

<p v-click class="nw-thread">Deterministic where you can, LLM where you must.</p>

<!-- Agenda and thread of the talk. Every new piece follows the same pattern: a deterministic step first (parser, explorer, generator), the LLM on top of what it produced. First, a fast recap for the recording. -->

<style>
.nw-lead { font-size: 26px !important; font-weight: 700; color: #31394d; margin: -8px 0 18px !important; }
.nw-lead .side { color: #6b7785; text-decoration: line-through; }
.nw-lead .proj { color: #00abc5; }
.nw { list-style: none; margin: 0; padding: 0; }
.nw li { font-size: 24px !important; margin: 0.45em 0 !important; color: #31394d; }
.nw .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #00abc5; }
.nw-thread { margin-top: 22px !important; padding: 10px 16px; background: #fff; border-left: 6px solid #9b6bd6; box-shadow: 0 4px 14px rgba(49,57,77,.18); font-size: 26px; font-weight: 700; color: #31394d; text-align: center; }
</style>

---
layout: section
title: 'Agentic Engineering: what comes next'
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
.opening-list .new { margin-left: 0.5em; font-size: 0.55em; color: #9b6bd6; border: 2px solid #9b6bd6; border-radius: 4px; padding: 0 0.3em; vertical-align: 0.3em; }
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
title: 'ZFL Projections - Systems'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px;display:flex;align-items:center;justify-content:center">
<Shot src="/zfl-systems.png" todo="ZFL Systems" h="437px" />
</div>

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

<!-- Zoom from the business flow (one process across systems, ZFL) into the design of each bounded context (one ZDL per service). Clicks: 1 business flow, 2 software design, 3 the magnifier zooms onto the design. -->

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
  position: absolute; width: 300px; height: 300px; left: 50%; top: 50%; margin: -170px 0 0 -130px;
  transform: rotate(-20deg); z-index: 0;
  transition: transform 0.9s cubic-bezier(.2,.8,.2,1), opacity 0.6s ease, z-index 0s linear 0.9s;
}
.zi-glass.slidev-vclick-hidden { opacity: 0 !important; transform: translate(220px, 80px) rotate(10deg) scale(.7); z-index: 2; }
.zi-glass img { width: 100%; height: 100%; mix-blend-mode: multiply; }
</style>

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
layout: cover
title: 'Arcadia Editions'
---

<Shot src="/arcadia-editions-logo.png" todo="Arcadia Editions logo (centered)"" />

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
title: 'Deterministic Generation'
---

<div style="margin:-34px -55px -38px;height:457px;box-sizing:border-box;padding:10px 0;display:flex;align-items:center;justify-content:center">
<Shot src="/zenwave-website-light.png" todo="Screenshot: ZenWave website" h="437px" />
</div>

<!-- Flashback: ZenWave -->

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
layout: default
title: 'A deterministic model checker, inside the parser'
---

<div class="ex">
  <div class="ex-box in">ZFL + ZDLs</div>
  <span class="ex-arr">→</span>
  <div class="ex-box det"><small>deterministic</small><b>Flow explorer</b><span>every interleaving of deliveries, timers and calls · breadth first · stable ids</span></div>
  <span class="ex-arr">→</span>
  <div class="ex-col">
    <div class="ex-box out">State graph <small>JSON</small></div>
    <div class="ex-box out">Checks E1–E8 <small>shortest trace, anchored on source lines</small></div>
  </div>
  <span v-click="1" class="ex-arr">→</span>
  <div v-click="1" class="ex-box llm"><small>LLM</small><b>Reasons on the graph</b><span>is this design right?</span></div>
</div>

<ul v-click="2" class="ex-checks">
  <li>Stuck at rest, no end reached</li>
  <li>More than one outcome reached</li>
  <li>A member in a state the end does not expect</li>
  <li>A command run outside its <code>from</code></li>
  <li>Cycles with no way out · what no path reaches</li>
</ul>

<p v-click="3" class="ex-verdict">Graph first, deterministically. Then the LLM. TLC only when you need it.</p>

<!-- New in dsl-kotlin 1.12 (experimental): an explicit-state explorer for one instance of a flow and its ZDLs. Runs in common Kotlin code: JVM and JavaScript. Exposed today as a command of the LSP server (Node); not yet in the VS Code extension. Every point the languages leave open is a named Semantics switch with a default. The LLM no longer has to simulate the state space: it reads the graph and the counterexamples. -->

<style>
.ex { display: flex; align-items: center; gap: 10px; margin-top: 0; }
.ex-arr { font-size: 30px; color: #31394d; }
.ex-col { display: flex; flex-direction: column; gap: 10px; }
.ex-box { padding: 10px 12px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-left: 6px solid #31394d; border-radius: 6px; font-size: 16px; color: #31394d; }
.ex-box b { display: block; font-size: 19px; }
.ex-box small { display: block; font-size: 12px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; }
.ex-box span { display: block; font-size: 13px; color: #6b7785; max-width: 210px; }
.ex-box.in { border-left-color: #f7a81b; font-weight: 700; font-size: 18px; }
.ex-box.det { border-left-color: #00abc5; }
.ex-box.out { border-left-color: #00abc5; font-weight: 700; }
.ex-box.out small { display: inline; text-transform: none; letter-spacing: 0; }
.ex-box.llm { border-left-color: #9b6bd6; }
.ex-checks { margin: 22px 0 0 20px; padding: 0; columns: 2; column-gap: 30px; }
.ex-checks li { font-size: 17px !important; margin: 0.25em 0 !important; color: #31394d; }
.ex-verdict { margin-top: 18px !important; font-size: 24px; font-weight: 700; text-align: center; color: #31394d; }
</style>

---
layout: default
title: 'One race, found three times'
---

<p class="rc-lead">A late payment authorization on an order that was already cancelled</p>

<div class="rc">
  <div class="rc-step" v-click>
    <small>Nov 13 · Kotlin</small><b>A reviewer agent</b><span>proposal P-06 · <em>model wrong</em> → model fixed</span>
  </div>
  <div class="rc-step" v-click>
    <small>Nov 15-16</small><b>Formal verification</b><span>found it again, independently · plus 19 static errors</span>
  </div>
  <div class="rc-step code" v-click>
    <small>Dec 1 · Quarkus</small><b>An implementer</b><span>model already right · <em>code wrong</em> → a test that stays</span>
  </div>
</div>

<div v-click class="rc-class">
  <span><b>Model wrong</b> → change the model, new baseline</span>
  <span><b>Code wrong</b> → a regression example tied to the concept</span>
  <span><b>Model ambiguous</b> → a proposal</span>
</div>

<!-- The best story of the ledger. Same bug, three finders, two different causes. Every bug should leave something behind: a new example, a new invariant for verification, or an annotation in the model. The system learns and the Markdown does not grow. -->

<style>
.rc-lead { font-size: 24px !important; font-weight: 700; color: #31394d; margin: -8px 0 16px !important; text-align: center; }
.rc { display: flex; gap: 16px; }
.rc-step { flex: 1; display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-top: 6px solid #f7a81b; border-radius: 6px; }
.rc-step.code { border-top-color: #3fb27f; }
.rc-step small { font-size: 14px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; }
.rc-step b { font-size: 22px; color: #31394d; }
.rc-step span { font-size: 16px; color: #31394d; }
.rc-step em { color: #d98f0a; font-style: normal; font-weight: 700; }
.rc-class { display: flex; flex-direction: column; gap: 6px; margin-top: 26px; font-size: 20px; color: #31394d; }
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
title: 'Did we already have one?'
---

<div class="vq-wip">WIP · pending research</div>

<p class="vq-lead">ZenWave SDD skills <code>zenwave-test-data</code> + <code>zenwave-test-scenarios</code> vs the Verification Contract</p>

<table class="vq">
<thead><tr><th>Verification Contract asks for</th><th>What we already had</th><th></th></tr></thead>
<tbody>
<tr><td>Falsifiable guarantees per requirement</td><td>?</td><td class="st">?</td></tr>
<tr><td>Approved by a human</td><td>?</td><td class="st">?</td></tr>
<tr><td>Techniques and evidence per guarantee</td><td>?</td><td class="st">?</td></tr>
<tr><td>Known initial state (given)</td><td>?</td><td class="st">?</td></tr>
<tr><td>Oracle independent of the implementation (then)</td><td>?</td><td class="st">?</td></tr>
<tr><td>Invariants, forbidden and stateful scenarios</td><td>?</td><td class="st">?</td></tr>
</tbody>
</table>

<p class="vq-foot">? scenario chains · ? % of model outcomes covered · ~2.9k tokens</p>

<!-- Placeholder: filled with the results of the research on the scenario matrix (test-data-spec / data.sql header, built with zenwave-test-scenarios) vs Sion and April's Verification Contract. Status column: ✓ / ◐ / ✗. -->

<style>
.vq-wip { position: absolute; top: 14px; right: 24px; padding: 2px 10px; border: 2px dashed #e5484d; border-radius: 6px; color: #e5484d; font-size: 13px; font-weight: 700; background: #fff5f5; z-index: 10; }
.vq-lead { font-size: 20px !important; color: #31394d; margin: -14px 0 12px !important; }
.vq { width: 92%; margin: 0 auto; border-collapse: collapse; font-size: 17px; }
.vq th, .vq td { padding: 6px 12px !important; border-bottom: 1px solid #e2e8f0; text-align: left; color: #31394d; }
.vq thead th { font-size: 14px; color: #6b7785; }
.vq td:first-child { font-weight: 700; width: 45%; }
.vq td.st { text-align: center; font-size: 20px; width: 40px; }
.vq-foot { margin-top: 16px !important; text-align: center; font-size: 16px; color: #6b7785; }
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
title: 'Keeping entropy low'
---

<h1 style="font-size:64px !important;text-align:center">Keeping entropy low</h1>

<!-- Pillar 4. It came out of the data. -->

---
layout: default
title: 'Slop architecture'
---

<div class="sl">
  <p class="sl-q" v-click>Agents don't write <s>slop code</s> anymore.</p>
  <p class="sl-a" v-click>They write <span>slop architecture</span>.</p>
  <ul class="sl-l">
    <li v-click>They copy the patterns they find in the code, good or bad</li>
    <li v-click>Six modules, six ways to publish an event</li>
    <li v-click>Entropy grows with speed</li>
  </ul>
</div>

<!-- What resonated in the community during these weeks: agent code quality is now good; architecture consistency is not. An agent imitates what it sees: one bad pattern becomes ten. Without discipline, the cheaper the code, the faster the entropy. -->

<style>
.sl { margin-top: 10px; }
.sl-q { font-size: 40px !important; font-weight: 700; color: #6b7785; margin: 0 !important; }
.sl-a { font-size: 46px !important; font-weight: 700; color: #31394d; margin: 6px 0 26px !important; }
.sl-a span { color: #9b6bd6; }
.sl-l { list-style: none; margin: 0; padding: 0; }
.sl-l li { font-size: 26px !important; margin: 0.4em 0 !important; color: #31394d; }
.sl-l li::before { content: "▸"; margin-right: 0.5em; color: #9b6bd6; }
</style>

---
layout: default
title: 'A deterministic generator is more than speed'
---

<ul class="ms2">
  <li v-click><ph-scroll-bold class="ic" /><b>Executable ADRs</b>: decisions you don't write down and don't hope people follow</li>
  <li v-click><ph-stack-bold class="ic" /><b>One way to do each thing</b>: the same pattern in every module, every time</li>
  <li v-click><ph-arrows-clockwise-bold class="ic" /><b>Model and code in sync</b>: change the model, regenerate</li>
  <li v-click><ph-eye-bold class="ic" /><b>Less to review</b>: generated and untouched needs no review</li>
  <li v-click><ph-target-bold class="ic" /><b>Agents spend their budget on the last mile</b>, not on scaffolding</li>
</ul>

<p v-click class="ms2-foot">…and yes, it is also fast and costs no tokens.</p>

<!-- Speed and tokens are the least of it. The generator fixed library choices, layers, module boundaries, transactional events between modules, test structure: none of it needed an ADR because the code already said it. -->

<style>
.ms2 { list-style: none; margin: 6px 0 0; padding: 0; }
.ms2 li { font-size: 25px !important; margin: 0.5em 0 !important; color: #31394d; }
.ms2 .ic { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; vertical-align: -0.2em; color: #9b6bd6; }
.ms2-foot { margin-top: 20px !important; font-size: 20px; color: #6b7785; text-align: center; }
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
layout: two-columns
title: 'Template sets: your own generator'
---

::left::

<div class="bn old">
<small>Before</small>

- Java classes: extend the generator
- Templates inside a JAR, on the classpath
- Build and package to try a change
- Needs a Java toolkit

</div>

::right::

<div class="bn new" v-click>
<small>Now</small>

- Plain text files: a manifest, Handlebars templates, helpers in JavaScript
- In any folder, a ZIP, or over HTTP
- No compiling the generator
- `zw` via JBang is all you install

</div>

<!-- ZenWave SDK 2.11 template sets, run by ZdlProjectPlugin: templates=<folder>#<section>. The helpers moved from Java to JavaScript run by an interpreter. Point the CLI at a folder or a URL and generate. -->

<style>
.bn { padding: 14px 20px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-top: 8px solid #9aa5b1; border-radius: 6px; min-height: 300px; }
.bn.new { border-top-color: #9b6bd6; }
.bn small { display: block; font-size: 16px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; margin-bottom: 6px; }
.bn li { font-size: 21px !important; margin: 0.45em 0 !important; }
</style>

---
layout: default
title: 'A template set'
class: code-xs
---

<div class="an">
<div>

```yaml
# zenwave-templates.yml
name: backend-quarkus
requires:
  zenwave-sdk: '>=2.11'
generators:
  backend-quarkus:
    plugin: io.zenwave360.sdk.plugins.ZdlProjectPlugin
    helpers:
      - zdl
      - naming
      - helpers/backend.js
      - helpers/quarkus.js
    options:
      persistence: { type: string, default: jpa }
      useJMolecules: { type: boolean, default: false }
```

</div>
<div>

```bash
# generate a project from the models
zw -p ZdlProjectPlugin \
   zdlFile=zenwave-model.zdl \
   "templates=./quarkus#backend-quarkus"
```

<ul class="an-l">
  <li><code>zenwave-templates.yml</code> · the manifest</li>
  <li><code>templates/</code> · Handlebars</li>
  <li><code>helpers/*.js</code> · logic in JavaScript</li>
  <li><code>ARCHITECTURE.md</code> · the decisions, in prose</li>
</ul>

</div>
</div>

<!-- Real manifest from zenwave-sdk-template-examples/template-sets/quarkus. The ARCHITECTURE.md records the decisions the templates apply: the template set is the executable ADR, the Markdown only explains it. -->

<style>
.an { display: grid; grid-template-columns: 1.1fr 1fr; gap: 24px; margin-top: -6px; }
.an-l { list-style: none; margin: 14px 0 0; padding: 0; }
.an-l li { font-size: 17px !important; margin: 0.4em 0 !important; color: #31394d; }
</style>

---
layout: default
title: 'Your templates in an afternoon'
---

<div class="lp">
  <div class="lp-box ref"><small>you</small><b>A reference project</b><span>the code your team considers well done</span></div>
  <span class="lp-arr">→</span>
  <div class="lp-box ag"><small>agent</small><b>Extract templates</b><span>manifest, Handlebars, JS helpers</span></div>
  <span class="lp-arr">→</span>
  <div class="lp-box ag"><small>agent</small><b>Generate a sample</b><span>from a ZDL model</span></div>
  <span class="lp-arr">→</span>
  <div class="lp-box or"><small>oracle</small><b>Compile and test it</b><span>with the stack's own build</span></div>
</div>
<div class="lp-back">↺ fix the templates, regenerate · no generator build in the loop</div>

<p v-click class="lp-q">Quarkus: two afternoons. Grok did the first half; three weeks later, Claude Code finished it.<br/>It generates the whole Arcadia modulith.</p>

<!-- The loop is fast because nothing in it builds the generator: the agent edits text files, generates a sample project and compiles it with Maven, npm, whatever the stack uses. That compilation is the feedback. Recipe in zenwave-sdk-template-examples/NEW-EXAMPLE.md: reference app, extract the templates, verify the generator. -->

<style>
.lp { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.lp-arr { font-size: 28px; color: #31394d; }
.lp-box { flex: 1; padding: 10px 12px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-top: 6px solid #31394d; border-radius: 6px; }
.lp-box small { display: block; font-size: 12px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; }
.lp-box b { display: block; font-size: 18px; color: #31394d; }
.lp-box span { display: block; font-size: 14px; color: #6b7785; }
.lp-box.ref { border-top-color: #00abc5; } .lp-box.ag { border-top-color: #9b6bd6; } .lp-box.or { border-top-color: #3fb27f; }
.lp-back { margin: 12px 0 0 auto; width: 72%; text-align: center; font-size: 17px; color: #3fb27f; font-weight: 700; border-top: 2px dashed #3fb27f; padding-top: 6px; }
.lp-q { margin-top: 30px !important; font-size: 23px; font-weight: 700; text-align: center; color: #31394d; line-height: 1.4 !important; }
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
layout: default
title: "Haven't we tried this before?"
---

<table class="mda">
<thead><tr><th class="old">MDA (OMG, 2001)</th><th class="now">Here</th></tr></thead>
<tbody>
<tr><td>UML, often in heavy graphical tools</td><td>Text: diff, PR, Git</td></tr>
<tr><td>Platform-independent model, transformed step by step into code</td><td>Model to code, with templates you can read and change</td></tr>
<tr><td>Ambition to model almost everything</td><td>Only structure and flow; logic stays in code</td></tr>
<tr v-click class="new"><td>What was not generated, you wrote by hand</td><td>An agent writes it, with the model as context</td></tr>
</tbody>
</table>

<p class="mda-foot">Textual DSLs got there first on the first three: Xtext, JHipster JDL.</p>

<!-- 60-90 seconds, then move on. Script: "Some of you are thinking: this is MDA. And yes, the idea underneath is the same: the model as the source. MDA promised to generate the whole system, and what did not fit in the model became the problem. I don't try to put everything in the model. The generator lays down the structure, and what is missing is written by an agent that reads the same model. Twenty years ago that piece did not exist."
Acknowledge the debt; ZDL syntax comes from JHipster JDL. Avoid: "MDA failed" (model-driven is alive in automotive/embedded; say "it never became the usual way to build enterprise software"), and "this is not MDA" (defensive, arguable). Prepared answer to "what happens when the model changes and you already touched the code?": in arm A, ~10% of the final production lines came from later regenerations, with the project already running. -->

<style>
.mda { width: 92%; margin: 6px auto 0; border-collapse: collapse; font-size: 19px; }
.mda th, .mda td { padding: 9px 14px !important; border-bottom: 1px solid #e2e8f0; text-align: left; color: #31394d; width: 50%; }
.mda thead th { font-size: 18px; font-weight: 700; }
.mda thead th.old { color: #6b7785; }
.mda thead th.now { color: #00abc5; }
.mda td:first-child { color: #6b7785; }
.mda tr.new td { font-weight: 700; background: #fff8e8; border-bottom: none; }
.mda tr.new td:first-child { border-left: 6px solid #f7a81b; }
.mda tr.new td:last-child { color: #31394d; }
.mda-foot { margin-top: 18px !important; text-align: center; font-size: 15px; color: #6b7785; }
</style>

---
layout: section
title: 'Self-contained systems'
---

<h1 style="font-size:64px !important;text-align:center">Self-contained systems</h1>

<!-- The model reaches the UI. -->

---
layout: two-columns
title: 'The model describes the stable parts of a UI'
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
.sm li { font-size: 18px !important; margin: 0.25em 0 !important; }
</style>

---
layout: two-columns
title: 'Every outcome has a screen'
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
.oc { font-size: 18px; color: #31394d; }
.oc-h { display: block; font-size: 19px; margin: 4px 0 6px; }
.oc ul { margin: 0 0 16px !important; }
.oc li { font-size: 18px !important; margin: 0.25em 0 !important; }
.oc code { font-size: 16px; }
</style>

---
layout: default
title: 'Why self-contained systems'
---

<div class="wy">
<div class="wy-col">
  <small>Front end and back end split by OpenAPI</small>
  <ul>
    <li>Two repos, two teams, often two languages</li>
    <li>The UI would need OpenAPI <b>and</b> the ZDL, merged</li>
    <li>A layer of complexity we have not taken on</li>
  </ul>
</div>
<div class="wy-col scs" v-click>
  <small>One self-contained system per bounded context</small>
  <ul>
    <li>UI rendered on the server, same stack as the back end</li>
    <li>The ZDL alone describes all of it</li>
    <li>One language, one repo: an agent builds a vertical slice without jumping stacks</li>
  </ul>
</div>
</div>

<!-- scs-architecture.org. For agents, a self-contained system is a smaller, coherent context. This is not for complex products where front and back are separate products behind an API: merging the OpenAPI with the ZDL is a different problem. -->

<style>
.wy { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 6px; }
.wy-col { padding: 14px 18px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-top: 8px solid #9aa5b1; border-radius: 6px; }
.wy-col.scs { border-top-color: #00abc5; }
.wy-col small { display: block; font-size: 16px; color: #6b7785; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 8px; }
.wy-col li { font-size: 21px !important; margin: 0.45em 0 !important; }
</style>

---
layout: two-columns
title: 'Same model, two UIs'
---

::left::

<Shot src="/showcase-springmvc-jte-subscriptions.png" todo="Screenshot: showcase/springmvc-jte-subscriptions (Spring MVC + jte + htmx)" h="330px" />

<p class="sc-cap">Spring MVC · jte · htmx</p>

::right::

<Shot src="/showcase-node-ssr-htmx-subscriptions.png" todo="Screenshot: showcase/node-ssr-htmx-subscriptions (Node + TSX + htmx + daisyUI)" h="330px" />

<p class="sc-cap">Node · server-rendered TSX · htmx · daisyUI</p>

<!-- Same subscriptions ZDL, two template sets. Both generated projects are kept in git in zenwave-sdk-template-examples/showcase, with one commit for the archetype and one for the generated code. -->

<style>
.sc-cap { text-align: center; font-size: 18px !important; color: #6b7785; margin-top: 6px !important; }
</style>

---
layout: default
title: 'Markdown ADRs or executable ADRs?'
---

<div class="aq">
<div class="aq-col md">
  <small>Markdown ADRs</small>
  <b>Write them, and hope</b>
  <span>agents and people follow them · reviewers check them · they drift</span>
</div>
<div class="aq-col ex" v-click>
  <small>Executable ADRs</small>
  <b>A reference project + a template set</b>
  <span>applied the same way every time · change the template, regenerate</span>
</div>
</div>

<div v-click class="aq-xp">
  <b>Next experiment · models only</b>
  <span>A · models + generator (done) &nbsp;·&nbsp; B · models + Markdown ADRs &nbsp;·&nbsp; C · models + a template set built by an agent</span>
  <span>Same models, same tests: how many decisions had to be written, and how much entropy without them?</span>
</div>

<!-- Open question for the room. First step of the experiment: extract every decision the archetype and the generator took that nobody wrote down. If the catalog is ready by Thursday, quote its size here. -->

<style>
.aq { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 0; }
.aq-col { display: flex; flex-direction: column; gap: 6px; padding: 14px 18px; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); border-top: 8px solid #9aa5b1; border-radius: 6px; }
.aq-col.ex { border-top-color: #9b6bd6; }
.aq-col small { font-size: 15px; color: #6b7785; text-transform: uppercase; letter-spacing: .05em; }
.aq-col b { font-size: 26px; color: #31394d; }
.aq-col span { font-size: 18px; color: #31394d; }
.aq-xp { display: flex; flex-direction: column; gap: 6px; margin-top: 26px; padding: 12px 16px; border-left: 6px solid #f7a81b; background: #fff; box-shadow: 0 4px 14px rgba(49,57,77,.18); }
.aq-xp b { font-size: 20px; color: #31394d; }
.aq-xp span { font-size: 17px; color: #31394d; }
</style>

---
layout: section
title: ''
---

<h1 style="font-size:64px !important;text-align:center">Extra Ball</h1>

<!-- Extra balls: architecture manifest, EventCatalog, Terraform. Only if there is time; here for whoever opens the slides. -->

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
