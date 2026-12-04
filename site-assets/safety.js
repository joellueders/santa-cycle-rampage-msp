(() => {
  const dialog = document.getElementById('safety-reminder');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const key = 'santa-safety-reminder-2026-v1';
  let trigger = null;
  const remember = () => { try { sessionStorage.setItem(key, 'seen'); } catch {} };
  function open(event) {
    if (dialog.open) return;
    trigger = event?.currentTarget || document.activeElement;
    dialog.showModal();
    document.documentElement.classList.add('safety-modal-open');
    remember();
  }
  function close() { dialog.close(); }
  dialog.querySelector('[data-close-safety]').addEventListener('click', close);
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('safety-modal-open');
    if (trigger?.isConnected && trigger !== document.body) trigger.focus();
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  });
  dialog.querySelector('[data-read-safety]').addEventListener('click', () => {
    close();
    requestAnimationFrame(() => {
      const title = document.getElementById('safety-title');
      title?.scrollIntoView({block:'start'});
      title?.focus({preventScroll:true});
    });
  });
  document.querySelectorAll('[data-open-safety]').forEach(button => button.addEventListener('click', open));
  let seen = false;
  try { seen = sessionStorage.getItem(key) === 'seen'; } catch { seen = true; }
  if (!seen && !location.hash) open();
})();