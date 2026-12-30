/* kns-ny2027 — 홈 새해 팝업(2026-12-30, 대표님 승인). 기존 KOYO→JTEKT 팝업(#kpop, feat/v74)에 새해 장을 1장째로 넣고 KOYO 안내는 2장째.
   2027-01-17 00:00(한국 시각)부터 자동 중지, 2027-01-04부터 휴무 줄 숨김. 오늘 하루 보지 않기 · 세션 1회는 기존 규칙(kns_pop_hide_ · kns_pop_seen_) 그대로. */
(function () {
  try {
    var A = 'https://cdn.jsdelivr.net/gh/ESKIM92/kns-site-assets@d02261543cf39ee3160246d6b768d5e0c55c49c9/img/ny2027/';
    var now = Date.now(), END = Date.parse('2027-01-17T00:00:00+09:00'), WORK = Date.parse('2027-01-04T00:00:00+09:00');
    if (now >= END) return;
    var ID = 'ny2027';
    function hidden(id) { try { var t = +localStorage.getItem('kns_pop_hide_' + id); return t && t > Date.now(); } catch (x) { return false; } }
    function seen(id) { try { return sessionStorage.getItem('kns_pop_seen_' + id) === '1'; } catch (x) { return false; } }
    if ((hidden(ID) || seen(ID)) && location.hash !== '#popup') return;
    function ga(label) { try { (window.dataLayer = window.dataLayer || []).push({ event: 'select_content', content_type: 'ny_popup', item_id: label }); if (window.gtag) window.gtag('event', 'select_content', { content_type: 'ny_popup', item_id: label }); } catch (x) {} }
    var R = '#B00E26';
    var css = '#kpop .kp-pane[data-id=ny2027]{text-align:center}'
      + '#kpop .kny-img{display:block;width:100%;aspect-ratio:560/300;object-fit:cover;background:#eee}'
      + '#kpop .kny-b{padding:22px 32px 0;display:flex;flex-direction:column;gap:14px}'
      + '#kpop .kny-seal{display:block;width:64px;height:76px;margin:0 auto}'
      + '#kpop .kny-y{font-size:17px;font-weight:700;color:' + R + ';letter-spacing:-.01em;margin:-4px 0 0}'
      + '#kpop .kny-b h2{margin:-6px 0 0;font-size:24px;line-height:1.35;font-weight:700;letter-spacing:-.02em;color:#111}'
      + '#kpop .kny-m{margin:0;font-size:15px;line-height:1.7;color:#444}'
      + '#kpop .kny-i{border-top:1px solid #111;border-bottom:1px solid #E2E2E2;padding:12px 0;display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.55;color:#333}'
      + '#kpop .kny-i b{font-weight:700;color:#111;margin-right:6px}#kpop .kny-i b+span+b{margin-left:16px}'
      + '#kpop .kny-l{font-size:13px;font-weight:700;color:#111;margin-bottom:-6px}'
      + '#kpop .kny-c{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}'
      + '#kpop .kny-c a{border:1px solid #D5D5D5;border-radius:999px;padding:0 11px;height:34px;display:inline-flex;align-items:center;font-size:13.5px;color:#222;background:#fff;text-decoration:none}'
      + '#kpop .kny-c a:hover{border-color:#111}'
      + '#kpop .kny-a{display:flex;gap:10px;justify-content:center}'
      + '#kpop .kny-a a{height:46px;padding:0 24px;display:inline-flex;align-items:center;justify-content:center;font-size:15px;text-decoration:none}'
      + '#kpop .kny-a .p{background:' + R + ';color:#fff;font-weight:700}#kpop .kny-a .p:hover{background:#8E0B1F}'
      + '#kpop .kny-a .s{border:1px solid #111;color:#111;font-weight:500}'
      + '#kpop .kp-pane[data-id=ny2027]~.kp-foot{margin-top:20px}'
      + '@media(max-width:600px){#kpop .kny-b{padding:18px 18px 0;gap:12px}#kpop .kny-b h2{font-size:21px}#kpop .kny-m{font-size:14px}#kpop .kny-i{font-size:13px}#kpop .kny-i b+span+b{margin-left:0}#kpop .kny-i .w{display:block}#kpop .kny-a{display:grid;grid-template-columns:1fr 1fr;gap:8px}#kpop .kny-a a{padding:0 8px;height:48px}#kpop .kny-seal{width:58px;height:69px}#kpop .kny-y{font-size:16px}#kpop .kny-c a{font-size:13px;height:32px}}';
    var chips = [['엔코더', '/80'], ['세이프티', '/164'], ['PLC와 카운터', '/69'], ['센서와 검사기', '/g-sensor'], ['인디케이터', '/g-indicator']];
    var hol = now < WORK ? '<div><b>휴무</b><span>12.31(목) ~ 1.3(일)</span><b>업무 시작</b><span>1.4(월)</span></div>' : '';
    var pane = '<section class="kp-pane" data-id="ny2027">'
      + '<a href="/products" data-kpgo data-kny="image"><img class="kny-img" src="' + A + 'newyear-2027.jpg" alt="KNS 안전모를 쓴 붉은 양 인형 옆에서 레이저로 2027을 새기는 장면" width="560" height="300"></a>'
      + '<div class="kny-b"><img class="kny-seal" src="' + A + 'seal-dingwei.png" alt="정미(丁未) 낙관" width="64" height="76">'
      + '<p class="kny-y">2027년 붉은 양의 해, 정미년</p><h2 id="kny-t">올해도 잘 부탁드립니다</h2>'
      + '<p class="kny-m">지난 한 해 한국케이앤에스와 함께해 주셔서 감사합니다.<br>2027년에도 부품 선정부터 설치, 소프트웨어 개발까지 곁에서 돕겠습니다.</p>'
      + '<div class="kny-i">' + hol + '<div><b>AW 2027</b><span>3.3(수) ~ 3.5(금) 서울 코엑스</span></div></div>'
      + '<div class="kny-l">주요 제품 바로 가기</div><div class="kny-c">' + chips.map(function (c) { return '<a href="' + c[1] + '" data-kpgo data-kny="' + c[0] + '">' + c[0] + '</a>'; }).join('') + '</div>'
      + '<div class="kny-a"><a class="p" href="/products" data-kpgo data-kny="전체 제품 보기">전체 제품 보기</a><a class="s" href="/16" data-kpgo data-kny="견적 문의하기">견적 문의하기</a></div>'
      + '</div></section>';
    function run() {
      var old = document.getElementById('kpop'); if (!old || old.getAttribute('data-ny')) return;
      var W = old.cloneNode(true); W.setAttribute('data-ny', '1');
      var st = document.createElement('style'); st.id = 'kny-css'; st.textContent = css; document.head.appendChild(st);
      var card = W.querySelector('.kp-card'), first = W.querySelector('.kp-pane');
      var t = document.createElement('div'); t.innerHTML = pane; card.insertBefore(t.firstChild, first);
      var wasOpen = old.classList.contains('on');
      old.parentNode.replaceChild(W, old);
      // 아래는 feat/v74 k74popjs 와 같은 동작(새 노드에 다시 연결)
      var panes = [].slice.call(W.querySelectorAll('.kp-pane')), idx = 0, last = null;
      var live = panes.filter(function (p) { var id = p.getAttribute('data-id'); return location.hash === '#popup' || (!hidden(id) && !seen(id)); });
      if (!live.length) return;
      panes.forEach(function (p) { p.hidden = live.indexOf(p) < 0; });
      var pg = W.querySelector('.kp-pg'); if (pg) pg.classList.toggle('on', live.length > 1);
      function show(i) { idx = (i + live.length) % live.length; live.forEach(function (p, j) { p.style.display = j === idx ? '' : 'none'; }); var n = W.querySelector('.kp-pn'); if (n) n.textContent = (idx + 1) + ' / ' + live.length; W.setAttribute('aria-labelledby', (live[idx].querySelector('h2') || {}).id || ''); }
      function midnight() { var d = new Date(); d.setHours(24, 0, 0, 0); return d.getTime(); }
      function close() { var today = W.querySelector('.kp-today'); live.forEach(function (p) { var id = p.getAttribute('data-id'); try { sessionStorage.setItem('kns_pop_seen_' + id, '1'); } catch (x) {} if (today && today.checked) { try { localStorage.setItem('kns_pop_hide_' + id, String(midnight())); } catch (x) {} } }); W.classList.remove('on'); W.hidden = true; document.documentElement.style.overflow = ''; if (last && last.focus) try { last.focus(); } catch (x) {} }
      W.addEventListener('click', function (e) { var tg = e.target; var k = tg.closest && tg.closest('[data-kny]'); if (k) ga(k.getAttribute('data-kny')); if (tg === W || tg.closest('[data-kpclose]')) { close(); return; } var b = tg.closest('[data-kp]'); if (b) { show(idx + (+b.getAttribute('data-kp'))); return; } if (tg.closest('[data-kpgo]')) close(); });
      document.addEventListener('keydown', function (e) { if (!W.classList.contains('on')) return; if (e.key === 'Escape') { close(); return; } if (e.key === 'Tab') { var f = [].slice.call(W.querySelectorAll('a[href],button,input')).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
      function open() { var ld = document.getElementById('kld'); if (ld && ld.classList.contains('on')) return setTimeout(open, 800); last = document.activeElement; show(0); W.hidden = false; W.classList.add('on'); document.documentElement.style.overflow = 'hidden'; var c = W.querySelector('.kp-card'); try { c.focus({ preventScroll: true }); } catch (x) {} }
      if (wasOpen) open(); else setTimeout(open, 500);
    }
    var n = 0, tm = setInterval(function () { if (document.getElementById('kpop')) { clearInterval(tm); run(); } else if (++n > 40 || document.readyState === 'complete' && n > 8) clearInterval(tm); }, 150);
  } catch (e) { try { console.warn('kns-ny2027', e); } catch (x) {} }
})();

/* kns-addr — 본사 주소 판교 이전 반영(2026-12-30, 대표님 승인). 위젯 본문은 다음 전체 재입력 때 원본을 고치고, 그 전까지 화면에서 바꾼다. */
(function () {
  try {
    var NEW = '경기 성남시 분당구 판교로255번길 9-22 우림 W-CITY 602호';
    var Q = encodeURIComponent('경기 성남시 분당구 판교로255번길 9-22 우림W시티');
    var PAIRS = [['서울 구로구 디지털로 285 에이스트윈타워1차 803호', NEW], ['서울 구로구 디지털로 285 (구로동, 에이스트윈타워1차) 803호', '경기 성남시 분당구 판교로255번길 9-22, 602호 (삼평동, 우림 W-CITY)'], ['서울 구로구 디지털로 285', '경기 성남시 분당구 판교로255번길 9-22'], ['에이스트윈타워1차 803호', '우림 W-CITY 602호'], ['서울 본사, 부산 사무소', '판교 본사, 부산 사무소']];
    function fixText(root) {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nd, hit = [];
      while ((nd = w.nextNode())) { var v = nd.nodeValue; if (v && (v.indexOf('디지털로 285') >= 0 || v.indexOf('에이스트윈') >= 0 || v.indexOf('서울 본사') >= 0)) hit.push(nd); }
      hit.forEach(function (t) { var v = t.nodeValue; PAIRS.forEach(function (p) { v = v.split(p[0]).join(p[1]); }); if (t.parentNode && t.parentNode.closest && t.parentNode.closest('#location') && v.trim() === '서울 본사') v = v.replace('서울 본사', '판교 본사'); t.nodeValue = v; });
      var loc = root.querySelector ? root.querySelector('#location') : null;
      if (loc && !loc.getAttribute('data-addr')) {
        loc.setAttribute('data-addr', '1');
        [].forEach.call(loc.querySelectorAll('dt'), function (dt) { var dd = dt.nextElementSibling; var k = dt.textContent.trim(); if (k === '지하철' && dd) dd.textContent = '신분당선 · 경강선 판교역'; if (k === '버스' && dd) { dd.parentNode.removeChild(dd); dt.parentNode.removeChild(dt); } });
        [].forEach.call(loc.querySelectorAll('a[href*="map"]'), function (a) { var h = a.getAttribute('href'); if (h.indexOf('%EA%B5%AC%EB%A1%9C%EA%B5%AC') < 0) return; if (/naver/.test(h)) a.href = 'https://map.naver.com/p/search/' + Q; else if (/kakao/.test(h)) a.href = 'https://map.kakao.com/?q=' + Q; else if (/google/.test(h)) a.href = 'https://www.google.com/maps/search/?api=1&query=' + Q; });
      }
    }
    function pass() { if (document.body) fixText(document.body); }
    if (document.readyState !== 'loading') pass(); else document.addEventListener('DOMContentLoaded', pass);
    var mo = new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) fixText(n); else if (n.nodeType === 3 && n.parentNode) fixText(n.parentNode); }); }); });
    var go = function () { if (document.body) { mo.observe(document.body, { childList: true, subtree: true }); setTimeout(function () { mo.disconnect(); pass(); }, 15000); } };
    if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
    window.addEventListener('load', pass);
  } catch (e) { try { console.warn('kns-addr', e); } catch (x) {} }
})();
