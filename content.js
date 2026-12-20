// Content Script: AdX-GAM-Live-Slot-Inspector
// Created by Md Ariful Islam Fahad | Amplify Creative LLC

function scanPageAdSlots() {
  const detectedSlots = [];

  // 1. Detect Google Ad Manager / AdX 360 GPT Containers
  const gptContainers = document.querySelectorAll('[id^="div-gpt-ad"], [data-google-query-id]');
  gptContainers.forEach((el, index) => {
    const rect = el.getBoundingClientRect();
    const iframe = el.querySelector('iframe');
    const width = iframe ? iframe.offsetWidth : Math.round(rect.width);
    const height = iframe ? iframe.offsetHeight : Math.round(rect.height);
    const queryId = el.getAttribute('data-google-query-id') || 'Pending Request';
    const isFilled = Boolean(iframe && width > 0 && height > 0);

    detectedSlots.push({
      index: index + 1,
      network: 'Google AdX / GAM',
      slotId: el.id || 'Unnamed GPT Slot',
      dimensions: width > 0 && height > 0 ? `${width}x${height}` : 'Responsive / Fluid',
      status: isFilled ? 'Filled (Active)' : 'Empty / Lazy-Waiting',
      queryId: queryId
    });
  });

  // 2. Detect Google AdSense Units
  const adsenseUnits = document.querySelectorAll('ins.adsbygoogle');
  adsenseUnits.forEach((ins, index) => {
    const rect = ins.getBoundingClientRect();
    const slotAttr = ins.getAttribute('data-ad-slot') || 'Auto-Ads / Multiplex';
    const clientAttr = ins.getAttribute('data-ad-client') || 'Unknown Client';
    const statusAttr = ins.getAttribute('data-ad-status') || (rect.height > 0 ? 'filled' : 'unfilled');

    detectedSlots.push({
      index: detectedSlots.length + 1,
      network: 'Google AdSense',
      slotId: `${clientAttr} / ${slotAttr}`,
      dimensions: rect.width > 0 ? `${Math.round(rect.width)}x${Math.round(rect.height)}` : 'Fluid / Auto',
      status: statusAttr === 'filled' ? 'Filled (Active)' : 'Unfilled / Lazy',
      queryId: ins.getAttribute('data-ad-format') || 'Standard'
    });
  });

  return detectedSlots;
}

function highlightAdContainers() {
  const targets = document.querySelectorAll('[id^="div-gpt-ad"], [data-google-query-id], ins.adsbygoogle');
  targets.forEach((el) => {
    el.style.outline = '3px dashed #38bdf8';
    el.style.outlineOffset = '2px';
    el.style.boxShadow = '0 0 18px rgba(56, 189, 248, 0.55)';
  });
  return targets.length;
}
