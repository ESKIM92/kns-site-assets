/* 한국케이앤에스 automationkns.com — 새 디자인 공통 읽기 코드 (2026-10-23, 저장소 ESKIM92/kns-homepage-renewal mig/live_build/skin/loader.js)
   사이트 공통 Header Code 에서 불러온다(주소에 커밋 고정). 주소를 보고 세 가지 중 하나를 한다.
   ① 새 디자인 페이지(코드 위젯): 본문은 위젯 안에 있다(자리표시 방식은 10/23 15:xx 대표님 망에서 CDN 왕복이 느려 되돌림). 자리표시(data-kns-page)가 남아 있으면 pages/<이름>.html 에서 받아 붙인다. 본 뒤 상품 상세 틀 · 데이터를 미리 받아 둔다.
   ② 상품 상세(?idx=N, bmode 없음): skin/shell.html + skin/items.json(전 상품 묶음, 한 번 받아 캐시)으로 새 상품 상세 화면을 통째로 붙이고 아임웹 기본 화면은 숨긴다.
      데이터가 없는 상품(새로 등록 등)은 아임웹 기본 화면을 그대로 둔다.
   ③ 그 밖의 옛 페이지(옛 분류 · 회사소개 등): 새 머리 · 메뉴 · 바닥만 두르고 본문은 아임웹 그대로.
   ④ 게시판 /58 · /59 · /60 · /61 · /62(목록 · 글 보기): 아임웹 화면을 읽어 skin/board.html(새 디자인)로 다시 그림. 못 읽으면 ③.
   English 페이지(/467 · /469 · /470)는 보류(대표님 2026-10-16) — 손대지 않는다. 디자인 모드(kns.uriweb.kr)에서는 동작하지 않는다. */
(function () {
  try {
    var H = location.hostname;
    if (H !== 'automationkns.com' && H !== 'www.automationkns.com') return;
    var S = document.currentScript && document.currentScript.src;
    var BASE = window.KNS_SKIN_BASE || (S ? S.replace(/skin\/loader\.js.*$/, '') : '');   // KNS_SKIN_BASE: 시험용 수동 지정
    if (!BASE) return;
    var NEW = ["/", "/101", "/128", "/146", "/15", "/155", "/16", "/164", "/165", "/166", "/167", "/173", "/174", "/175", "/181996915", "/210", "/217", "/339", "/641043139", "/69", "/80", "/82", "/83", "/95", "/971094399", "/applications", "/company", "/discontinued", "/explosion-proof", "/g-indicator", "/g-sensor", "/index", "/mts", "/mts-models", "/pdm", "/pdm-sensors", "/privacy", "/privacy-2020", "/products", "/search", "/substitute"];
    var EX = ["/467", "/469", "/470"];
    var FOOT = 's2026100778463f52bc3a3';   // 아임웹 공통 바닥 섹션(새 바닥으로 대체)
    // 사이트맵의 상품 주소 꼴 /shop_view/번호 → /shop_view/?idx=번호 로 주소만 바꿔(새로 읽지 않음) 새 상품 상세가 뜨게 한다(11/30 — 전에는 예전 아임웹 화면이 떴음)
    try { var _m = /^\/shop_view\/(\d+)\/?$/.exec(location.pathname); if (_m && !/[?&](idx|bmode)=/.test(location.search)) history.replaceState(history.state, '', '/shop_view/?idx=' + _m[1] + (location.search ? '&' + location.search.slice(1) : '') + location.hash); } catch (e) {}
    var q = new URLSearchParams(location.search);
    var p = location.pathname.replace(/\/+$/, '') || '/';
    try { p = decodeURI(p); } catch (e) {}
    var idx = q.get('idx');
    var isNew = NEW.indexOf(p) >= 0 && !idx && !q.has('bmode');
    var isItem = !!idx && /^\d+$/.test(idx) && !q.has('bmode');
    var T0 = performance.now(), logged = false;
    function plog(tag) {  // 속도 진단 기록(이 브라우저의 localStorage 'kns-perf' 에 최근 40건, 서버로 보내지 않음)
      if (logged) return; logged = true;
      try {
        var nav = performance.getEntriesByType('navigation')[0] || {};
        var cdn = performance.getEntriesByType('resource').filter(function (r) { return r.name.indexOf('jsdelivr') >= 0 && /pages\/|shell|item\//.test(r.name); }).map(function (r) { return [r.name.split('/').slice(-1)[0].slice(0, 14), Math.round(r.duration), r.transferSize]; });
        var L = JSON.parse(localStorage.getItem('kns-perf') || '[]');
        L.push({ ts: new Date().toISOString().slice(5, 19), p: p + (idx ? '?idx=' + idx : ''), tag: tag, show: Math.round(performance.now()), ttfb: Math.round(nav.responseStart || 0), act: Math.round(nav.activationStart || 0), vis: document.visibilityState, pre: !!document.prerendering, cdn: cdn.slice(0, 4), ua: (navigator.userAgentData && navigator.userAgentData.mobile) ? 'm' : 'd' });
        localStorage.setItem('kns-perf', JSON.stringify(L.slice(-40)));
      } catch (e) {}
    }
    function release(tag) { var h = document.documentElement; h.className = h.className.replace(/\s*kns-pre/g, ''); plog(tag || 'rel'); }
    function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
    function frag(html) {
      var f = document.createRange().createContextualFragment(html);
      Array.prototype.slice.call(f.querySelectorAll('script')).forEach(function (o) {
        var n = document.createElement('script');
        for (var i = 0; i < o.attributes.length; i++) n.setAttribute(o.attributes[i].name, o.attributes[i].value);
        n.text = o.textContent; o.parentNode.replaceChild(n, o);
      });
      return f;
    }
    function get(u) { return fetch(u, { cache: 'force-cache' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + u); return r.text(); }); }
    var shellP = null;
    function shell() { return shellP || (shellP = get(BASE + 'skin/shell.html').then(function (t) { return t.split('__SKIN_BASE__').join(BASE); })); }
    function fail(e) { try { console.warn('kns-loader', e); } catch (x) {} release(); }

    // 마우스를 올린 링크를 미리 그려 둔다(크롬 · 엣지, 같은 사이트 주소만). 구글 태그는 실제 열릴 때 집계한다.
    try {
      if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules') && !document.querySelector('script[type="speculationrules"]')) {
        var sr = document.createElement('script'); sr.type = 'speculationrules';
        sr.text = JSON.stringify({ prerender: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/admin/*' } }, { not: { href_matches: '/*\\?*bmode=*' } }] }, eagerness: 'moderate' }] });
        document.head.appendChild(sr);
      }
    } catch (e) {}
    if (EX.indexOf(p) >= 0) { release(); return; }

    function stubEl() {
      var L = document.querySelectorAll('[data-kns-page]');
      for (var i = 0; i < L.length; i++) { var sp = L[i].getAttribute('data-kns-path'); if (!sp || sp === p || (p === '/index' && sp === '/')) return L[i]; }
      return null;
    }
    var placed = false;
    function place(st, t) {
      if (placed || document.getElementById('kns-root')) { placed = true; release(); return; }
      placed = true; st.parentNode.insertBefore(frag(t), st); release('new');
    }
    function stub() {  // ① 자리표시 위젯(data-kns-page)이 있으면 본문을 받아 붙인다 → true (본문이 위젯 안에 있는 페이지는 false)
      var st = stubEl();
      if (!st) return false;
      if (document.getElementById('kns-root')) { release(); return true; }
      get(BASE + 'pages/' + st.getAttribute('data-kns-page') + '.html').then(function (t) { place(st, t); }).catch(fail);
      return true;
    }
    var itemsP = null;
    // 받은 묶음은 window.KNS_ITEMS 에 두고 kns:items 를 알린다 — 견적 바구니가 사진 없는 항목(사진 저장 전에 담은 것)의 대표 사진을 여기서 채운다(sub.js fillImgs)
    function items() { return itemsP || (itemsP = fetch(BASE + 'skin/items.json', { cache: 'force-cache' }).then(function (r) { if (!r.ok) throw new Error('items ' + r.status); return r.json(); }).then(function (j) { window.KNS_ITEMS = j; try { document.dispatchEvent(new CustomEvent('kns:items')); } catch (e) {} return j; })); }
    // ⓢ Banner 시리즈 화면 — /banner?s=<슬러그> : 상품 상세 틀(shell-bs)에 시리즈 자료(skin/bs/<슬러그>.json)를 넣어 그린다(2026-11-30)
    var bsSlug = (p === '/banner') ? (q.get('s') || '') : '';
    if (bsSlug && /^[a-z0-9\-]{2,120}$/.test(bsSlug)) {
      var wait = document.createElement('style'); wait.id = 'kns-bs-wait'; wait.textContent = '#kns-wrap,#kns-root{visibility:hidden!important}'; (document.head || document.documentElement).appendChild(wait);
      var unwait = function () { if (wait.parentNode) wait.parentNode.removeChild(wait); };
      Promise.all([get(BASE + 'skin/shell-bs.html').then(function (t) { return t.split('__SKIN_BASE__').join(BASE); }), fetch(BASE + 'skin/bs/' + bsSlug + '.json').then(function (r) { if (!r.ok) throw new Error('bs ' + r.status); return r.json(); })]).then(function (r) {
        ready(function () {
          var data = JSON.stringify({ bs: r[1] });
          var html = r[0].replace('<script id="kd" type="application/json">{}</script>', function () { return '<script id="kd" type="application/json">' + data.replace(/<\/(script)/gi, '<\\/$1') + '</script>'; });
          // 위젯 안의 시리즈 목록 화면을 걷어 내고 그 자리에 시리즈 화면을 붙인다
          var old = document.getElementById('kns-wrap') || document.getElementById('kns-root'), host = old && old.parentNode;
          if (old) host.removeChild(old);
          (host || document.body).appendChild(frag(html));
          unwait(); release('bs');
          try { window.scrollTo(0, 0); } catch (e) {}
        });
      }).catch(function (e) { unwait(); try { console.warn('kns-bs', e); } catch (x) {} ready(function () { release(); }); });
      return;
    }

    if (isNew) {   // 새 디자인 페이지 — 본문은 위젯 안(아임웹 HTML 한 번으로 끝, CDN 왕복 없음). 보고 난 뒤 상품 상세 틀 · 데이터를 미리 받아 둔다
      ready(function () {
        if (!stub()) release();
        setTimeout(function () { shell().catch(function () {}); items().catch(function () {}); }, 2500);
      });
      return;
    }

    if (isItem) {  // ② 상품 상세
      Promise.all([shell(), items()]).then(function (r) {
        var it = r[1][idx];
        if (!it) { release(); return; }   // 데이터 없는 상품 → 아임웹 기본 화면
        var D = {}; D[idx] = it;
        (it.r || []).forEach(function (k) { var s = r[1][k]; if (s) D[k] = { n: s.n, gt: s.gt }; });
        var data = JSON.stringify(D);
        (function () {
          ready(function () {
            if (document.getElementById('kns-root')) { release(); return; }
            var html = r[0].replace('<script id="kd" type="application/json">{}</script>', function () { return '<script id="kd" type="application/json">' + data.replace(/<\/(script)/gi, '<\\/$1') + '</script>'; });
            var missing = false;
            document.addEventListener('kns-item-missing', function () { missing = true; });
            document.body.appendChild(frag(html));
            if (missing) { var w = document.getElementById('kns-wrap'); if (w) w.parentNode.removeChild(w); }
            release('item');
          });
        })();
      }).catch(fail);
      return;
    }

    // ③ 옛 페이지에 새 머리 · 메뉴 · 바닥만
    function skinWrap() { shell().then(function (t) {
      ready(function () {
        if (stub()) return;
        if (document.getElementById('kns-root')) { release(); return; }
        var doc = new DOMParser().parseFromString(t, 'text/html');
        var wrap = doc.getElementById('kns-wrap'), root = doc.getElementById('kns-root');
        if (!wrap || !root) throw new Error('shell');
        var col = null;
        for (var i = 0; i < root.children.length; i++) if (root.children[i].tagName === 'DIV' && !root.children[i].id) { col = root.children[i]; break; }
        if (!col) throw new Error('col');
        var B = wrap.cloneNode(true);
        var main = col.querySelector(':scope > div.wrap'), foot = col.querySelector(':scope > footer');
        if (main) main.parentNode.removeChild(main);
        if (foot) foot.parentNode.removeChild(foot);
        // B: 바닥만
        var rootB = B.querySelector('#kns-root');
        Array.prototype.slice.call(rootB.children).forEach(function (c) { if (!(c.tagName === 'DIV' && !c.id)) rootB.removeChild(c); });
        var colB = rootB.firstElementChild;
        Array.prototype.slice.call(colB.children).forEach(function (c) { if (c.tagName !== 'FOOTER') colB.removeChild(c); });
        Array.prototype.slice.call(B.querySelectorAll('script')).forEach(function (s) { s.parentNode.removeChild(s); });
        colB.style.minHeight = '0';
        var ov = '<style id="kns-skin-css">body.kns-skin .section_wrap:not(#' + FOOT + '):not(#kns-wrap):not(#kns-root):not(#kns-skin-css){display:block!important}body.kns-skin #' + FOOT + '{display:none!important}body.kns-skin #kns-wrap:first-child{margin-bottom:24px}</style>';
        document.body.classList.add('kns-skin');
        var head = doc.head.innerHTML;
        document.body.insertBefore(frag(head + ov + wrap.outerHTML), document.body.firstChild);
        document.body.appendChild(frag(B.outerHTML));
        release('skin');
      });
    }).catch(fail); }

    // ④ 게시판(공지사항 58 · 자료실 59 · CAD 60 · 소프트웨어 61 · 뉴스레터 62) — 아임웹 화면을 읽어 새 디자인으로 다시 그림
    var bm = p.match(/^\/(58|59|60|61|62)$/);
    function txt(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
    function parseBoard(doc, b) {
      var sec = null, S = doc.querySelectorAll('.section_wrap');
      for (var i = 0; i < S.length; i++) if (!S[i].querySelector('#kns-root') && S[i].querySelector('ul.li_body, .view_tit, .board_txt_area')) { sec = S[i]; break; }
      if (!sec) return null;
      var isView = q.get('bmode') === 'view' || !!sec.querySelector('.view_tit');
      var out = { b: b, mode: isView ? 'view' : 'list' };
      if (isView) {
        var h = sec.querySelector('.view_tit'); if (!h) return null;
        var hc = h.cloneNode(true), ce = hc.querySelector('.category'), cat = '', catHref = '';
        if (ce) { cat = txt(ce); var ca = ce.closest('a'); catHref = ca ? ca.getAttribute('href') : ''; (ca || ce).parentNode.removeChild(ca || ce); }
        var V = { title: txt(hc), cat: cat, catHref: catHref, files: [], listHref: '/' + b };
        var body = sec.querySelector('.board_txt_area');
        if (body) { var bc = body.cloneNode(true); Array.prototype.slice.call(bc.querySelectorAll('.file_area')).forEach(function (x) { x.parentNode.removeChild(x); }); V.body = bc.innerHTML; }
        Array.prototype.slice.call(sec.querySelectorAll('.file_area a')).forEach(function (a) {
          var href = a.getAttribute('data-kdl') || a.getAttribute('href') || ''; if (!href || href === '#kdl' || href === '#') return;
          var n = txt(a), m = n.match(/^(.*?)\s*(\d[\d.,]*\s*[KMG]?B)$/i);
          V.files.push({ n: m ? m[1] : n, size: m ? m[2] : '', href: href });
        });
        var st = txt(sec); var md = st.match(/(\d{4})[.\-\/](\d{2})[.\-\/](\d{2})/); if (md) V.date = md[1] + '-' + md[2] + '-' + md[3];
        var mr = st.match(/조회\s*수?\s*:?\s*([\d,]+)/); if (mr) V.read = mr[1];
        var cur = q.get('idx'), nav = [];
        Array.prototype.slice.call(sec.querySelectorAll('a[href*="bmode=view"]')).forEach(function (a) {
          var hh = a.getAttribute('href') || ''; var mi = hh.match(/idx=(\d+)/); if (!mi || mi[1] === cur) return; var t = txt(a); if (!t) return;
          var box = a.closest('li,tr,div'), bt = box ? txt(box) : '';
          nav.push({ t: t.replace(/^(이전\s*글|다음\s*글)\s*/, ''), href: hh, k: /이전/.test(bt) ? 'prev' : /다음/.test(bt) ? 'next' : '' });
        });
        nav.forEach(function (x, i) { var k = x.k || (i === 0 ? 'prev' : 'next'); if (!V[k]) V[k] = { t: x.t, href: x.href }; });
        if (!body && /로그인|회원/.test(st)) V.locked = true;
        out.view = V;
      } else {
        var L = { rows: [], pages: [], cats: [], q: q.get('keyword') || '', cat: q.get('category') || '' }, total = 0;
        Array.prototype.slice.call(sec.querySelectorAll('ul.li_body')).forEach(function (r) {
          var a = r.querySelector('li.tit a.list_text_title') || r.querySelector('li.tit a'); if (!a) return;
          var ca = r.querySelector('li.category a'), no = txt(r.querySelector('li.count')); var n = parseInt(no.replace(/\D/g, ''), 10); if (n > total) total = n;
          L.rows.push({ no: no, nt: /notice/.test(r.className), cat: txt(r.querySelector('li.category')), catHref: ca ? ca.getAttribute('href') : '', title: txt(a), href: /^javascript/.test(a.getAttribute('href') || '') ? '' : (a.getAttribute('href') || ''),
            date: txt(r.querySelector('li.time')), read: (txt(r.querySelector('li.read')).match(/[\d,]+/) || [''])[0], lock: /^javascript/.test(a.getAttribute('href') || '') /* 회원 전용(CAD · 소프트웨어): 아임웹이 로그인 창을 띄우는 글 — 자물쇠 아이콘 자체는 모든 글에 붙어 있어 쓰지 않는다 */, file: !!r.querySelector('.bt-file, .icon-attach, .icon-paperclip, [class*="attach"]') });
        });
        Array.prototype.slice.call(sec.querySelectorAll('ul.pagination li')).forEach(function (li) { var a = li.querySelector('a'); var ph = a ? (a.getAttribute('href') || '') : ''; if (/^javascript/.test(ph)) ph = ''; L.pages.push({ t: txt(li), href: ph, on: /active/.test(li.className), cls: /disabled/.test(li.className) ? 'dis' : '' }); });
        var seen = {};
        Array.prototype.slice.call(sec.querySelectorAll('ul.dropdown-menu li[class*="_category_"]')).forEach(function (li) { var mc = (li.className.match(/_category_(\w+)/) || [])[1]; if (!mc || mc === 'all' || seen[mc]) return; seen[mc] = 1; var n = txt(li); if (!n) return; L.cats.push({ n: n, href: '/' + b + '/?category=' + mc, on: L.cat === mc }); });   // 아임웹 분류 선택 메뉴(전체 분류)
        Array.prototype.slice.call(sec.querySelectorAll('a[href*="category="]')).forEach(function (a) { var hh = a.getAttribute('href') || '', mc = hh.match(/category=([^&]+)/); if (!mc || seen[mc[1]]) return; seen[mc[1]] = 1; var n = txt(a); if (!n) return; L.cats.push({ n: n, href: '/' + b + '/?category=' + mc[1], on: L.cat === mc[1] }); });
        L.total = total || L.rows.filter(function (r) { return !r.nt; }).length;
        L.lockNote = L.rows.some(function (r) { return r.lock; });
        if (!L.rows.length && !/게시물이 없습니다|검색 결과|등록된/.test(txt(sec))) return null;
        out.list = L;
      }
      return out;
    }
    if (bm) {
      get(BASE + 'skin/board.html').then(function (t) { return t.split('__SKIN_BASE__').join(BASE); }).then(function (t) {
        ready(function () {
          if (document.getElementById('kns-root')) { release(); return; }
          var data = null; try { data = parseBoard(document, bm[1]); } catch (e) { try { console.warn('kns-board', e); } catch (x) {} }
          if (!data) { skinWrap(); return; }   // 못 읽으면 머리 · 바닥만 두르고 아임웹 본문 그대로
          window.KNS_BOARD = data;
          document.body.appendChild(frag(t));
          release('board');
        });
      }).catch(function (e) { try { console.warn('kns-board', e); } catch (x) {} skinWrap(); });
      return;
    }

    skinWrap();
  } catch (e) { try { console.warn('kns-loader', e); } catch (x) {} var h = document.documentElement; h.className = h.className.replace(/\s*kns-pre/g, ''); }
})();

/* kns-conv — 묶음 C 전환 신호(2026-10-26, 대표님 10:29 "진행해"). 운영 도메인에서만.
   GA4(G-PN5DES9FT7, GTM-MKGNT73 이 싣는 구글 태그)로 이벤트를 보낸다:
     generate_lead  — /16 문의 저장 성공(kns-inquiry-sent, 저장이 실제로 된 뒤에만 발생)
     chat_start     — 채널톡 상담 생성(ChannelIO onChatCreated, 페이지당 1회)
     contact_phone  — tel: 링크 클릭 / contact_email — mailto: 클릭 / contact_kakao — 카카오톡 링크 클릭
     doc_lead       — 자료 내려받기 전 정보 입력(kns-lead, 고객당 처음 1회)
   Google Ads 전환은 window.KNS_CONV 의 send_to('AW-10866308738/라벨')가 채워진 항목만 보낸다(라벨은 계정에서 전환 항목을 만든 뒤 넣음 — 비어 있으면 GA4 만). */
(function () {
  try {
    if (window.__knsConv) return; window.__knsConv = 1;
    if (!/(^|\.)automationkns\.com$/.test(location.hostname)) return;
    var C = window.KNS_CONV || { lead: '', chat: '', phone: '', email: '', kakao: '' };
    function gt() { window.dataLayer = window.dataLayer || []; if (typeof window.gtag !== 'function') window.gtag = function () { window.dataLayer.push(arguments); }; return window.gtag; }
    var once = {};
    function fire(k, ev, p, one) {
      if (one) { if (once[k]) return; once[k] = 1; }
      try {
        p = p || {}; p.send_to = 'G-PN5DES9FT7'; p.page_path = location.pathname;
        var g = gt(); g('event', ev, p);
        if (C[k]) g('event', 'conversion', { send_to: C[k] });
      } catch (e) { try { console.warn('kns-conv', e); } catch (x) {} }
    }
    document.addEventListener('kns-inquiry-sent', function () { fire('lead', 'generate_lead', { form_name: 'inquiry_16' }); });
    document.addEventListener('kns-lead', function () { fire('doc', 'doc_lead', {}, true); });
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a) return;
      var h = a.getAttribute('href') || '';
      if (/^tel:/i.test(h)) fire('phone', 'contact_phone', { link_url: h.slice(0, 40) });
      else if (/^mailto:/i.test(h)) fire('email', 'contact_email', { link_url: h.slice(0, 60) });
      else if (/(open|pf)\.kakao\.com/i.test(h)) fire('kakao', 'contact_kakao', { link_url: h.slice(0, 80) });
    }, true);
    // 채널톡 콜백은 부팅(아임웹 channel_plugin.js 의 boot) 뒤에 걸어야 유지된다(10/26 시험: 부팅 전 등록은 상담 생성 때 호출되지 않음).
    // → 부팅 전에 한 번, 플러그인 화면(#ch-plugin-script-iframe)이 생긴 뒤 한 번 더 건다(같은 종류 콜백은 덮어써짐).
    function reg() { try { window.ChannelIO('onChatCreated', function () { fire('chat', 'chat_start', { method: 'channeltalk' }, true); }); } catch (e) {} }
    (function ch(n, pre) {
      var ok = typeof window.ChannelIO === 'function';
      if (ok && !pre) { reg(); pre = 1; }
      if (ok && document.getElementById('ch-plugin-script-iframe')) { setTimeout(reg, 300); return; }
      if (n < 120) setTimeout(function () { ch(n + 1, pre); }, 500);
    })(0, 0);
  } catch (e) { try { console.warn('kns-conv', e); } catch (x) {} }
})();

/* kns-src — 문의 유입 경로 자동 기록(2026-10-28, 대표님 13:26 승인). 운영 도메인에서만.
   첫 방문 때 주소의 gclid·gbraid·wbraid 또는 utm_medium=cpc → '구글 광고', 그 외 utm → '캠페인(…)',
   없으면 직전 사이트(referrer)로 구글 검색 / 네이버 / 기타 검색 / 다른 사이트(주소) / 직접 접속 판정.
   브라우저 저장소 kns_src_v1 에 최대 90일 보관(첫 방문 페이지 · 일시 포함), window.KNS_SRC 로 공개.
   ① /16 접수: /ajax/form_add.cm 전송을 가로채 '[홈페이지 문의]'로 시작하는 문의 내용 칸 끝에
      "[유입: … / 첫 페이지 … / 일시 …]" 한 줄 추가(이미 있으면 추가 안 함 — 이중 기록 방지)
   ② 채널톡: 부팅 뒤 updateUser 로 프로필에 유입경로 · 첫페이지 · 첫방문 기록 */
(function () {
  try {
    if (window.__knsSrc) return; window.__knsSrc = 1;
    if (!/(^|\.)automationkns\.com$/.test(location.hostname)) return;
    var K = 'kns_src_v1', NOW = Date.now(), rec = null;
    try { rec = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {}
    if (rec && (!rec.t || NOW - rec.t > 90 * 864e5)) rec = null;
    if (!rec) {
      var q = null; try { q = new URLSearchParams(location.search); } catch (e) {}
      var gv = function (k) { return (q && q.get(k)) || ''; };
      var g = gv('gclid') || gv('gbraid') || gv('wbraid');
      var um = gv('utm_medium').toLowerCase(), us = gv('utm_source');
      var refh = ''; try { refh = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
      var label;
      if (g || um === 'cpc' || um === 'ppc') label = '구글 광고';
      else if (us) label = '캠페인(' + us.slice(0, 20) + (um ? '/' + um.slice(0, 10) : '') + ')';
      else if (!refh || /(^|\.)automationkns\.com$/.test(refh)) label = '직접 접속';
      else if (/(^|\.)google\./.test(refh)) label = '구글 검색';
      else if (/naver\.com$/.test(refh)) label = '네이버';
      else if (/(^|\.)(bing\.com|duckduckgo\.com|daum\.net|search\.yahoo\.com|yandex\.com)$/.test(refh)) label = '기타 검색(' + refh + ')';
      else label = '다른 사이트(' + refh.slice(0, 40) + ')';
      var d = new Date(NOW + 9 * 3600e3);
      rec = { t: NOW, label: label, pg: (location.pathname.replace(/\/+$/, '') || '/').slice(0, 60), at: d.toISOString().slice(0, 16).replace('T', ' '), g: String(g).slice(0, 20) };
      try { localStorage.setItem(K, JSON.stringify(rec)); } catch (e) {}
    }
    window.KNS_SRC = rec;
    var line = '[유입: ' + rec.label + ' / 첫 페이지 ' + rec.pg + ' / ' + rec.at + (rec.g ? ' / gclid ' + rec.g : '') + ']';
    var OF = window.fetch;
    window.fetch = function (u, o) {
      try {
        if (typeof u === 'string' && u.indexOf('/ajax/form_add.cm') >= 0 && o && typeof o.body === 'string') {
          var b = new URLSearchParams(o.body), hit = '';
          b.forEach(function (v, k) { if (!hit && v.indexOf('[홈페이지 문의]') === 0 && v.indexOf('[유입:') < 0) hit = k; });
          if (hit) { b.set(hit, b.get(hit) + '\n\n' + line); o.body = b.toString(); }
        }
      } catch (e) { try { console.warn('kns-src', e); } catch (x) {} }
      return OF.apply(this, arguments);
    };
    (function chUp(n) {
      if (typeof window.ChannelIO !== 'function') { if (n < 90) setTimeout(function () { chUp(n + 1); }, 1000); return; }
      try {
        window.ChannelIO('updateUser', { profile: { '유입경로': rec.label, '첫페이지': rec.pg, '첫방문': rec.at } }, function (err) {
          if (err && n < 90) setTimeout(function () { chUp(n + 10); }, 5000);
        });
      } catch (e) {}
    })(0);
  } catch (e) { try { console.warn('kns-src', e); } catch (x) {} }
})();

/* kns-item — 상품 상세 · 시리즈 식별(2026-10-29 대표님 승인). GA4 표준 전자상거래 이벤트 view_item 으로
   상품 번호(p<idx>)·시리즈(s:<이름>)를 보낸다 → GA4 '항목' 보고서의 itemId 로 어떤 제품을 봤는지 집계 가능.
   페이지 조회수에는 영향 없음(별도 이벤트). 운영 도메인에서만, 같은 항목은 체류 중 1회. */
(function () {
  try {
    if (window.__knsItem) return; window.__knsItem = 1;
    if (!/(^|\.)automationkns\.com$/.test(location.hostname)) return;
    function gt() { window.dataLayer = window.dataLayer || []; if (typeof window.gtag !== 'function') window.gtag = function () { window.dataLayer.push(arguments); }; return window.gtag; }
    var sent = {};
    function send(id, nm) {
      if (!id || sent[id]) return; sent[id] = 1;
      try { gt()('event', 'view_item', { send_to: 'G-PN5DES9FT7', items: [{ item_id: String(id).slice(0, 40), item_name: String(nm || '').slice(0, 80) }] }); } catch (e) {}
    }
    function scan() {
      var q = null; try { q = new URLSearchParams(location.search); } catch (e) {}
      var idx = q && q.get('idx');
      if (idx && /^\d+$/.test(idx)) send('p' + idx, (window.KNS_ITEMS && window.KNS_ITEMS[idx] && window.KNS_ITEMS[idx].n) || (document.title || '').split(/\s[|—:]\s/)[0].trim());   // 탭 제목에 품목명이 붙어도(11/30) 항목 이름은 상품명 그대로
      var m = (location.hash || '').match(/[#&]s=([A-Za-z0-9._%-]{2,30})/);
      if (m) { var s = m[1]; try { s = decodeURIComponent(s); } catch (e) {} send('s:' + s, s); }
    }
    setTimeout(scan, 2500);
    addEventListener('hashchange', function () { setTimeout(scan, 300); });
  } catch (e) { try { console.warn('kns-item', e); } catch (x) {} }
})();

/* kns-case-side — 왼쪽 메뉴 '현장 적용 사례' 배너(2026-10-29 대표님 13:13 "이걸로 진행" 승인).
   '전체 제품 라인업' 버튼(.cat h3) 바로 아래에 정사각형 사진(skin/img/case-banner.jpg, 대표님 제공 생성 이미지)
   + '설비 도입 실적 / 현장 적용 사례' 두 줄 배너(버튼 없음, 13:39 대표님) — 4.5초마다 빛이 지나가고 사진 테두리가 은은하게 빛남(움직임 줄이기 설정이면 정지) → /15. 왼쪽 메뉴가 있는 모든 화면에 한 번만.
   /15(적용사례 자체) · English 페이지는 넣지 않는다. 클릭은 GA4 select_content(content_type=side_case). */
(function () {
  try {
    if (window.__knsCaseSide) return; window.__knsCaseSide = 1;
    if (!/(^|\.)automationkns\.com$/.test(location.hostname)) return;
    var S = document.currentScript && document.currentScript.src;
    var BASE = window.KNS_SKIN_BASE || (S ? S.replace(/skin\/loader\.js.*$/, '') : '');
    if (!BASE) return;
    var p = location.pathname.replace(/\/+$/, '') || '/';
    if (p === '/15' || ['/467', '/469', '/470'].indexOf(p) >= 0) return;
    var K = '#kns-root .cat a.kcs';
    var IMG = BASE + 'skin/img/case-banner.jpg';
    // 11/2 10:16 대표님 "진행해": 사진 위 · 제목 아래 카드형(이달의 주요 제품 카드와 같은 문법) — 사진 천천히 확대 · 빛 지나감 · 라벨 점 깜빡임 · 네이비 원 화살표
    var CSS = K + '{position:relative;display:block;margin:10px 6px 12px;padding:76px 12px 10px;box-sizing:border-box;border-radius:8px;overflow:hidden;isolation:isolate;text-decoration:none;color:#0B2545;background:#fff;border:1px solid #C9DDF2;box-shadow:0 3px 10px rgba(11,37,69,.10);transition:box-shadow .25s ease,transform .25s ease,border-color .25s ease}'
      + K + '::before{content:"";position:absolute;left:0;right:0;top:0;height:68px;z-index:-1;background:url(' + IMG + ') 50% 42%/cover no-repeat #eaf3fd;transform-origin:50% 60%;animation:kcsZoom 10s ease-in-out infinite alternate}'
      + K + '::after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;pointer-events:none;background:linear-gradient(105deg,rgba(255,255,255,0) 42%,rgba(255,255,255,.65) 50%,rgba(255,255,255,0) 58%) 220% 0/300% 100% no-repeat;animation:kcsShine 5s ease-in-out 1s infinite}'
      + '@keyframes kcsZoom{from{transform:scale(1)}to{transform:scale(1.1)}}'
      + '@keyframes kcsShine{0%{background-position:220% 0}35%,100%{background-position:-120% 0}}'
      + K + ':hover,' + K + ':focus-visible{transform:translateY(-2px);border-color:#0070C0;box-shadow:0 10px 22px rgba(0,112,192,.25);color:#0B2545}'
      + K + ' small{position:absolute;left:8px;top:48px;z-index:1;display:inline-flex;align-items:center;gap:4px;padding:2px 8px 2px 7px;border-radius:10px;background:#FFC83D;color:#0B2545;font-size:10px;font-weight:800;line-height:1.4;white-space:nowrap;box-shadow:0 2px 6px rgba(11,37,69,.25)}'
      + K + ' small::before{content:"";width:6px;height:6px;border-radius:50%;background:#0B2545;animation:kcsDot 1.6s ease-in-out infinite}'
      + '@keyframes kcsDot{0%,100%{opacity:1}50%{opacity:.25}}'
      + K + ' b{display:flex;align-items:center;justify-content:space-between;font-size:16.5px;font-weight:800;line-height:1.2;letter-spacing:-.04em;color:#0B2545;white-space:nowrap}'
      + K + ' b::after{content:"\\203A";flex:0 0 20px;height:20px;border-radius:50%;background:#0B2545;color:#FFC83D;font-size:15px;line-height:18px;text-align:center;font-weight:700;transition:transform .25s ease,background .25s ease,color .25s ease}'
      + K + ':hover b::after,' + K + ':focus-visible b::after{transform:translateX(3px);background:#0070C0;color:#fff}'
      + '@media (prefers-reduced-motion:reduce){' + K + ',' + K + '::before,' + K + '::after,' + K + ' small::before,' + K + ' b::after{transition:none;animation:none}' + K + '::after{display:none}}';
    function put() {
      var h = document.querySelector('#kns-root .cat h3');
      if (!h) return false;
      if (document.querySelector('#kns-root .cat a.kcs')) return true;
      if (!document.getElementById('kns-case-side-css')) { var st = document.createElement('style'); st.id = 'kns-case-side-css'; st.textContent = CSS; document.head.appendChild(st); }
      var a = document.createElement('a');
      a.className = 'kcs'; a.href = '/15'; a.title = '현장 적용 사례 보기';
      a.innerHTML = '<small>설비 도입 실적</small><b>현장 적용 사례</b>';   // 대표님 13:39: 두 줄 유지 · 버튼 없음 · 움직임(빛 지나감 · 사진 테두리 빛)
      a.addEventListener('click', function () {
        try { window.dataLayer = window.dataLayer || []; var g = typeof window.gtag === 'function' ? window.gtag : function () { window.dataLayer.push(arguments); }; g('event', 'select_content', { send_to: 'G-PN5DES9FT7', content_type: 'side_case', content_id: p }); } catch (e) {}
      });
      h.parentNode.insertBefore(a, h.nextSibling);
      return true;
    }
    if (put()) return;
    var mo = new MutationObserver(function () { if (put()) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 20000);
  } catch (e) { try { console.warn('kns-case-side', e); } catch (x) {} }
})();

/* kns-micro — 세부 행동 측정 · 홈 보강(2026-11-03 대표님 17:43 "개선할 게 있으면 진행, 지속 개선"). 운영 도메인에서만.
   ① 견적 바구니 담기(kns_quote_v1 변화, kns:quotechange) → GA4 add_to_cart{items:[{item_id:형번, item_name}]} — 가격 없음, Ads 전환 아님.
      GA4 '항목' 보고서에서 형번별 담기 수를 바로 봄(맞춤 측정기준 등록 불필요).
   ② 자료 내려받기 1건마다(kns-lead-dl) → GA4 doc_download{link_url} — 어떤 데이터시트 · 카탈로그가 받아지는지(내장 측정기준 '링크 URL').
   ③ 홈(/ · /index): 렌더 제목을 'AutomationKNS' → 회사 · 지위 · 품목이 드러나는 제목(검색 결과 제목 후보), 이달의 주요 제품 카드 위쪽 파란 선이 차례로 지나가는 은은한 움직임(9초 주기, 마우스 올리면 사진 1.06배; v145 시안 — 대표님 10/29 "과하지 않게").
   움직임 줄이기 설정이면 정지. */
(function () {
  try {
    if (window.__knsMicro) return; window.__knsMicro = 1;
    if (!/(^|\.)automationkns\.com$/.test(location.hostname)) return;
    function gt() { window.dataLayer = window.dataLayer || []; if (typeof window.gtag !== 'function') window.gtag = function () { window.dataLayer.push(arguments); }; return window.gtag; }
    function ev(n, p) { try { p = p || {}; p.send_to = 'G-PN5DES9FT7'; p.page_path = location.pathname; gt()('event', n, p); } catch (e) {} }
    var QK = 'kns_quote_v1';
    function codes() { try { return (JSON.parse(localStorage.getItem(QK) || '[]') || []).map(function (x) { return { c: x.c, n: x.n || '' }; }); } catch (e) { return []; } }
    var prev = codes().map(function (x) { return x.c; });
    document.addEventListener('kns:quotechange', function () {
      var now = codes(), added = now.filter(function (x) { return prev.indexOf(x.c) < 0; });
      prev = now.map(function (x) { return x.c; });
      added.forEach(function (x) { ev('add_to_cart', { items: [{ item_id: String(x.c).slice(0, 60), item_name: String(x.n || x.c).slice(0, 90) }] }); });
    });
    document.addEventListener('kns-lead-dl', function (e) { var u = e && e.detail && e.detail.u; if (u) ev('doc_download', { link_url: String(u).slice(0, 300) }); });
    var p = location.pathname.replace(/\/+$/, '') || '/';
    if (p === '/' || p === '/index') {
      var T = '한국케이앤에스(주) | JTEKT·SIKO 공식 대리점 엔코더·PLC';
      var setT = function () { if (document.title !== T) document.title = T; };
      setT(); setTimeout(setT, 1500); setTimeout(setT, 5000);
      var B = '#kns-root #bTrk .bn a.ad';
      var css = B + '::after{content:"";position:absolute;left:0;top:0;height:3px;width:0;background:linear-gradient(90deg,#0070C0,#3FA0E6);border-radius:3px 3px 0 0;z-index:3;pointer-events:none;animation:kfBar 9s ease-in-out infinite}'
        + '#kns-root #bTrk .bn:nth-child(2) a.ad::after{animation-delay:.35s}#kns-root #bTrk .bn:nth-child(3) a.ad::after{animation-delay:.7s}#kns-root #bTrk .bn:nth-child(4) a.ad::after{animation-delay:1.05s}#kns-root #bTrk .bn:nth-child(5) a.ad::after{animation-delay:1.4s}#kns-root #bTrk .bn:nth-child(6) a.ad::after{animation-delay:1.75s}#kns-root #bTrk .bn:nth-child(7) a.ad::after{animation-delay:2.1s}#kns-root #bTrk .bn:nth-child(8) a.ad::after{animation-delay:2.45s}'
        + '@keyframes kfBar{0%{width:0;opacity:1}10%{width:100%;opacity:1}22%{width:100%;opacity:0}100%{width:100%;opacity:0}}'
        + B + '>.p107-art{transition:transform .35s ease!important}'
        + B + ':hover>.p107-art,' + B + ':focus-visible>.p107-art{transform:scale(1.06)!important}'
        + B + ':hover{box-shadow:0 8px 18px rgba(0,112,192,.16)!important}'
        + B + ':hover::after{animation:none;width:100%;opacity:1}'
        + '@media (prefers-reduced-motion:reduce){' + B + '::after{animation:none;display:none}' + B + '>.p107-art{transition:none!important}}';
      var st = document.createElement('style'); st.id = 'kns-micro-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
    }
  } catch (e) { try { console.warn('kns-micro', e); } catch (x) {} }
})();

/* kns-banner-idx — 상단 검색창(공통 색인 KSI)에 Banner 시리즈 · 형번 추가 + /banner#q= 받기 (2026-11-30 대표님 11:07 지적:
   "상단 검색창에 S15S 를 치면 아무것도 안 나온다"). 색인(search-index)이 로드된 뒤 skin/banner-index.json 을 받아 KSI 에 더한다. */
(function () {
  try {
    if (window.__knsBnIdx) return; window.__knsBnIdx = 1;
    var S = document.currentScript && document.currentScript.src;
    var BASE = window.KNS_SKIN_BASE || (S ? S.replace(/skin\/loader\.js.*$/, '') : '');
    var st = 0;
    function iq(n) { return '/16?t=quote&s=' + encodeURIComponent(n) + '&q=' + encodeURIComponent('Banner ' + n + ' 문의드립니다.'); }
    var dataP = null;
    function data() { return dataP || (dataP = fetch(BASE + 'skin/banner-index.json').then(function (r) { return r.json(); })); }
    function add() {
      if (st || !window.KSI || !window.KSI.push) return; st = 1;
      data().then(function (d) {
        var have = {}; window.KSI.forEach(function (e) { if (e.b === 'Banner') have[String(e.n).toUpperCase()] = 1; });
        var A = [];
        (d.s || []).forEach(function (x) {
          var n = x.pop ? x[0] : x, sl = x.pop ? x[1] : '';
          var k = [n], f = n.split(/\s+/)[0]; if (f && f !== n && /[0-9A-Z]/.test(f) && f.length >= 2) k.push(f);
          A.push({ t: 'c', n: n, d: 'Banner 시리즈 — 형번 목록 · 문의', b: 'Banner', c: 'Banner 전 시리즈', u: sl ? '/banner?s=' + sl : '/banner#q=' + encodeURIComponent(n), iq: iq(n), k: k });
        });
        (d.m || []).forEach(function (m) {
          if (have[String(m[0]).toUpperCase()]) return;
          var g = (d.g || [])[m[1]] || '';
          A.push({ t: 'm', n: m[0], d: (m[2] || 'Banner') + (g ? ' · ' + g : ''), b: 'Banner 공식 사이트 표기', u: iq(m[0]), iq: iq(m[0]), k: [m[0]] });
        });
        window.KSI.push.apply(window.KSI, A); window.__knsBnIdx = A.length;
        // 이미 입력 중이면 결과를 다시 그리게 한다
        var a = document.activeElement; if (a && a.tagName === 'INPUT' && a.value) { try { a.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} }
        try { document.dispatchEvent(new Event('ksi-banner')); } catch (e) {}
        // 검색 결과 화면(/search)은 색인 로드 직후 이미 그려졌으므로 다시 그리게 한다
        if (/^\/search\/?$/.test(location.pathname)) { try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {} }
      }).catch(function () { st = 0; dataP = null; });
    }
    document.addEventListener('ksi', add);
    var n = 0, tm = setInterval(function () { add(); if (st || ++n > 240) clearInterval(tm); }, 500);
    // /banner 시리즈 카드 → 시리즈 화면(/banner?s=슬러그)으로 연결(2026-11-30 "전체 적용")
    if (/^\/banner\/?$/.test(location.pathname) && !/[?&]s=/.test(location.search)) {
      var c4 = 0, t4 = setInterval(function () {
        var cards = document.querySelectorAll('#kns-root .bn-c'); if (!cards.length) { if (++c4 > 80) clearInterval(t4); return; } clearInterval(t4);
        data().then(function (d) {
          var map = {}; (d.s || []).forEach(function (x) { if (x.pop && x[1]) map[x[0]] = x[1]; });
          var st4 = document.createElement('style'); st4.textContent = '#kns-root .bn-c a.bn-l{display:contents;color:inherit;text-decoration:none;cursor:pointer}#kns-root .bn-c a.bn-l:hover b{color:#0070C0;text-decoration:underline}'; document.head.appendChild(st4);
          [].forEach.call(cards, function (c) {
            var b = c.querySelector('b'); if (!b || c.querySelector('a.bn-l')) return; var sl = map[b.textContent]; if (!sl) return;
            var a = document.createElement('a'); a.className = 'bn-l'; a.href = '/banner?s=' + sl; a.title = b.textContent + ' 형번 목록 보기';
            var first = c.firstElementChild; c.insertBefore(a, first);
            while (a.nextSibling && a.nextSibling !== b.nextSibling && !(a.nextSibling.tagName === 'A')) a.appendChild(a.nextSibling);
          });
        });
      }, 250);
    }
    // /banner 검색칸: 형번을 넣으면 정확한 형번 줄(형번 · 사양 한 줄 · 문의)을 카드 위에 보여 준다
    if (/^\/banner\/?$/.test(location.pathname)) {
      var norm = function (x) { return String(x || '').toUpperCase().replace(/[\s\-\/._()]+/g, ''); }, esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      var c3 = 0, t3 = setInterval(function () {
        var i = document.getElementById('bnq'); if (!i) { if (++c3 > 80) clearInterval(t3); return; } clearInterval(t3);
        var box = document.createElement('div'); box.id = 'bnm'; box.hidden = true;
        var css = document.createElement('style'); css.textContent = '#kns-root #bnm{margin:12px 0 0;border:1px solid #BDD7EE;border-radius:10px;background:#fff;overflow:hidden}#kns-root #bnm h4{margin:0;padding:8px 14px;background:#EEF5FB;color:#1F3A5F;font-size:13.5px;font-weight:800}#kns-root #bnm .r{display:flex;gap:10px;align-items:center;padding:8px 14px;border-top:1px solid #E1E9F0;font-size:13.5px}#kns-root #bnm .r b{color:#0B2545;white-space:nowrap}#kns-root #bnm .r span{flex:1;min-width:0;color:#5E6B78;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#kns-root #bnm .r a{flex:none;padding:4px 12px;border-radius:7px;border:1px solid #0070C0;color:#0070C0;font-weight:700;text-decoration:none}#kns-root #bnm p{margin:0;padding:8px 14px;border-top:1px solid #E1E9F0;font-size:12.5px;color:#5E6B78}@media (max-width:767px){#kns-root #bnm .r{flex-wrap:wrap}#kns-root #bnm .r span{flex-basis:100%;order:3;white-space:normal}}';
        document.head.appendChild(css);
        var dq = document.getElementById('bndq'); (dq || i.parentElement).insertAdjacentElement('afterend', box);
        var run = function () {
          var v = norm(i.value); if (v.length < 3) { box.hidden = true; return; }
          data().then(function (d) {
            if (norm(i.value) !== v) return;
            var M = d.m || [], ex = [], pre = [], inc = [];
            for (var k = 0; k < M.length; k++) { var nk = M[k]._n || (M[k]._n = norm(M[k][0])); if (nk === v) ex.push(M[k]); else if (nk.indexOf(v) === 0) pre.push(M[k]); else if (v.length >= 4 && nk.indexOf(v) > 0) inc.push(M[k]); }
            var all = ex.concat(pre, inc); if (!all.length) { box.hidden = true; return; }
            var h = '<h4>형번 ' + all.length + '건' + (all.length > 30 ? ' (앞 30건 표시 — 형번을 더 길게 넣으면 좁혀집니다)' : '') + '</h4>';
            all.slice(0, 30).forEach(function (m) { var g = (d.g || [])[m[1]] || ''; h += '<div class="r"><b>' + esc(m[0]) + '</b><span title="' + esc(m[2]) + '">' + esc(m[2] || g) + '</span><a href="' + iq(m[0]) + '">문의</a></div>'; });
            box.innerHTML = h + '<p>형번 · 사양 문구는 Banner 공식 사이트 표기입니다. 납기 · 가격은 문의로 회신드립니다.</p>'; box.hidden = false;
          });
        };
        i.addEventListener('input', run); if (i.value) run();
      }, 250);
    }
    // /banner#q=시리즈명 → 그 화면의 검색칸에 넣어 바로 보여 준다
    if (/^\/banner\/?$/.test(location.pathname) && /[#&]q=/.test(location.hash)) {
      var q = decodeURIComponent((location.hash.match(/[#&]q=([^&]*)/) || [])[1] || ''), c = 0;
      var t2 = setInterval(function () {
        var i = document.getElementById('bnq');
        if (i) { clearInterval(t2); i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); }
        else if (++c > 60) clearInterval(t2);
      }, 250);
    }
  } catch (e) { try { console.warn('kns-banner-idx', e); } catch (x) {} }
})();

/* kns-ny2027 — 홈 새해 팝업(2026-12-30, 대표님 승인). 기존 KOYO→JTEKT 팝업(#kpop, feat/v74)에 새해 장을 1장째로 넣고 KOYO 안내는 2장째.
   2027-01-17 00:00(한국 시각)부터 자동 중지, 2027-01-04부터 휴무 줄 숨김. 오늘 하루 보지 않기 · 세션 1회는 기존 규칙(kns_pop_hide_ · kns_pop_seen_) 그대로. */
(function () {
  try {
    var A = 'https://cdn.jsdelivr.net/gh/ESKIM92/kns-site-assets@27bd643706fa6dfb5fc7d7632506a30cb632e243/img/ny2027/';
    var now = Date.now(), END = Date.parse('2027-01-17T00:00:00+09:00'), WORK = Date.parse('2027-01-04T00:00:00+09:00');
    if (now >= END) return;
    var ID = 'ny2027';
    function hidden(id) { try { var t = +localStorage.getItem('kns_pop_hide_' + id); return t && t > Date.now(); } catch (x) { return false; } }
    function seen(id) { try { return sessionStorage.getItem('kns_pop_seen_' + id) === '1'; } catch (x) { return false; } }
    if ((hidden(ID) || seen(ID)) && location.hash !== '#popup') return;
    function ga(label) { try { (window.dataLayer = window.dataLayer || []).push({ event: 'select_content', content_type: 'ny_popup', item_id: label }); if (window.gtag) window.gtag('event', 'select_content', { content_type: 'ny_popup', item_id: label }); } catch (x) {} }
    var R = '#B00E26';
    var css = '#kpop .kp-pane[data-id=ny2027]{text-align:center;word-break:keep-all}'
      + '#kpop .kny-img{display:block;width:100%;height:auto;aspect-ratio:560/300;object-fit:cover;background:#eee}'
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
      + '@media(max-width:600px){#kpop .kny-b{padding:18px 18px 0;gap:12px}#kpop .kny-b h2{font-size:21px}#kpop .kny-m{font-size:14px}#kpop .kny-i{font-size:13px}#kpop .kny-i b+span+b{margin-left:10px}#kpop .kny-a{display:grid;grid-template-columns:1fr 1fr;gap:8px}#kpop .kny-a a{padding:0 8px;height:48px}#kpop .kny-seal{width:58px;height:69px}#kpop .kny-y{font-size:16px}#kpop .kny-c a{font-size:13px;height:32px}}';
    var chips = [['엔코더', '/80'], ['세이프티', '/164'], ['PLC와 카운터', '/69'], ['센서와 검사기', '/g-sensor'], ['인디케이터', '/g-indicator']];
    var hol = now < WORK ? '<div><b>휴무</b><span>12.31(목) ~ 1.3(일)</span><b>업무 시작</b><span>1.4(월)</span></div>' : '';
    var pane = '<section class="kp-pane" data-id="ny2027">'
      + '<a href="/products" data-kpgo data-kny="image"><img class="kny-img" src="' + A + 'newyear-2027-hq.jpg" alt="KNS 안전모를 쓴 붉은 양 인형 옆에서 레이저로 2027을 새기는 장면" width="1577" height="845"></a>'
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
