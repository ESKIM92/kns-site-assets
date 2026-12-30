/* 운영 게시판(공지사항 /58 · 뉴스레터 /62 · 자료실 /59 · CAD /60 · 소프트웨어 /61) 새 디자인 그리기 (2026-10-23)
   데이터는 skin/loader.js 가 아임웹 게시판 화면을 읽어 window.KNS_BOARD 에 넣어 준다(목록 · 글 보기).
   목록 · 분류 · 검색 · 쪽 넘김 · 글 보기 · 첨부 내려받기는 모두 아임웹 원래 주소를 그대로 쓴다(글 · 파일은 아임웹에 있음).
   미리보기(board.html)의 v58js 를 대신한다. */
(function () {
  var B = window.KNS_BOARD; if (!B) return;
  var M = document.getElementById('main'); if (!M) return;
  var ORDER = ['58', '62', '59', '60', '61'];
  var NAMES = { '58': '공지사항', '62': '뉴스레터', '59': '자료실', '60': 'CAD', '61': '소프트웨어' };
  var DESC = { '58': '한국케이앤에스(주) 소식과 안내', '62': '매주 한 제품을 골라 쓰임새와 고르는 법을 정리합니다', '59': '제품 카탈로그 · 매뉴얼 · 데이터시트를 내려받을 수 있습니다', '60': '취급 제품 2D · 3D CAD 도면', '61': '설정 · 통신용 소프트웨어' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var b = B.b, name = B.name || NAMES[b] || '게시판';
  function tabs() { return '<div class="bd-tabs">' + ORDER.map(function (k) { return '<a class="bd-tab' + (k === b ? ' on' : '') + '" href="/' + k + '">' + esc(NAMES[k]) + '</a>'; }).join('') + '</div>'; }
  function hd() { return '<nav class="crumb" aria-label="현재 위치"><a href="/">홈</a><i>›</i><a href="/59">고객 지원</a><i>›</i><b>' + esc(name) + '</b></nav>'; }

  // 뉴스레터 최근 호 카드 (2026-12-30)
  var NLB = 'https://cdn.jsdelivr.net/gh/ESKIM92/kns-site-assets@0b4ff2e9a8a480c4dd61cd522edbda1b09551342/newsletter/weekly/';
  var NL = [
    ['177487875', '12월 28일', '앱솔루트 엔코더', 'SIKO WV36M/CAN, WH58MR', '20261228_wv36m-wh58mr'],
    ['177487871', '12월 21일', '탭 미가공 검출기', 'Micro-Fix NT-1', '20261221_nt-1'],
    ['177487867', '12월 14일', '방폭 스위치', 'IDEM HLM-ARL-EX, WM2-EX', '20261214_idem-ex'],
    ['177487848', '11월 30일', '안전 경사계', 'SIKO IMS365R', '20261130_ims365r'],
    ['177487843', '11월 23일', '와이어 엔코더', 'SIKO SG21, SG5', '20261123_sg21-sg5'],
    ['177487820', '11월 16일', '프로그래머블 캠', 'JTEKT JX-CAM', '20261116_jx-cam']
  ];
  function nlCards(cur, title) {
    var items = NL.filter(function (n) { return n[0] !== cur; });
    if (!items.length) return '';
    return '<div style="margin:0 0 22px"><h2 style="margin:0 0 12px;font-size:17px;font-weight:700">' + esc(title) + '</h2>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px">'
      + items.map(function (n) {
        return '<a href="/62/?bmode=view&idx=' + n[0] + '" style="display:flex;flex-direction:column;border:1px solid #DCE3EA;border-radius:6px;overflow:hidden;background:#fff;color:inherit;text-decoration:none">'
          + '<img src="' + NLB + n[4] + '_thumb.jpg" alt="' + esc(n[2] + ' ' + n[3] + ' 뉴스레터') + '" loading="lazy" style="display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-bottom:1px solid #EEF1F4">'
          + '<span style="padding:10px 12px 12px;display:flex;flex-direction:column;gap:3px"><small style="font-size:12px;color:#B00E26;font-weight:700">' + esc(n[1]) + '</small>'
          + '<b style="font-size:15px;line-height:1.35">' + esc(n[2]) + '</b><span style="font-size:12.5px;color:#5E6B78;line-height:1.4">' + esc(n[3]) + '</span></span></a>';
      }).join('') + '</div></div>';
  }
  function list() {
    var L = B.list || {}, rows = L.rows || [];
    var html = rows.map(function (r) {
      return '<div class="bd-row' + (r.nt ? ' nt' : '') + '"><span class="bno">' + (r.nt ? '<span title="공지">📌</span>' : esc(r.no || '')) + '</span>'
        + '<span class="bct">' + (r.cat ? (r.catHref ? '<a href="' + esc(r.catHref) + '"><span>' + esc(r.cat) + '</span></a>' : '<span>' + esc(r.cat) + '</span>') : '') + '</span>'
        + '<span class="btt">' + (r.href ? '<a href="' + esc(r.href) + '">' + esc(r.title) + '</a>' : '<span class="btt-lock">' + esc(r.title) + ' <i title="회원 전용 자료">🔒</i></span><a class="bd-req" href="/16?t=etc">자료 요청</a>') + (r.file ? '<i>첨부</i>' : '') + '</span>'
        + '<span class="bdt">' + esc(r.date || '') + '</span><span class="brd">' + esc(r.read || '') + '</span></div>';
    }).join('');
    var cats = (L.cats || []);
    var catHtml = '<a class="bd-cat' + (L.cat ? '' : ' on') + '" href="/' + b + '">전체' + (L.total ? ' ' + esc(L.total) : '') + '</a>' + cats.map(function (c) { return '<a class="bd-cat' + (c.on ? ' on' : '') + '" href="' + esc(c.href) + '">' + esc(c.n) + '</a>'; }).join('');
    var pg = (L.pages || []).map(function (p) { var t = /^prev/i.test(p.t) ? '‹' : /^next/i.test(p.t) ? '›' : p.t; return p.href && !p.on ? '<a href="' + esc(p.href) + '"' + (p.cls ? ' class="' + esc(p.cls) + '"' : '') + '>' + esc(t) + '</a>' : '<span class="' + (p.on ? 'on' : 'dis') + '">' + esc(t) + '</span>'; }).join('');
    M.innerHTML = hd() + '<section class="card"><div class="bd-hd"><div><h1>' + esc(name) + '</h1><p>' + esc(DESC[b] || '') + '</p></div>' + tabs() + '</div>'
      + '<div class="bd-tool"><div class="bd-cats">' + catHtml + '</div><form class="bd-search" action="/' + b + '" method="get" role="search"><input class="bd-q" type="search" name="keyword" placeholder="제목 검색" value="' + esc(L.q || '') + '" aria-label="' + esc(name) + ' 검색"><button type="submit" class="bd-qb">검색</button></form></div>'
      + (L.q ? '<p class="note" style="margin:0 0 10px">“' + esc(L.q) + '” 검색 결과 · <a href="/' + b + '">전체 보기</a></p>' : '')
      + (L.lockNote ? '<p class="note bd-locknote">🔒 표시 자료는 회원 전용입니다. 회원 기능은 준비 중이니 필요한 자료는 <a href="/16?t=etc">자료 요청</a>으로 알려 주세요 — 담당자가 바로 보내 드립니다.</p>' : '')
      + (b === '62' && !L.q && !L.cat && !/[?&]page=[2-9]/.test(location.search) ? nlCards('', '최근 뉴스레터') : '')
      + '<div class="bd-list"><div class="bd-row h"><span class="bno">No</span><span class="bct">카테고리</span><span class="btt">제목</span><span class="bdt">작성일</span><span class="brd">조회</span></div>'
      + (html || '<div class="bd-row"><span></span><span></span><span class="btt">' + (L.q ? '검색 결과가 없습니다' : '등록된 글이 없습니다') + '</span></div>') + '</div>'
      + (pg ? '<div class="bd-pg">' + pg + '</div>' : '')
      + '<p class="note" style="margin-top:14px">찾는 자료가 없으면 형번을 알려 주세요 — 제조사 최신 자료로 보내 드립니다 · <a href="/16?t=etc">자료 요청</a></p></section>';
  }
  function view() {
    var V = B.view || {};
    var files = (V.files || []).map(function (f) { return '<a href="' + esc(f.href) + '" target="_blank" rel="noopener">⤓ ' + esc(f.n) + (f.size ? ' <small>' + esc(f.size) + '</small>' : '') + '</a>'; }).join('');
    M.innerHTML = hd() + '<section class="card bd-view"><div class="bd-hd" style="margin-bottom:6px"><div>' + (V.cat ? (V.catHref ? '<a class="chip" href="' + esc(V.catHref) + '">' + esc(V.cat) + '</a>' : '<span class="chip">' + esc(V.cat) + '</span>') : '') + '<h1>' + esc(V.title) + '</h1></div>' + tabs() + '</div>'
      + '<div class="bd-meta">' + (V.date ? '<span>작성 ' + esc(V.date) + '</span>' : '') + (V.read ? '<span>조회 ' + esc(V.read) + '</span>' : '') + '</div>'
      + '<div class="bd-body">' + (V.body || '<p>본문이 없습니다.</p>') + '</div>'
      + (files ? '<div class="bd-files"><b>첨부 파일 ' + (V.files || []).length + '개</b>' + files + '</div>' : '')
      + (V.locked ? '<div class="bd-files"><b>회원 전용 자료</b><p style="margin:0;font-size:14px">이 자료는 회원 전용입니다. 필요하시면 <a href="/16?t=etc">문의</a>해 주세요 — 담당자가 자료를 보내 드립니다.</p></div>' : '')
      + (b === '62' ? '<div style="margin-top:28px">' + nlCards((location.search.match(/idx=(\d+)/) || [])[1] || '', '다른 호 보기') + '</div>' : '')
      + '<div class="bd-nav">' + (V.prev ? '<a href="' + esc(V.prev.href) + '"><span>이전 글</span>' + esc(V.prev.t) + '</a>' : '') + (V.next ? '<a href="' + esc(V.next.href) + '"><span>다음 글</span>' + esc(V.next.t) + '</a>' : '') + '</div>'
      + '<div style="margin-top:16px"><a class="btn2" href="' + esc(V.listHref || ('/' + b)) + '">목록</a></div></section>';
    // 본문 안 사진 · 표가 넘치지 않게
    [].forEach.call(M.querySelectorAll('.bd-body img'), function (im) { im.removeAttribute('width'); im.removeAttribute('height'); im.style.maxWidth = '100%'; im.style.height = 'auto'; });
  }
  if (B.mode === 'view') view(); else list();
  document.title = (B.mode === 'view' && B.view && B.view.title ? B.view.title + ' — ' : '') + name + ' | 한국케이앤에스(주)';
})();
