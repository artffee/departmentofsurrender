(async () => {
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  if (!['departmentofsurrender.com', 'www.departmentofsurrender.com'].includes(location.hostname)) return;
  try {
    const response = await fetch('/api/archive-count', {method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer'});
    if (!response.ok) return;
    const {count} = await response.json();
    const label = document.querySelector('[data-archive-count]');
    if (label && Number.isSafeInteger(count) && count > 0) {
      label.textContent = 'Archive page views · ' + count.toLocaleString('en-US');
      label.hidden = false;
    }
  } catch {
    // Reading stays available when the counter is offline.
  }
})();
