/* 황예슬 포트폴리오 — 인터랙션 (학생 선택 1 · 2 · 4, 2026-12-09) */
(function () {
  var canHover = window.matchMedia('(hover: hover)').matches;

  /* 1. 흑백 → 색 : 폰은 줄이 화면 가운데에 오면 색이 들어온다 (PC는 CSS :hover) */
  var rows = document.querySelectorAll('.work-row');
  if (rows.length && !canHover && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('is-active', e.isIntersecting); });
    }, { rootMargin: '-40% 0px -40% 0px' });
    rows.forEach(function (r) { io.observe(r); });
  }

  /* 2. 이미지 크게 보기 : 작업 상세 이미지를 누르면 화면 가득 · 좌우 넘기기 · Esc 닫기 */
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.case-result img, .case-process img'));
  if (imgs.length) {
    var box = document.createElement('dialog');
    box.className = 'lightbox';
    box.setAttribute('aria-label', '이미지 크게 보기');
    box.innerHTML =
      '<figure class="lightbox-fig"><img alt=""><figcaption class="lightbox-cap"></figcaption></figure>' +
      '<button type="button" class="lightbox-btn lightbox-close" aria-label="닫기">×</button>' +
      (imgs.length > 1
        ? '<button type="button" class="lightbox-btn lightbox-prev" aria-label="이전 이미지">←</button>' +
          '<button type="button" class="lightbox-btn lightbox-next" aria-label="다음 이미지">→</button>'
        : '');
    document.body.appendChild(box);
    var big = box.querySelector('img'), cap = box.querySelector('.lightbox-cap'), cur = 0;
    function show(i) {
      cur = (i + imgs.length) % imgs.length;
      big.src = imgs[cur].src; big.alt = imgs[cur].alt;
      cap.textContent = (cur + 1) + ' / ' + imgs.length + ' · ' + imgs[cur].alt;
    }
    imgs.forEach(function (img, i) {
      img.classList.add('zoomable');
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', img.alt + ' — 크게 보기');
      function open() { show(i); box.showModal(); document.body.classList.add('no-scroll'); }
      img.addEventListener('click', open);
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    box.addEventListener('close', function () { document.body.classList.remove('no-scroll'); imgs[cur].focus(); });
    box.querySelector('.lightbox-close').addEventListener('click', function () { box.close(); });
    var prev = box.querySelector('.lightbox-prev'), next = box.querySelector('.lightbox-next');
    if (prev) prev.addEventListener('click', function () { show(cur - 1); });
    if (next) next.addEventListener('click', function () { show(cur + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('keydown', function (e) {
      if (imgs.length > 1 && e.key === 'ArrowLeft') show(cur - 1);
      if (imgs.length > 1 && e.key === 'ArrowRight') show(cur + 1);
    });
  }

  /* 4-1. 이메일 [복사] */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        btn.textContent = '복사됨';
        setTimeout(function () { btn.textContent = '복사'; }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var t = document.createElement('textarea');
        t.value = text; document.body.appendChild(t); t.select();
        document.execCommand('copy'); t.remove(); done();
      }
    });
  });

  /* 4-2. [맨 위로] · 4-3. 작업 상세 읽은 만큼 차는 선 */
  var top = document.createElement('a');
  top.href = '#'; top.className = 'to-top'; top.textContent = '↑ Top';
  top.setAttribute('aria-label', '맨 위로');
  top.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(top);

  var bar = null;
  if (document.querySelector('.case-result')) {
    bar = document.createElement('div');
    bar.className = 'read-bar'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
  }
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    top.classList.toggle('is-shown', y > window.innerHeight * 0.8);
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
