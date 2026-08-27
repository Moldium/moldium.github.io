function initMenuBtn() {
  function updateBtn() {
    var btn = document.getElementById('btn');
    if (!btn) return;
    if (location.hash === '#menu') {
      btn.textContent = 'X';
      btn.setAttribute('href', '#;');
    } else {
      btn.textContent = 'M';
      btn.setAttribute('href', '#menu');
    }
  }
  window.addEventListener('hashchange', updateBtn);
  updateBtn();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMenuBtn);
} else {
  initMenuBtn();
}