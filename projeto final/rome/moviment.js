/* =============================================
   EQUIDADE EM FOCO — carousel.js
   ============================================= */

(function () {
  const carousel    = document.getElementById('mainCarousel');
  const items       = Array.from(carousel.querySelectorAll('.carousel-item'));
  const indicators  = Array.from(document.querySelectorAll('.carousel-indicators .indicator'));

  let current    = 0;
  let autoTimer  = null;
  const INTERVAL = 5000; // ms entre slides automáticos

  /* ── Ativa o slide pelo índice ── */
  function goToSlide(index) {
    // Normaliza índice (loop)
    const total = items.length;
    index = ((index % total) + total) % total;

    // Atualiza itens
    items[current].classList.remove('active');
    items[index].classList.add('active');

    // Atualiza indicadores
    indicators[current].classList.remove('active');
    indicators[index].classList.add('active');

    current = index;

    // Reinicia o timer ao navegar manualmente
    resetAutoPlay();
  }

  /* ── Avança ou recua um slide ── */
  function moveSlide(direction) {
    goToSlide(current + direction);
  }

  /* ── Autoplay ── */
  function startAutoPlay() {
    autoTimer = setInterval(function () {
      moveSlide(1);
    }, INTERVAL);
  }

  function resetAutoPlay() {
    clearInterval(autoTimer);
    startAutoPlay();
  }

  /* ── Navegação por teclado ── */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft')  moveSlide(-1);
    if (e.key === 'ArrowRight') moveSlide(1);
  });

  /* ── Suporte a swipe em touch ── */
  let touchStartX = 0;

  carousel.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  carousel.addEventListener('touchend', function (e) {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 50) {
      moveSlide(delta < 0 ? 1 : -1);
    }
  }, { passive: true });

  /* ── Pausa o autoplay quando o usuário passa o mouse ── */
  carousel.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
  carousel.addEventListener('mouseleave', function () { startAutoPlay(); });

  /* ── Expõe as funções chamadas inline no HTML ── */
  window.moveSlide  = moveSlide;
  window.goToSlide  = goToSlide;

  /* ── Inicia ── */
  startAutoPlay();
})();
