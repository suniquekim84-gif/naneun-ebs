/* 나은찡 방학 EBS — 오늘 본 편 체크 & 누적 시청 횟수
   저장은 이 기기의 localStorage 에만 합니다.
   - 오늘 체크: naneun_ebs_done_YYYY-MM-DD_{id} = '1'
   - 누적 횟수: naneun_ebs_count_{id} = 숫자 */
(function () {
  'use strict';

  var DONE_PREFIX = 'naneun_ebs_done_';
  var COUNT_PREFIX = 'naneun_ebs_count_';
  var WEEKDAYS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

  var inputs = Array.prototype.slice.call(document.querySelectorAll('.done-input'));
  var ids = inputs.map(function (el) { return el.getAttribute('data-id'); });
  var total = ids.length;

  var todayTextEl = document.getElementById('today-text');
  var summaryDateEl = document.getElementById('summary-date');
  var doneCountEl = document.getElementById('done-count');
  var totalCountEl = document.getElementById('total-count');
  var dotsEl = document.getElementById('summary-dots');
  var toastEl = document.getElementById('toast');

  var dots = [];
  var toastTimer = null;
  var currentDay = '';

  /* localStorage 가 막힌 환경(시크릿 모드 등)에서도 이번 화면 안에서는 동작하도록 메모리 대체 */
  var store = (function () {
    try {
      var probe = '__naneun_ebs_probe__';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      return window.localStorage;
    } catch (e) {
      var mem = {};
      return {
        getItem: function (key) { return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : null; },
        setItem: function (key, value) { mem[key] = String(value); },
        removeItem: function (key) { delete mem[key]; }
      };
    }
  })();

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function doneKey(id, dk) { return DONE_PREFIX + (dk || dayKey(new Date())) + '_' + id; }
  function countKey(id) { return COUNT_PREFIX + id; }

  function readDone(id, dk) { return store.getItem(doneKey(id, dk)) === '1'; }
  function readCount(id) {
    var n = parseInt(store.getItem(countKey(id)), 10);
    return isFinite(n) && n > 0 ? Math.floor(n) : 0;
  }
  function writeCount(id, n) {
    n = Math.max(0, Math.floor(n) || 0);
    store.setItem(countKey(id), String(n));
    return n;
  }

  function dateTexts(d) {
    var md = (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + WEEKDAYS[d.getDay()];
    return { short: md, full: d.getFullYear() + '년 ' + md };
  }

  /* 요약 카드 진행 막대 6칸 만들기 */
  if (dotsEl) {
    for (var i = 0; i < total; i++) {
      var dot = document.createElement('i');
      dotsEl.appendChild(dot);
      dots.push(dot);
    }
  }

  function render() {
    var now = new Date();
    var dk = dayKey(now);
    var texts = dateTexts(now);
    if (todayTextEl) todayTextEl.textContent = texts.short;
    if (summaryDateEl) summaryDateEl.textContent = texts.full;
    if (totalCountEl) totalCountEl.textContent = String(total);

    var doneCount = 0;
    inputs.forEach(function (input, idx) {
      var id = ids[idx];
      var done = readDone(id, dk);
      var count = readCount(id);
      if (done) doneCount += 1;

      input.checked = done;
      var card = input.closest ? input.closest('.program') : null;
      if (card) card.classList.toggle('is-done', done);
      var badge = document.getElementById('count-' + id);
      if (badge) badge.textContent = '누적 ' + count + '회';
      if (dots[idx]) dots[idx].classList.toggle('on', done);
    });

    if (doneCountEl) doneCountEl.textContent = String(doneCount);
    currentDay = dk;
    return doneCount;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  inputs.forEach(function (input, idx) {
    input.addEventListener('change', function () {
      var id = ids[idx];
      var dk = dayKey(new Date());
      var card = input.closest ? input.closest('.program') : null;
      var titleEl = card ? card.querySelector('.program-title') : null;
      var title = titleEl ? titleEl.textContent.trim() : id;

      if (input.checked) {
        if (store.getItem(doneKey(id, dk)) !== '1') {
          store.setItem(doneKey(id, dk), '1');
          writeCount(id, readCount(id) + 1);
        }
        var done = render();
        if (done >= total) showToast('오늘 ' + total + '편 모두 봤어요! 🎉');
        else showToast(title + ' 완료! 오늘 ' + done + ' / ' + total);
      } else {
        if (store.getItem(doneKey(id, dk)) === '1') {
          store.removeItem(doneKey(id, dk));
          writeCount(id, Math.max(0, readCount(id) - 1));
        }
        render();
        showToast('오늘 체크를 풀었어요 · 누적 ' + readCount(id) + '회');
      }
    });
  });

  /* 자정이 지나면 오늘 체크가 새로 시작되도록 화면에 돌아올 때 날짜를 다시 확인 */
  function checkDayChange() {
    if (dayKey(new Date()) !== currentDay) render();
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) checkDayChange(); });
  window.addEventListener('pageshow', checkDayChange);
  window.addEventListener('focus', checkDayChange);
  window.addEventListener('storage', function (e) {
    if (!e || e.key === null || e.key.indexOf('naneun_ebs_') === 0) render();
  });

  render();

  /* PWA 오프라인 캐시 */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
