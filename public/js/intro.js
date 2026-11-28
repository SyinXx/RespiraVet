document.addEventListener('DOMContentLoaded', () => {
  const launchBtn = document.getElementById('launchAtlasBtn');
  if (launchBtn) {
    launchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      document.body.style.transition = 'opacity 0.35s ease';
      document.body.style.opacity = '0';
      setTimeout(() => {
        window.location.href = '/index.html';
      }, 320);
    });
  }
});
