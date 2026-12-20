/* 생활·돈 계산기 — 공용 스크립트 */
(function () {
  'use strict';

  // 토스트 메시지
  var toastEl = null;
  var toastTimer = null;
  window.showToast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  };

  // 클립보드 복사 (fallback 포함)
  window.copyText = function (text, okMsg) {
    var done = function () { window.showToast(okMsg || '복사했어요'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  };
  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { window.showToast('복사가 안 됐어요. 직접 선택해 주세요.'); }
    document.body.removeChild(ta);
  }

  // 숫자 포맷 도우미 (전역)
  window.fmtInt = function (n) {
    if (!isFinite(n)) return '0';
    return Math.round(n).toLocaleString('ko-KR');
  };
  window.fmtWon = function (n) { return window.fmtInt(n) + '원'; };
  // 10원 미만 버림
  window.floor10 = function (n) { return Math.floor(n / 10) * 10; };

  // 헤더 스크롤 그림자
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.style.boxShadow = window.scrollY > 4 ? '0 6px 18px -12px rgba(16,24,40,.3)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 연도 표시
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
