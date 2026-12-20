# AdX-GAM-Live-Slot-Inspector (Chrome Extension — Manifest V3)

A real-time **Google AdX 360**, **Google Ad Manager (GPT)**, and **Google AdSense** live slot debugger and viewability inspector built for programmatic publishers and ad-ops engineers.

**Engineered & Created by:** Md Ariful Islam Fahad — Founder & CEO, **Amplify Creative LLC** (Sheridan, Wyoming)

---

## Key Features
- **Live AdX / GPT & AdSense Detection:** Automatically scans active webpages for `[id^="div-gpt-ad"]`, `data-google-query-id`, and `ins.adsbygoogle` containers.
- **Real-Time Slot Dimensions & Fill Status:** Displays rendered pixel dimensions (`300x250`, `728x90`, `336x280`, Fluid) and identifies whether a unit is filled or waiting on lazy-load triggers.
- **Visual On-Page Highlighter:** Outlines every detected ad container directly on the live webpage for instant layout verification.
- **1-Click JSON Audit Export:** Exports slot audit data for publisher troubleshooting and yield optimization.

---

## How to Install in Google Chrome (Developer Mode)
1. Download or clone this repository and extract the files into a folder.
2. Open Google Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** and select the `AdX-GAM-Live-Slot-Inspector` folder.
5. Pin the extension to your toolbar and click it on any monetized website to inspect live AdX/AdSense slots.
