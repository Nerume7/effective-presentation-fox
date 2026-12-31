<div align="center">

<img src="public/og-banner.png" alt="Effective Presentation Skills — Smart Revision Platform Banner" width="100%" />

# 🦊 Effective Presentation Skills — Smart Revision Platform
### مهارات العرض الفعال · المراجعة الذكية

Interactive exam preparation platform for Effective Presentation Skills — covering Speaking, Writing, Reading, Dialogue/Interviews, and Remote Presentations with a 50-mark Final Exam Simulator.

<p>
  <a href="https://effective-presentation-fox.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-Launch_App-f97316?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/PWA-Offline_Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA" />
  <img src="https://img.shields.io/badge/Node.js-Local_Server-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-All_Rights_Reserved-B91C1C?style=for-the-badge" alt="All Rights Reserved" />
  </a>
</p>

<p>
  <a href="#-the-idea--overview">The Idea</a> •
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-curriculum--content-metrics">Curriculum</a> •
  <a href="#-tech-stack--how-it-was-built">How It Was Built</a> •
  <a href="#-how-to-use--run-locally">Usage</a> •
  <a href="#-copyright--intellectual-property">Copyright</a>
</p>

</div>

---

## 💡 The Idea & Overview

Transforms the Effective Presentation Skills syllabus into a focused, high-retention interactive study system. Strictly scoped to the actual examinable material (excluding cancelled slides/lectures), it combines structured teach cards, matching pairs, scenario comparison labs, model essays, and a 50-mark final exam simulator.

> **فكرة المشروع (بالعربية):**  
> منصة تفاعلية مجانية لمادة «مهارات العرض الفعال» تركّز بدقة على المقرر الفعلي (المحاضرات 3 إلى 7 مع استبعاد الأجزاء الملغية تلقائيًا)، وتقدّم المسار التفاعلي، فصول الشرح الخمسة، مختبر المقارنات، بنك المقالي، ومحاكي الامتحان النهائي المطابق لمواصفات الـ 50 درجة.

- **Mascot Identity:** 🦊 **Smart Fox (الثعلب البرتقالي)**
- **Visual Theme:** Warm Amber Fox Orange & Rich Espresso Charcoal — energetic, sharp visual hierarchy
- **Access Model:** 100% Free & Open-Access Web App for Students (Hosted on Vercel)

---

## 📸 Screenshots

<div align="center">

### Desktop Learning Path & Interactive Study Screen
<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/desktop.png" alt="Desktop Dashboard" width="100%" /><br/>
      <sub><b>Desktop Learning Path & Tools Dashboard (1280×800)</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/lesson.png" alt="Interactive Lesson View" width="100%" /><br/>
      <sub><b>Interactive Study Cards & Self-Test Mode (1280×800)</b></sub>
    </td>
  </tr>
</table>

### Mobile-First PWA Experience
<img src="docs/screenshots/mobile.png" alt="Mobile Responsive View" width="300" /><br/>
<sub><b>Responsive Mobile Web App & Installable PWA (390×844)</b></sub>

</div>

---

## ✨ Key Features

- **Exact Syllabus Scoping:** Explicitly highlights examinable lectures (3–7) and prevents wasted time on excluded material.
- **5 Full Study Chapters (`فصول الشرح الـ 5`):** Quick-review chapter summaries accessible anytime outside the lesson path.
- **Comparison & Traps Lab (`تطبيق المقارنات`):** 15 applied scenarios contrasting similar communication concepts.
- **Essay Bank (`بنك المقالي`):** 10 exam-ready essays with bulleted model answers designed for full marks.
- **50-Mark Final Exam Simulator:** Mirrors the real exam structure (20 True/False + 20 MCQ + Essay selection).
- **Self-Test Toggle & XP Progression:** Instant visual mastery feedback with local progress persistence.
- **Gamified Progression & Micro-Interactions:** XP tracking, lesson completion paths, streak indicators, Web Audio feedback cues, and HTML5 Canvas celebrations.
- **Installable Offline-Ready PWA:** Includes `manifest.json`, Service Worker (`sw.js`), and custom mobile icons so students can install it on Android & iOS like a native app.
- **Dark & Light Themes:** Eye-friendly dark mode by default with instant light-mode switching and zero layout shift.

---

## 📚 Curriculum & Content Metrics

### Content Coverage
| Metric | Details |
| :--- | :--- |
| **5 Units** | 10 focused lessons covering Lectures 3–7 |
| **50 Matching Pairs** | Term-to-definition & speaker-category matching |
| **60 Objective Questions** | MCQ & True/False bank with diagnostic explanations |
| **40 Applied Drills** | Practical scenario & presentation-skill drills |
| **15 Compare Lab Scenarios** | High-precision distinction drills for tricky exam traps |
| **10 Essay Models + 5 Study Chapters** | Full narrative study chapters + 7 Exam Radar alerts |

### Units Breakdown
| Unit | Title | Scope | Key Topics Covered |
| :---: | :--- | :---: | :--- |
| **Unit 1** | مهارات التحدث والإلقاء | 2 Lessons | Speaking fundamentals, speaker categories, voice & stage presence |
| **Unit 2** | مهارات الكتابة الفعالة | 2 Lessons | Effective professional writing principles, clarity & audience adaptation |
| **Unit 3** | مهارات القراءة الفعالة | 2 Lessons | Active reading strategies, speed vs. comprehension & note synthesis |
| **Unit 4** | مهارات الحوار والمقابلات | 2 Lessons | Dialogue management, persuasive listening & structured interviews |
| **Unit 5** | التقديم عن بُعد ومهارات بيئة العمل | 2 Lessons | Virtual presentation mastery, online engagement & workplace communication |

---

## 🛠️ Tech Stack & How It Was Built

This project was intentionally engineered with **zero frontend frameworks and zero npm runtime dependencies** to achieve instant load times, effortless offline caching, and smooth 60fps mobile performance even on low-end student devices.

| Layer | Technology | Role in Architecture |
| :--- | :--- | :--- |
| **Markup & Semantics** | `HTML5` (RTL-native) | Accessible single-page app shell, Open Graph metadata, and PWA hooks |
| **Design System** | `CSS3` (Custom Properties, Grid, Flexbox) | Mascot-driven color palette, responsive mobile/desktop layouts, dark/light themes |
| **Application Engine** | `Vanilla JavaScript (ES6+)` | Client-side router, interactive study engine, matching games, quiz grading & exam simulator |
| **Content Layer** | Structured `data.js` Schema | Clean separation of curriculum content from UI logic for rapid authoring & maintenance |
| **Offline & Installability** | `Service Worker` + `Web App Manifest` | App-shell caching, offline revision support, and native-like home screen installation |
| **Feedback & Polish** | `HTML5 Canvas` + `Web Audio API` | Lightweight celebration confetti and crisp interactive sound effects |
| **Local Dev & LAN Sync** | `Node.js` (Built-in `http`, `fs`, `os`) | Zero-dependency static server with automatic LAN IP discovery for phone testing |
| **Production Hosting** | `Vercel` Edge Network | Global CDN delivery with HTTPS and clean routing (`vercel.json`) |

### Architectural Workflow (How It Was Made)
1. **Curriculum Extraction & Structuring:** Course textbooks, lecture slides, and exam specifications were analyzed, verified, and distilled into concise, high-retention study cards, matching pairs, objective banks, applied labs, and model essays inside `public/data.js`.
2. **Mascot-Driven UI System:** Designed a custom vector SVG mascot (`public/favicon.svg`) and derived the entire CSS token palette (surfaces, accents, borders, and states) around it.
3. **Interactive Learning Engine:** Built a modular SPA state engine in `public/app.js` supporting active recall hiding, shuffled matching pairs, instant-explanation quizzes, specialized course labs, and a realistic exam simulator.
4. **Mobile QA & PWA Packaging:** Optimized touch targets, typography sizing, and viewport behavior for mobile phones, packaged with a Service Worker (`public/sw.js`) and deployed to Vercel.

### Project Structure

```text
effective-presentation-fox/
├── public/
│   ├── index.html            # Main RTL HTML5 entry point & SEO / Open Graph metadata
│   ├── styles.css            # Complete mascot-themed design system (Dark & Light modes)
│   ├── app.js                # Interactive SPA engine, labs, quizzes & exam simulator
│   ├── data.js               # Structured curriculum, study cards, drills & question banks
│   ├── pwa.js                # PWA installation prompt & lifecycle controller
│   ├── sw.js                 # Service Worker for offline caching
│   ├── manifest.json         # Web App Manifest for Android / iOS installation
│   ├── favicon.svg           # Custom vector mascot artwork
│   └── og-banner.*           # Social share preview banner & PWA icons
├── docs/
│   └── screenshots/          # Live desktop, lesson & mobile UI captures
├── server.js                 # Zero-dependency Node.js local & LAN server
├── start.bat                 # One-click Windows local launcher
├── vercel.json               # Vercel static deployment configuration
├── LICENSE                   # Proprietary All-Rights-Reserved License
└── README.md                 # Project documentation
```

---

## 🚀 How to Use & Run Locally

### Option 1 — Instant Online Access (Recommended)
Open the live platform directly from any phone, tablet, or computer:

👉 **[https://effective-presentation-fox.vercel.app/](https://effective-presentation-fox.vercel.app/)**

> **Tip:** On mobile browsers (Chrome / Safari), tap **"Add to Home Screen"** to install the platform as a standalone app.

### Option 2 — Run Locally (Requires Node.js 18+)
No `npm install` is required — the local server uses only built-in Node.js modules:

```bash
# 1. Start the local server (after obtaining authorized access)
node server.js

# 2. Open in your browser
# http://localhost:3000
```

   *(On Windows, you can also simply double-click `start.bat` to launch the server automatically.)*

---

## 🌐 Smart Revision Suite — All 6 Free Core Platforms

This repository is part of a **6-course interactive university study ecosystem** designed and built by **[@Nerume7](https://github.com/Nerume7)**:

| Mascot | Course Platform | Live App | Repository |
| :---: | :--- | :---: | :---: |
| 🦎 | **Arabic Language Level 1** (اللغة العربية · مستوى 1) | [Live Demo](https://arabic1-chameleon.vercel.app/) | [arabic1-chameleon](https://github.com/Nerume7/arabic1-chameleon) |
| 🐰 | **Communication in Education 2** (اللغة الإنجليزية 2) | [Live Demo](https://educomm2-bunny.vercel.app/) | [educomm2-bunny](https://github.com/Nerume7/educomm2-bunny) |
| 🦊 | **Effective Presentation Skills** (مهارات العرض الفعال) | [Live Demo](https://effective-presentation-fox.vercel.app/) | [effective-presentation-fox](https://github.com/Nerume7/effective-presentation-fox) |
| 🐧 | **Introduction to Advertising** (مدخل إلى الإعلان) | [Live Demo](https://intro-advertising-penguin.vercel.app/) | [intro-advertising-penguin](https://github.com/Nerume7/intro-advertising-penguin) |
| 🦝 | **Introduction to Journalism** (مدخل إلى الصحافة) | [Live Demo](https://intro-journalism-raccoon.vercel.app/) | [intro-journalism-raccoon](https://github.com/Nerume7/intro-journalism-raccoon) |
| 🦉 | **Introduction to Mass Media** (مقدمة في وسائل الإعلام) | [Live Demo](https://mass-media-owl.vercel.app/) | [mass-media-owl](https://github.com/Nerume7/mass-media-owl) |

---

## 🔒 Copyright & Intellectual Property

> **© 2026 Amir Ahmed Owais Qasim ([@Nerume7](https://github.com/Nerume7)). All Rights Reserved.**

This project is published on GitHub **strictly for portfolio showcase and code viewing purposes**. It is **NOT** open-source software.

- ❌ **Unauthorized copying, cloning, rebranding, modifying, redistributing, hosting, scraping, or commercial use** of the source code, UI/UX design system, custom mascot artwork, interactive architecture, or educational content is **strictly prohibited** without prior written permission from the author.
- 📄 See the full legal terms in the **[LICENSE](./LICENSE)** file.

> **حقوق الطبع والنشر والملكية الفكرية:**  
> جميع الحقوق محفوظة © 2026 **أمير أحمد عويس قاسم ([@Nerume7](https://github.com/Nerume7))**.  
> هذا المستودع منشور بغرض **عرض الأعمال (Portfolio)** فقط، ويُمنع منعًا باتًا نسخ أو استنساخ أو تعديل أو إعادة نشر أو استغلال الكود أو التصميم أو فكرة المنصة أو شخصيتها البصرية أو محتواها التعليمي بأي شكل تجاري أو غير تجاري دون إذن كتابي مسبق من صاحب الحقوق.

---

<div align="center">
  <sub>Crafted with precision by <a href="https://github.com/Nerume7"><b>Amir Ahmed Owais Qasim (@Nerume7)</b></a></sub>
</div>
