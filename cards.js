// Draw locally so a reader can save the quote without uploading anything.
(() => {
  const files = {'warning-about-words':'000', 'productive-leisure':'08-A', 'the-word-enough':'23-A'};
  function draw(quote, file, bird) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const c = canvas.getContext('2d');
    const gold = '#d6b375', ivory = '#f2eadd';
    c.fillStyle = '#000';
    c.fillRect(0,0,1080,1350);
    c.fillStyle = gold;
    c.font = 'bold 32px monospace';
    c.fillText('DEPARTMENT OF SURRENDER',72,100);
    c.textAlign = 'right';
    c.fillText('FILE ' + file,1008,100);
    c.textAlign = 'left';
    c.fillRect(72,137,936,2);
    c.fillRect(72,1198,936,2);
    const size = quote.length > 70 ? 72 : quote.length > 35 ? 93 : 114;
    c.font = 'italic ' + size + 'px Georgia, serif';
    const lines = [''];
    for (const word of ('“' + quote + '”').split(' ')) {
      const n = lines.length - 1;
      const next = (lines[n] + ' ' + word).trim();
      if (c.measureText(next).width > 922) lines.push(word);
      else lines[n] = next;
    }
    const step = size * 1.15;
    c.fillStyle = ivory;
    lines.forEach((line,i) => c.fillText(line,72,200 + size + i * step));
    const base = 200 + lines.length * step;
    c.fillStyle = gold;
    c.font = 'bold 34px monospace';
    c.fillText('ORION SAINT  /  THE ORION PROTOCOL',72,base+62);
    const side = Math.min(540, 1170 - base - 88);
    if (bird && side > 0) c.drawImage(bird,1008-side,1170-side,side,side);
    c.fillStyle = ivory;
    c.font = '34px monospace';
    c.fillText('departmentofsurrender.com',72,1282);
    return canvas;
  }
  for (const panel of document.querySelectorAll('[data-share-text]')) {
    const id = panel.closest('[data-passage-id]')?.dataset.passageId;
    if (!files[id]) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Create quote image';
    panel.querySelector('.share-controls').append(button);
    button.addEventListener('click', async () => {
      button.disabled = true;
      const status = panel.querySelector('[data-share-status]');
      try {
        const image = new Image();
        image.src = '/orion-flamingo.webp';
        const bird = await image.decode().then(() => image, () => null);
        const card = draw(panel.dataset.shareText, files[id], bird);
        const link = document.createElement('a');
        link.download = 'Orion-Saint-' + id + '.png';
        const blob = await new Promise(resolve => card.toBlob(resolve, 'image/png'));
        if (!blob) throw new Error('Image unavailable');
        link.href = URL.createObjectURL(blob);
        link.textContent = 'Download PNG ↓';
        link.addEventListener('click', () => window.dosTrack?.('quote_saved', {passage:id}, id));
        const preview = new Image();
        preview.src = link.href;
        preview.alt = panel.dataset.shareText + ' — Orion Saint';
        preview.style.cssText = 'display:block;width:100%;max-width:22rem;height:auto;margin:1rem 0';
        status.after(preview);
        button.replaceWith(link);
        status.textContent = '1080 × 1350 PNG · Download above or press and hold the image to save.';
      } catch {
        status.textContent = 'Could not save this image. You can still copy the passage link.';
      } finally { button.disabled = false; }
    });
  }
})();
