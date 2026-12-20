(() => {
  const shareBtn = document.getElementById('shareBtn');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareUrl = window.location.href.split('#')[0];
      const shareData = {
        title: 'ณัฐ / Nuth (@ByNaiNuth)',
        text: 'รวมช่องทางติดตามทางการของ นายณัฐ (@ByNaiNuth)',
        url: shareUrl,
      };

      if (typeof navigator.share === 'function') {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      try {
        await copyToClipboard(shareUrl);
        showToast('คัดลอกลิงก์หน้านี้แล้ว');
      } catch {
        showToast('คัดลอกลิงก์จากแถบด้านบนได้เลยครับ');
      }
    });
  }
})();
