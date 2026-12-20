// Popup Controller: AdX-GAM-Live-Slot-Inspector
// Created by Md Ariful Islam Fahad | Amplify Creative LLC

let latestScanData = [];

async function runInspectorScan() {
  const container = document.getElementById('slotsContainer');
  container.innerHTML = '<div class="empty-state">Scanning active webpage...</div>';

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id || tab.url.startsWith('chrome://')) {
      container.innerHTML = '<div class="empty-state">Cannot inspect internal browser pages. Open any website with ads and click Scan.</div>';
      return;
    }

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    });

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => scanPageAdSlots()
    });

    latestScanData = (results && results[0] && results[0].result) ? results[0].result : [];
    renderSlots(latestScanData);
  } catch (err) {
    container.innerHTML = `<div class="empty-state">Scan error: ${err.message}</div>`;
  }
}

function renderSlots(slots) {
  const container = document.getElementById('slotsContainer');
  const totalEl = document.getElementById('totalCount');
  const adxEl = document.getElementById('adxCount');
  const adsenseEl = document.getElementById('adsenseCount');

  const adxSlots = slots.filter(s => s.network.includes('AdX'));
  const adsenseSlots = slots.filter(s => s.network.includes('AdSense'));

  totalEl.textContent = slots.length;
  adxEl.textContent = adxSlots.length;
  adsenseEl.textContent = adsenseSlots.length;

  if (slots.length === 0) {
    container.innerHTML = '<div class="empty-state">No active Google AdX (GPT) or AdSense slots detected on this page yet. Scroll down to trigger lazy-loaded ads and click <strong>Scan</strong>.</div>';
    return;
  }

  container.innerHTML = slots.map(slot => {
    const isAdSense = slot.network.includes('AdSense');
    return `
      <div class="slot-item ${isAdSense ? 'adsense' : ''}">
        <div class="slot-top">
          <span class="badge ${isAdSense ? 'badge-adsense' : 'badge-adx'}">${slot.network}</span>
          <span class="slot-size">${slot.dimensions}</span>
        </div>
        <div class="slot-id">${slot.slotId}</div>
        <div class="slot-meta">
          <span>Status: ${slot.status}</span>
          <span>ID: ${slot.queryId}</span>
        </div>
      </div>
    `;
  }).join('');
}

async function triggerHighlight() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) return;

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['content.js']
  });

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => highlightAdContainers()
  });
}

function exportReportJson() {
  const report = {
    tool: "AdX-GAM-Live-Slot-Inspector",
    creator: "Md Ariful Islam Fahad",
    company: "Amplify Creative LLC",
    timestamp: new Date().toISOString(),
    slots: latestScanData
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'adx-slot-audit.json';
  a.click();
  URL.revokeObjectURL(url);
}

document.getElementById('scanBtn').addEventListener('click', runInspectorScan);
document.getElementById('highlightBtn').addEventListener('click', triggerHighlight);
document.getElementById('exportJsonBtn').addEventListener('click', exportReportJson);
document.addEventListener('DOMContentLoaded', runInspectorScan);
