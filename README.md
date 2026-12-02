<div align="center">

<img src="./assets/cards/hero.svg" width="100%" alt="Geethu Dino — Hey, I'm building local-first software" />

<a href="https://github.com/pgboyahpgr-commits?tab=repositories"><img src="https://img.shields.io/badge/12_public_repos-111827?style=for-the-badge&logo=github&logoColor=white" alt="Repositories" /></a>
<img src="https://img.shields.io/badge/local--first-8b5cf6?style=for-the-badge" alt="Local-first" />
<img src="https://img.shields.io/badge/self--hostable-06b6d4?style=for-the-badge" alt="Self-hostable" />
<img src="https://img.shields.io/badge/open_source-22c55e?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="Open source" />

<br/><br/>

<sub><i>Everything here runs on your machine. No servers, no subscriptions, no uploads.</i></sub>

</div>

<br/>

## 🚧 Currently building

<!-- NOW:START -->
<p align="center">
  <a href="https://github.com/pgboyahpgr-commits/heychats"><img src="./assets/cards/latest.svg" width="100%" alt="heychats — A modern chat app for Android - clean design, fast messaging and local-first storage." /></a>
</p>

<p align="center">
  <sub>Also in motion</sub>
</p>

<p align="center">
  <a href="https://github.com/pgboyahpgr-commits/sagaflow"><img src="./assets/cards/next-1.svg" width="32%" alt="sagaflow · 2 weeks ago" /></a>
  <a href="https://github.com/pgboyahpgr-commits/heyvoices"><img src="./assets/cards/next-2.svg" width="32%" alt="heyvoices · 1 month ago" /></a>
  <a href="https://github.com/pgboyahpgr-commits/puddiesgenies"><img src="./assets/cards/next-3.svg" width="32%" alt="puddiesgenies · 1 month ago" /></a>
</p>

<sub>Rebuilt from the newest commits — the newest project up top, the next three below. README-only commits are ignored, so this always reflects real code work.</sub>
<!-- NOW:END -->

---

<table>
<tr>
<td width="50%" valign="top">

### The short version

I'm a solo developer who ships **complete, working tools** — not tutorials or weekend demos.

My work clusters around one belief: **software should run on your hardware and keep your data there.** Voice cloning, music streaming, file transfer, workflow engines — all of it can be local, and I build it that way deliberately.

</td>
<td width="50%" valign="top">

### What I'm building now

**🎙️ heyvoices** — clone any voice from seconds of audio, generate speech in 25+ languages, entirely offline.

**⚙️ sagaflow** — a self-hostable saga engine with compensation, so multi-step automations never half-fail.

Both are the kinds of problems that normally require a cloud bill.

</td>
</tr>
</table>

---

## 🎙️ heyvoices

**A fully-local AI voice studio.** Clone a voice from a few seconds of audio or video, generate speech in 25+ languages, or design a voice that has never existed. Everything runs on your machine — models, audio, history.

<table>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/Electron-47848F?style=flat-square&logo=electron&logoColor=white" alt="Electron" />
<img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
<img src="https://img.shields.io/badge/MIT-111827?style=flat-square" alt="MIT" />

**Why it's interesting:** voice cloning normally means uploading your voice to someone else's server. That's a permanent, irrevocable leak of a biometric. Here the model weights, the reference audio and the generated output never leave the disk.

</td>
<td width="50%" valign="top" align="center">

<img src="./assets/shots/heyvoices-icon.png" width="132" alt="heyvoices icon" />

**[→ Explore heyvoices](https://github.com/pgboyahpgr-commits/heyvoices)**

</td>
</tr>
</table>

---

## ⚙️ sagaflow

**A distributed workflow engine you can host yourself.** Multi-tenant projects, pluggable storage, automatic compensation (rollbacks), live SSE streaming, and a React operator console.

<p align="center">
  <img src="./assets/shots/sagaflow-home.png" width="880" alt="SagaFlow dashboard showing projects, workflow templates and execution history" />
</p>

<table>
<tr>
<td width="50%" valign="top">

**The problem it solves:** a workflow that touches five services will fail on the third one. Naive retries leave data half-written. SagaFlow records every step and runs the *compensating* action backwards, so a failure returns the system to a consistent state.

</td>
<td width="50%" valign="top">

**What's in the box**

- ✅ Tenant isolation — each project has its own DB, secrets and history
- ✅ Visual builder + JSON authoring
- ✅ AI copilot that drafts sagas from a description
- ✅ SSE streaming with automatic fallback to polling
- ✅ Templates for Slack, Email, DB, HTTP and approvals

</td>
</tr>
</table>

<p align="center">
  <a href="https://sagaflow.vercel.app"><img src="https://img.shields.io/badge/%E2%96%B6_Try_the_live_demo-22c55e?style=for-the-badge" alt="Live demo" /></a>
  <a href="https://github.com/pgboyahpgr-commits/sagaflow"><img src="https://img.shields.io/badge/Read_the_source-111827?style=for-the-badge&logo=github&logoColor=white" alt="Source" /></a>
</p>

---

## 📖 skilly

**Webtoons, serialised fiction and narrated stories** — with a monetisation model that doesn't interrupt reading. Guest access, optional accounts, non-blocking ads.

<table>
<tr>
<td width="33%" align="center"><img src="./assets/shots/skilly-discover.png" width="220" alt="Skilly discovery screen" /><br/><sub><b>Discover</b></sub></td>
<td width="33%" align="center"><img src="./assets/shots/skilly-reader.png" width="220" alt="Skilly story reader" /><br/><sub><b>Read</b></sub></td>
<td width="33%" align="center"><img src="./assets/shots/skilly-comic.png" width="220" alt="Skilly comic reader" /><br/><sub><b>Comics</b></sub></td>
</tr>
</table>

<p align="center">
  <a href="https://pgboyahpgr-commits.github.io/skilly/"><img src="https://img.shields.io/badge/%E2%96%B6_Visit_the_site-06b6d4?style=for-the-badge" alt="Visit site" /></a>
</p>

---

## 🗂️ Everything else

<table>
<tr>
<td width="50%" valign="top">

#### 🎵 [heysongershtg](https://github.com/pgboyahpgr-commits/heysongershtg) · ⭐ 3
Free open-source music streaming for Android & Windows. Stream anything, download for offline, no ads — a Spotify alternative in Flutter.
<br/>`Flutter` `Dart` `Android` `Windows`

</td>
<td width="50%" valign="top">

#### 🌐 [HeyBrowser](https://github.com/pgboyahpgr-commits/HeyBrowser)
A lightweight cross-platform browser, built for speed on modest hardware.
<br/>`Dart` `Flutter`

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### 👥 [codeshare-platform](https://github.com/pgboyahpgr-commits/codeshare-platform)
Paste code, get a shareable link that expires. Monaco editor, Next.js frontend, FastAPI backend.
<br/>`TypeScript` `Next.js` `FastAPI`
**[▶ Demo](https://codeshares-swart.vercel.app)**

</td>
<td width="50%" valign="top">

#### 🔍 [siteaudit](https://github.com/pgboyahpgr-commits/siteaudit)
Audit any site's performance, SEO and security posture, with actionable reports.
<br/>`JavaScript`
**[▶ Demo](https://siteaudit-six.vercel.app/)**

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### 🧠 [qlues](https://github.com/pgboyahpgr-commits/qlues)
An AI-powered IDE that runs entirely in the browser.
<br/>`AI` `Web IDE`

</td>
<td width="50%" valign="top">

#### 💬 [chatslovelys](https://github.com/pgboyahpgr-commits/chatslovelys)
The signalling relay behind a private P2P messenger — coordinates peers, never sees messages.
<br/>`Node.js` `Socket.IO` `WebRTC`

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### 🍽️ [puddiesgenies](https://github.com/pgboyahpgr-commits/puddiesgenies)
Digital menu for restaurants — mobile-first and easy to update.
<br/>`PHP`
**[▶ Live](https://puddisgenies.ct.ws/?i=1)**

</td>
<td width="50%" valign="top">

#### 🔌 [ytapis](https://github.com/pgboyahpgr-commits/ytapis)
YouTube API tooling and helpers.
<br/>`API` `MIT`

</td>
</tr>
</table>

---

## 🧰 Toolbox

<p align="center">
  <img src="https://skillicons.dev/icons?i=ts,js,python,dart,php,react,nodejs,electron,fastapi,docker,sqlite,tailwind,git,linux,nextjs,flutter&perline=8" alt="Technology stack" />
</p>

<table>
<tr>
<td width="50%" valign="top">

**Languages** · TypeScript, JavaScript, Python, Dart, Kotlin, PHP, Rust

</td>
<td width="50%" valign="top">

**Tools** · React, Next.js, Electron, FastAPI, Node, SQLite, Docker, Flutter

</td>
</tr>
</table>

---

## 📊 The numbers

<p align="center">
  <img src="./assets/cards/stats.svg" width="470" alt="GitHub statistics" />
  <img src="./assets/cards/langs.svg" width="470" alt="Most used languages" />
</p>

<p align="center">
  <img src="./assets/cards/heatmap.svg" width="100%" alt="Contribution heatmap" />
</p>

<p align="center">
  <img src="./assets/cards/streak.svg" width="380" alt="Contribution streak" />
</p>

<details>
<summary><b>How these cards work</b></summary>

<br/>

Every card above is an **animated SVG committed to this repository** — the hero, the stats, the language bars, the heatmap and the streak. Nothing is fetched from a third-party stats service at render time.

That means they can't break because someone else's free tier ran out, and they can't be rate-limited on a popular profile. The numbers are regenerated by [`scripts/build-cards.mjs`](scripts/build-cards.mjs) from live GitHub API data.

</details>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:06b6d4,50:8b5cf6,100:6366f1&height=110&section=footer" width="100%" alt="" />

<sub><b>Local-first. Self-hostable. Open by default.</b></sub>

<br/><br/>

<sub>Built with too much coffee and a firm belief that your data should stay on your device.</sub>

</div>
