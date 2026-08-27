(function () {
  var TOLERANCE = 15;
  var isJumping = false;
  var lastScrollY = window.scrollY;
  var lastDirection = null;
  var first, last;

  function isDesktop() {
    return window.matchMedia('(min-width: 481px)').matches;
  }

  function onScroll() {
    var currentY = window.scrollY;
    lastDirection = currentY > lastScrollY ? 'down' : 'up';
    lastScrollY = currentY;
  }

  function onScrollEnd() {
    if (isJumping) { isJumping = false; return; }
    if (!isDesktop()) return;
    evaluateJump();
  }

  function onWheel(e) {
    if (isJumping || !isDesktop()) return;
    var currentY = window.scrollY;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var atTop = currentY <= TOLERANCE;
    var atBottom = currentY >= maxScroll - TOLERANCE;
    if (e.deltaY < 0 && atTop) jumpTo(last);
    else if (e.deltaY > 0 && atBottom) jumpTo(first);
  }

  function evaluateJump() {
    var currentY = window.scrollY;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var atTop = currentY <= TOLERANCE;
    var atBottom = currentY >= maxScroll - TOLERANCE;
    if (lastDirection === 'down' && atBottom) jumpTo(first);
    else if (lastDirection === 'up' && atTop) jumpTo(last);
  }

  function jumpTo(target) {
    isJumping = true;
    window.scrollTo({ top: target.offsetTop, behavior: 'instant' });
  }

  function initScrollLoop() {
    first = document.getElementById('inicio');
    last = document.getElementById('inicio-2');
    if (!first || !last) return;
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd);
    window.addEventListener('wheel', onWheel, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollLoop);
  } else {
    initScrollLoop();
  }
})();