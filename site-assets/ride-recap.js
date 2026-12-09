(() => {
  // Fill in the confirmed 2026 counts and an event photo to publish the recap.
  const recap = { riders: null, toys: null, photo: '', alt: '' };
  const section = document.getElementById('recap-2026');
  const hasCount = count => Number.isSafeInteger(count) && count >= 0;
  if (!section || !hasCount(recap.riders) || !hasCount(recap.toys) || !recap.photo || !recap.alt) return;

  section.querySelector('[data-recap-riders]').textContent = recap.riders.toLocaleString('en-US');
  section.querySelector('[data-recap-toys]').textContent = recap.toys.toLocaleString('en-US');
  const photo = section.querySelector('[data-recap-photo]');
  photo.alt = recap.alt;
  photo.addEventListener('load', () => { section.hidden = false; }, { once: true });
  photo.src = recap.photo;
})();
