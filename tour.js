'use strict';
/* ==========================================================================
 * 📖 태권체크 PRO — 게임식 스포트라이트 튜토리얼 (tour.js)
 *
 *   판매용 본앱(taekwoncheck-pro-sales/app/) · 도장용 본앱(taekwoncheck-pro/) 공용 파일
 *
 *   · 어두운 가림막 + 노란 발광 컷아웃 + 말풍선 카드(STEP X / Y · 점 진행바 · 상단 [건너뛰기])
 *   · 모바일 세로(390×844) · 데스크톱(1280×720) 모두에서 매 프레임 위치 재계산
 *   · 말풍선은 강조 영역 위/아래 중 공간이 있는 쪽에 자동 배치(강조 영역을 가리지 않음)
 *   · 두 앱의 메뉴·탭 이름이 달라서(예: 판매용은 첫 화면이 관리 메뉴 허브, 도장용은 키패드가 첫 화면)
 *     화면에 실제로 있는 요소(.hub-card.keypad 등)를 보고 알맞은 안내로 바꿔 줍니다.
 *   Patch 1.0.104 · 판매용 1.0.65 역이식 — 출석체크 4탭(오늘 등·하원 · 월별 출석현황 · 수련생 등록·관리 · 장기 결석자)에 맞춰
 *      문자 연동 안내를 메인 메뉴 [💬 보호자 자동문자] 카드 순서로 바꿈(출석 안 문자 탭 제거)
 *     · 다시 보기 안내를 실제 버튼(전체 메뉴 맨 아래 '📖 튜토리얼 · 처음 사용법 안내')과 일치
 *   Patch 1.0.105 · 🥋 띠 · 줄넘기 급수 과정 추가 (① 순서 설정 · ② 묶음 배정 · ③ 출석 기준 원터치 승급)
 *     · 단계 문구(html)는 화면 상태에 따라 함수로 바꿔 보여 줄 수 있음
 *   Patch 1.0.108 · 띠 · 줄넘기 급수 과정 3단계 문구를 짧고 쉬운 1~2줄로 줄임 (긴 설명·어려운 말 제거)
 *   Patch 1.0.109 · 띠 · 줄넘기 급수 과정 3단계 짧은 문구 유지 (품·단 화살표 탭·+ 추가는 ② 화면 안내 문구가 그대로 포함)
 *     · ① 순서 설정 화면의 ② 품·단 질문 부제 · ③ 줄넘기 1탭 4버튼(안 써요 / 9급~1급 / 주니어~마스터 / 직접 적기)에 맞춤
 *   Patch 1.0.111 · ③ 줄넘기 급수가 편집형 화살표 알약 흐름(×로 빼고 + 추가로 붙이기)으로 바뀌어 ② 단계 문구에 한 줄 추가
 *   Patch 1.0.112 · ③ 줄넘기 급수가 ② 품·단과 같은 화살표 알약 탭(주니어›마스터›어드벤처›+ 추가)으로 바뀌어 ② 단계 문구를 '품·단·줄넘기 모두 탭 눌러 급수 체크!'로 다듬음
 *   Patch 1.0.113 · ②③ 탭·안내를 쉬운 말로(품·단 탭 / 큰 단계 · 쓸 급수만 고르기) 다듬어 ② 단계 문구를 '탭을 누르고 쓸 급수만 고르세요!'로 맞춤
 *   Patch 1.0.115 · 보호자 자동문자에 새 '📲 문자 발송 방식'(기존 Automate ↔ 문자 발송기 앱) 카드 안내 한 단계 추가(도장용)
 *   Patch 1.0.119 · 띠·줄넘기 급수 머리말 버튼 이름을 ⚙️ 다시 설정하기로 바꿈 — 튜토리얼 목록 문구도 맞춤
 *   Patch 1.0.120 · 배정 화면 검색줄 [바로 적용] — 이름을 쭉 적으면 한 번에 배정 (belt 2단계에 한 줄)
 *   Patch 1.0.122 · 수련생 등록·관리 core 2단계 문구에 '엑셀 명단' 한 줄 추가 (띠·줄넘기 급수까지 읽어요)
 *   Patch 1.0.123 · 보이는 .xlsx 표기를 엑셀로 정리 (버튼·안내·튜토리얼)
 *   Patch 1.0.116 · 월 회비 과정 — 반별 주 일수(주 N회) · 이번 달만 금액 변경(f-month) · 선납 총액 나눔/첫 달만 금액 변경
 *   Patch 1.0.117 · 수련생 등록 A안(2열) — core 2단계에 '등록 때 반·띠·줄넘기 급수도 고를 수 있어요' 한 줄 · 바꾸는 곳은 월 회비·도복비 / 띠·줄넘기 급수
 *   Patch 1.0.114 · 메뉴 첫 입장 자동 튜토리얼(tkp_tour_seen_v1_<메뉴> — 닫기·건너뛰기·완료하면 기억 · 다시는 안 묻기) · 배정 2단 선택에 맞춰
 *      🥋 2단계를 '줄넘기 빈 시작 → [+ 단계 추가] · 큰 단계 탭' / 3단계를 '단계 탭 먼저 누르고 급수 선택!'으로 다듬음
 *
 *   과정(course)
 *     core     — 📋 수련생 등록 · 문자 연동 · 출석 (첫 실행 자동 시작 · 7단계)
 *     grades   — 📊 월별 출석현황 · 학년 묶기
 *     vehicle  — 🚌 차량 · 도보 픽업
 *     keypad · fees · events · backup · entry · license · home · trial · sync
 *              — 메인 메뉴에 실제로 있는 기능마다 짧고 쉬운 안내
 *
 *   첫 실행 자동 시작: tkp_tour_done 이 '1'이 아니고, 수련생이 정말 한 명도 없는 새 도장일 때만.
 *   (기존 도장은 절대 방해하지 않습니다 — 전체 메뉴 맨 아래의 [📖 튜토리얼 · 처음 사용법 안내]로 언제든 다시 볼 수 있어요.)
 *
 *   ⚠️ 이 파일은 앱의 인라인 스크립트 다음에 defer 로 로드됩니다.
 *      앱의 전역 함수(switchTab · switchCategory · openModal · closeModal · toast · tkgOpenModal …)를 그대로 사용합니다.
 *      어떤 단계에서도 실제 데이터를 바꾸지 않습니다(학년 묶기는 '초안'만 보여 주고 닫습니다).
 * ========================================================================== */
(function () {
  const TOUR_DONE_KEY = 'tkp_tour_done';
  /* Patch 1.0.114 · 메뉴별 '이미 봤음' 기록 — 메뉴에 처음 들어갈 때 딱 1번만 자동으로 안내합니다 */
  const SEEN_KEY_PREFIX = 'tkp_tour_seen_v1_';
  function seenKeyOf(kind) { return SEEN_KEY_PREFIX + String(kind || 'core'); }
  function isTourSeen(kind) { try { return localStorage.getItem(seenKeyOf(kind)) === '1'; } catch (e) { return false; } }
  function markTourSeen(kind) { try { localStorage.setItem(seenKeyOf(kind), '1'); } catch (e) {} }
  const HOLE_PAD = 5;    // 강조 영역 바깥 여유(px)
  const GAP = 14;        // 강조 영역 ↔ 말풍선 간격
  const VM = 10;         // 화면 가장자리 여유

  const FINISH_MSG = '🎉 튜토리얼 완료! 편하게 사용해 보세요!';
  /* Patch 1.0.104 · 실제 버튼(전체 메뉴 맨 아래 기기·설정 구역의 📖 튜토리얼 · 처음 사용법 안내)과 문구를 그대로 맞춤 */
  const REOPEN_HINT = "전체 메뉴 맨 아래 '📖 튜토리얼 · 처음 사용법 안내' 버튼";
  const SKIP_MSG = REOPEN_HINT + "을 누르면 언제든 다시 볼 수 있습니다.";

  const T = {
    active: false,
    kind: 'core',
    steps: [],
    total: 0,
    stepIndex: -1,
    raf: 0,
    busy: false,
    needScroll: false,
    needSize: true,
    vpKey: '',
    lastKey: '',
    autoKind: '',
    bubbleSize: { w: 320, h: 140 },
    missing: 0,
    retried: false,
    root: null,
    ring: null,
    glow: null,
    bubble: null,
    arrow: null,
    panes: null
  };

  /* ───────────────────────── 작은 도우미 ───────────────────────── */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function isSales() { return !!(document.getElementById('hubLicCard') || document.querySelector('.hub-card.keypad')); }
  function studentList() {
    try { if (typeof students !== 'undefined' && Array.isArray(students)) return students; } catch (e) {}
    return [];
  }
  function hasSyncCfg() {
    try {
      if (typeof tkpSyncActive === 'function' && tkpSyncActive()) return true;
    } catch (e) {}
    try {
      const raw = localStorage.getItem('tkp_sync_cfg_v1');
      if (raw) {
        const c = JSON.parse(raw);
        if (c && (c.room || c.url || c.code)) return true;
      }
    } catch (e) {}
    return false;
  }
  /* 도장용 앱(taekwoncheck-pro)은 저장된 명단이 없으면 '수련생1~20' 기본 자리표를 보여 줍니다.
     이 자리표만 들어 있으면 아직 아무것도 안 넣은 새 도장으로 봅니다. */
  function isPlaceholderRoster() {
    const list = studentList();
    if (list.length !== 20) return false;
    for (let i = 0; i < 20; i++) {
      const s = list[i] || {};
      if (String(s.name || '') !== ('수련생' + (i + 1))) return false;
      if (String(s.phone || '').replace(/\D/g, '')) return false;
      if (String(s.d4 || '') !== String(i + 1).padStart(4, '0')) return false;
      if (String(s.belt || '흰띠') !== '흰띠') return false;
    }
    return true;
  }

  /* 진짜 새 도장인가? — 완료 표시 없음 + 수련생이 없음(또는 기본 자리표만 있음 · 연동 설정 없음) */
  function isFreshFirstRun() {
    try { if (localStorage.getItem(TOUR_DONE_KEY) === '1') return false; } catch (e) {}
    const list = studentList();
    if (list.length === 0) return true;
    if (isPlaceholderRoster() && !hasSyncCfg()) return true;
    return false;
  }

  /* ───────────────────────── 화면 이동 도우미 ───────────────────────── */
  function isModalOpenDom() { const b = document.getElementById('modalBackdrop'); return !!(b && b.classList.contains('open')); }
  function isDrawerOpenDom() { const b = document.getElementById('drawerBackdrop'); return !!(b && b.classList.contains('open')); }
  function isLevelOpenDom() { const d = document.getElementById('drawerLevel'); return !!(d && !d.hidden); }
  function tabBtn(tab) { return document.querySelector('#drawerTabs [data-tab="' + tab + '"]'); }
  function hubCard(cls) { return document.querySelector('.hub-card.' + cls); }
  function call(name, args) {
    try {
      const fn = window[name];
      if (typeof fn === 'function') return fn.apply(window, args || []);
    } catch (e) {}
    return undefined;
  }

  function goHub() {
    if (!isDrawerOpenDom() && typeof openDrawer === 'function') { call('openDrawer'); return; }
    if (isLevelOpenDom() && typeof goDrawerHub === 'function') call('goDrawerHub');
  }
  function enterAttend() {
    if (typeof window.openAttendTab === 'function') { call('openAttendTab', ['today']); return; }
    call('switchCategory', ['attend']);
  }
  /* Patch 1.0.104 · 💬 보호자 자동문자 — 메인 메뉴 카드에서 여는 문자 연동 화면 */
  function openSmsScreen() {
    if (typeof window.tkOpenSmsScreen === 'function') call('tkOpenSmsScreen');
    else call('openAttendTab', ['sms']);
  }
  function selectTab(tab) {
    const b = tabBtn(tab);
    call('switchTab', [tab, b]);
  }
  function closeAnyModalDom() {
    try {
      if (typeof tkpIsModalOpen === 'function' ? tkpIsModalOpen() : isModalOpenDom()) call('tkpCloseModalDom');
    } catch (e) {}
  }

  /* ───────────────────────── 과정별 단계 ─────────────────────────
   * target(): 그 순간의 실제 DOM 요소(매 프레임 다시 조회 → 다시 그려져도 안전)
   * onEnter(): 그 단계로 넘어올 때 필요한 화면 전환
   * onTap(): 가림막·강조 요소·말풍선을 눌렀을 때(화면 전환 후 next())
   */
  function coreSteps() {
    const S = isSales();
    return [
      {
        id: 'hub-attend', num: 1,
        target: function () { return hubCard('attend'); },
        html: '반가워요! 핵심 기능만 딱 1분 만에 알려 드릴게요. 먼저 <b>출석체크</b>를 눌러 보세요!',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { enterAttend(); next(); }
      },
      {
        id: 'students-tab', num: 2,
        target: function () {
          return document.getElementById('stuPanelManual') || tabBtn('students') || document.querySelector('#drawerBody .form-row');
        },
        html: (S
          ? '여기서 <b>수련생을 등록·수정</b>하고, 엑셀 명단도 한 번에 불러올 수 있어요!'
            + '<br><b>회비 반</b>은 <b>월 회비·도복비 → ⚙ 반별 회비 설정</b>에서 만들거나 바꿔요!'
          : '여기서 <b>수련생을 등록·수정</b>하고, 폰 연락처나 <b>엑셀</b> 명단으로 한 번에 가져올 수 있어요!'
            + '<br><b>출석번호</b>는 보호자 연락처 뒷 4자리로 자동! 등록할 때 <b>반·띠·줄넘기 급수</b>도 고를 수 있어요(선택). 바꾸는 곳은 <b>월 회비</b> / <b>띠·줄넘기 급수</b>예요.'),
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {
          if (!isLevelOpenDom()) enterAttend();
          call('setStuAddMode', ['manual']);
          selectTab('students');
        },
        onTap: function () { next(); }
      },
      {
        id: 'sms-entry', num: 3,
        target: function () { return hubCard('sms') || tabBtn('sms'); },
        html: '자, 이제 등하원 문자를 보내는 방법을 배워볼까요?<br><b>💬 보호자 자동문자</b>를 눌러 보세요!',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { openSmsScreen(); next(); }
      },
      {
        id: 'sms-tab', num: 4,
        target: function () {
          return document.getElementById('smsUrlInput') || document.querySelector('#drawerBody .info-card');
        },
        html: S
          ? '여기가 <b>보호자 문자 연동</b> 메뉴예요! 안의 <b>3분 세팅</b>만 따라 하시면 부모님께 <b>등·하원 문자 발송 시스템</b>을 바로 만들 수 있어요.'
          : '여기가 <b>보호자 자동문자</b> 메뉴예요! 사범님이 세팅해 둔 자동 문자 주소와 등·하원 문구를 여기서 확인하고, <b>[등원 테스트]</b>로 직접 보내 볼 수 있어요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {
          if (!document.getElementById('smsUrlInput')) openSmsScreen();
        },
        onTap: function () { next(); }
      },
      ...(S ? [{
        id: 'sms-3min', num: 5,
        target: function () {
          return document.querySelector('#smsSetupDetails > summary.sms-guide-head')
            || document.getElementById('smsSetupDetails');
        },
        html: '여기가 <b>📖 보호자 문자 연동 3분 세팅</b>이에요! 오른쪽 파란 <b>열기 ▾</b> 버튼을 누르면 따라하기 영상과 사진이 나와서 그대로만 따라 하면 바로 완성돼요!',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {
          if (!document.getElementById('smsSetupDetails')) openSmsScreen();
          setTimeout(function () {
            const det = document.getElementById('smsSetupDetails');
            if (det && det.hasAttribute('open')) det.removeAttribute('open');
          }, 40);
        },
        onTap: function () { next(); }
      }] : []),
      {
        id: 'today-tab', num: S ? 6 : 5,
        target: function () { return tabBtn('today'); },
        html: '매일 쓰는 <b>오늘 등·하원</b> 화면이에요! 아이 이름을 누르면 등원·하원이 바로 체크되고, 연동해 두면 문자까지 자동으로 나가요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {
          if (!isLevelOpenDom()) enterAttend();
          selectTab('today');
        },
        onTap: function () { next(); }
      },
      {
        id: 'grade-group', num: S ? 7 : 6,
        target: function () { return document.getElementById('tkgGroupBtn'); },
        html: '<b>월별 출석현황</b>의 <b>학년 묶기</b>로 원하는 학년끼리 시트를 묶고, <b>✅ 저장</b>을 누르면 화면과 엑셀 시트가 똑같이 정리돼요!',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {
          if (!isLevelOpenDom()) enterAttend();
          selectTab('monthly');
        },
        onTap: function () { next(); }
      },
      {
        id: 'finish-hub', num: S ? 8 : 7,
        target: function () { return hubCard('manual'); },
        html: '핵심 끝! <b>차량·도보 픽업</b> 같은 자세한 기능은 <b>전체 메뉴 맨 아래</b>의 <b>📖 튜토리얼 · 처음 사용법 안내</b>를 눌러 원하는 메뉴를 고르면 언제든 볼 수 있어요!',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () { goHub(); },
        onTap: function () { finishTour(); }
      }
    ];
  }

  function gradesSteps() {
    return [
      {
        id: 'g-hub-attend', num: 1,
        target: function () { return hubCard('attend'); },
        html: '<b>월별 출석현황</b>과 <b>학년 묶기</b>를 보려면 먼저 <b>출석체크</b>를 눌러요!',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { enterAttend(); next(); }
      },
      {
        id: 'g-monthly-tab', num: 2,
        target: function () { return tabBtn('monthly'); },
        html: '<b>월별 출석현황</b>을 눌러요. 이번 달 아이들 출석을 한눈에 볼 수 있어요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { if (!isLevelOpenDom()) enterAttend(); },
        onTap: function () { selectTab('monthly'); next(); }
      },
      {
        id: 'g-group-btn', num: 3,
        target: function () { return document.getElementById('tkgGroupBtn'); },
        html: '<b>📊 학년 묶기</b>를 누르면 원하는 학년끼리 시트를 묶을 수 있어요!',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { if (!isLevelOpenDom()) enterAttend(); selectTab('monthly'); },
        onTap: function () { call('tkgOpenModal'); next(); }
      },
      {
        id: 'g-custom-btn', num: 4,
        target: function () { return document.getElementById('tkgCustomBtn'); },
        html: '<b>⚙️ 직접 묶기</b>를 누르면 <b>태권도와 줄넘기를 같이 하는 친구</b>(예: 김태권 · 초3 + 줄넘기)처럼 여러 부서를 골라 원하는 이름의 시트로 묶을 수 있어요!',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () {
          if (!document.getElementById('tkgCustomBtn') && typeof tkgOpenModal === 'function') call('tkgOpenModal');
        },
        onTap: function () { call('tkgPickCustom'); next(); }
      },
      {
        id: 'g-save-btn', num: 5,
        target: function () { return document.querySelector('.tkg-g .small-btn.green') || document.querySelector('.tkg-g .tkg-chip'); },
        html: '예를 들어 <b>초3 + 줄넘기</b>를 함께 체크하고 시트 이름에 <b>초3·줄넘기반</b>을 적은 뒤 <b>✅ 저장</b>을 누르면, 두 수업을 같이 다니는 친구도 한 시트에 깔끔하게 모여요!',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {
          const m = document.querySelector('#modalBox .tkg-custom');
          if (m && !document.querySelector('#modalBox .tkg-g .small-btn.green')) call('tkgPickCustom');
          setTimeout(function () {
            const nameIn = document.querySelector('#modalBox .tkg-g input[type="text"]');
            if (nameIn && !nameIn.value) nameIn.value = '초3·줄넘기반 (예시)';
            document.querySelectorAll('#modalBox .tkg-g .tkg-chip').forEach(function (ch) {
              const tx = (ch.textContent || '').trim();
              if (tx === '초3' || tx === '줄넘기') {
                ch.classList.add('on');
                ch.style.outline = '2.5px solid #2563eb';
              }
            });
          }, 60);
        },
        onTap: function () { next(); }
      },
      {
        id: 'g-apply-btn', num: 6,
        target: function () { return document.getElementById('tkgApplyBtn'); },
        html: '<b>✅ 이 묶음으로 보기</b>를 누르면 화면과 엑셀 시트가 똑같이 이 묶음대로 정리돼요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {},
        onTap: function () { closeAnyModalDom(); next(); }
      },
      {
        id: 'g-save-xlsx', num: 7,
        target: function () { return document.getElementById('tkgSaveBtn'); },
        html: '다 정리했으면 <b>📥 이 달 출석부 저장</b>에서 <b>📊 엑셀</b>이나 <b>🖨️ 바로 인쇄 (PDF)</b>를 골라요! 엑셀은 <b>연도(노랑)·월(파랑)</b> 칸만 바꾸면 날짜·한글 요일·주말 음영이 자동으로 바뀌고 <b>A4 가로 1장</b>에 딱 맞춰요. 묶은 대로 시트가 한 장씩 만들어져요.',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () {
          closeAnyModalDom();
          if (!isLevelOpenDom()) enterAttend();
          selectTab('monthly');
        },
        onTap: function () { finishTour(); }
      }
    ];
  }

  function vehicleSteps() {
    const S = isSales();
    return [
      {
        id: 'v-hub', num: 1,
        target: function () { return hubCard('pickup'); },
        html: '<b>차량·도보 픽업</b>을 눌러 보세요! 오늘 태우는 아이들을 한눈에 볼 수 있어요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { call('switchCategory', ['pickup']); next(); }
      },
      {
        id: 'v-switch', num: 2,
        target: function () { return document.querySelector('#drawerBody .sv-switch'); },
        html: '여기서 <b>🚌 차량표</b>와 <b>📋 학부모 조사</b>를 오가요. 학부모 조사는 부모님이 직접 알려 주신 차량 이용 정보를 모아 둔 곳이에요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () { if (!isLevelOpenDom()) { enterAttend(); } },
        onTap: function () { next(); }
      },
      {
        id: 'v-day', num: 3,
        target: function () { return document.querySelector('#drawerBody .pkc-daybar'); },
        html: '<b>요일</b>을 고르면 그날 시간대별로 <b>어느 곳에서 몇 명을 태우는지</b> 다 나와요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {},
        onTap: function () { next(); }
      },
      {
        id: 'v-list', num: 4,
        target: function () { return document.querySelector('#drawerBody .slot-list'); },
        html: '시간대·위치별로 <b>학생 명단</b>이 여기에 나와요. 안 태우는 아이의 <b>미탑승</b>을 누르면 <b>📅 오늘만 미탑승</b>과 <b>🚫 앞으로 미탑승</b> 중에 골라요. 오늘만 미탑승은 오늘 하루만 차가 기다리지 않고, 앞으로 미탑승은 이 요일·시간대 차량표에서 아예 빼 둬요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {},
        onTap: function () { next(); }
      },
      {
        id: 'v-admin', num: 5,
        target: function () { return S ? document.querySelector('#pkAdminDetails > summary') : document.querySelector('#drawerBody .pkc-toolbar'); },
        html: S
          ? '시간대 추가·다른 요일에서 복사·시간표 불러오기가 <b>⚙️ 시간표 관리 · 저장</b> 안에 있어요.'
          : '<b>[+ 시간대 추가]</b>·<b>[다른 요일에서 복사]</b>·<b>[차량 시간표 불러오기]</b>로 시간표를 채울 수 있어요.',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () {},
        onTap: function () { finishTour(); }
      }
    ];
  }

  function keypadSteps() {
    const S = isSales();
    if (S) {
      return [
        {
          id: 'k-hub', num: 1,
          target: function () { return hubCard('keypad'); },
          html: '<b>출석 키패드</b>를 눌러 보세요! 아이들이 직접 번호를 눌러 출석하는 화면이에요.',
          hint: '강조된 버튼을 눌러 보세요',
          onEnter: function () { goHub(); },
          onTap: function () { call('openKeypadScreen'); next(); }
        },
        {
          id: 'k-num', num: 2,
          target: function () { return document.getElementById('numKeypad'); },
          html: '아이가 자기 <b>4자리 출석번호</b>(보호자 번호 뒤 4자리)를 눌러요. 이름이나 초성으로 찾을 수도 있어요!',
          hint: '화면을 터치하면 다음으로 넘어가요',
          onEnter: function () {},
          onTap: function () { next(); }
        },
        {
          id: 'k-confirm', num: 3,
          target: function () { return document.getElementById('confirmBtn'); },
          html: '<b>[출석 확인]</b>을 누르면 등원! 보호자 문자를 연동해 두면 부모님께 문자가 저절로 나가요.',
          hint: '화면을 터치하면 튜토리얼이 끝나요',
          onEnter: function () {},
          onTap: function () { finishTour(); }
        }
      ];
    }
    return [
      {
        id: 'k-num', num: 1,
        target: function () { return document.getElementById('numKeypad'); },
        html: '아이들이 직접 번호를 눌러 출석하는 첫 화면이에요. <b>4자리 출석번호</b>(보호자 번호 뒤 4자리)를 눌러요. 이름이나 초성으로 찾을 수도 있어요!',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () { closeAnyModalDom(); if (isDrawerOpenDom()) call('closeDrawer'); },
        onTap: function () { next(); }
      },
      {
        id: 'k-confirm', num: 2,
        target: function () { return document.getElementById('confirmBtn'); },
        html: '<b>[출석 확인]</b>을 누르면 등원! 보호자 문자를 연동해 두면 부모님께 문자가 저절로 나가요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {},
        onTap: function () { next(); }
      },
      {
        id: 'k-menu', num: 3,
        target: function () { return document.querySelector('.menu-btn'); },
        html: '나머지 메뉴는 오른쪽 위 <b>=</b> 버튼을 누르면 열려요. 출석체크·차량·행사·회비가 거기 다 있어요!',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () {},
        onTap: function () { finishTour(); }
      }
    ];
  }

  function feesSteps() {
    const S = isSales();
    return [
      {
        id: 'f-hub', num: 1,
        target: function () { return hubCard('fees'); },
        html: '<b>월 회비</b>를 눌러 보세요! 이번 달 낸 사람과 안 낸 사람이 한눈에 보여요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { call('switchCategory', ['fees']); next(); }
      },
      {
        id: 'f-tabs', num: 2,
        target: function () { return document.querySelector('#drawerBody .fee-tabs'); },
        html: '<b>월 회비 · 도복·용품비 · 일할 계산기</b> 세 가지를 여기서 골라요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () { if (!isLevelOpenDom()) enterAttend(); },
        onTap: function () { next(); }
      },
      {
        id: 'f-tools', num: 3,
        target: function () { return S ? document.querySelector('#tuitionCfgDetails > summary') : document.querySelector('#drawerBody .fee-tool-row'); },
        html: S
          ? '여기를 열면 <b>반별 회비 설정</b>·<b>👨‍👧‍👦 형제 묶기</b>·<b>✅ 이름 일괄 납부</b>·엑셀 저장이 다 있어요! <b>반별 회비 설정</b>에서 반마다 <b>주 일수(주 N회)</b>도 적을 수 있어요.'
          : '<b>⚙ 반별 회비 설정</b>에서 반 이름·금액·<b>주 일수(주 N회)</b>를 바꾸고, <b>👨‍👧‍👦 형제 묶기</b>로 묶으면 한 명만 처리해도 함께 납부돼요!',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {},
        onTap: function () { next(); }
      },
      {
        id: 'f-month', num: 4,
        target: function () { return document.querySelector('#tuitionList .fee-amt'); },
        html: '학생 <b>금액</b>을 누르면 <b>이번 달만 금액 변경</b>을 할 수 있어요 (예: 1주일 일할). 다음 달부터는 원래 회비 그대로예요!',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () { if (!document.querySelector('#tuitionList .fee-amt')) { call('switchFeeTab', ['tuition']); } },
        onTap: function () { next(); }
      },
      {
        id: 'f-prepay', num: 5,
        target: function () { return document.querySelector('#tuitionList .prepay-chip'); },
        html: '이름 옆 <b>[선납]</b>으로 1·2·3·6·12개월을 미리 내요. <b>총액을 나누거나 첫 달만 금액 변경</b>도 돼요!',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () { if (!document.querySelector('#tuitionList .prepay-chip')) { call('switchFeeTab', ['tuition']); } },
        onTap: function () { finishTour(); }
      }
    ];
  }

  function eventsSteps() {
    return [
      {
        id: 'e-hub', num: 1,
        target: function () { return hubCard('events'); },
        html: '<b>행사·특강</b>을 눌러 보세요! 방학특강·심사 같은 행사를 여기서 다 관리해요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { call('switchCategory', ['events']); next(); }
      },
      {
        id: 'e-add', num: 2,
        target: function () { return document.querySelector('#drawerBody .pk-head .pro-btn'); },
        html: '<b>[+ 행사 추가]</b>로 새 행사를 만들어요. 이름·기간·참가비만 넣으면 끝이에요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () { if (!isLevelOpenDom()) enterAttend(); },
        onTap: function () { next(); }
      },
      {
        id: 'e-list', num: 3,
        target: function () { return document.getElementById('eventList'); },
        html: '행사를 만들면 여기 목록에 생겨요. 아이 이름 옆 버튼으로 <b>입금·출석</b>을 한 번에 체크하고, 정원이 차면 <b>대기자</b>도 자동으로 줄을 서요.',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () {},
        onTap: function () { finishTour(); }
      }
    ];
  }

  function backupSteps() {
    const S = isSales();
    const last = {
      id: 'b-save', num: S ? 2 : 3,
      target: function () { return document.querySelector('#drawerBody .small-btn.green'); },
      html: '<b>[💾 PRO 전체 백업 저장]</b>을 누르면 명단·출석·차량·행사·회비가 한 파일에 담겨요. 새 폰에서는 아래에서 그 파일을 불러오면 그대로 돌아와요.',
      hint: '화면을 터치하면 튜토리얼이 끝나요',
      onEnter: function () {},
      onTap: function () { finishTour(); }
    };
    if (S) {
      return [
        {
          id: 'b-hub', num: 1,
          target: function () { return hubCard('backup'); },
          html: '<b>백업·복원</b>을 눌러 보세요! 기록을 한 파일로 보관할 수 있어요.',
          hint: '강조된 버튼을 눌러 보세요',
          onEnter: function () { goHub(); },
          onTap: function () { call('switchCategory', ['backup']); next(); }
        },
        last
      ];
    }
    return [
      {
        id: 'b-hub', num: 1,
        target: function () { return hubCard('attend'); },
        html: '백업은 <b>출석체크</b> 안에 있어요. 눌러 보세요!',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { enterAttend(); next(); }
      },
      {
        id: 'b-tab', num: 2,
        target: function () { return tabBtn('backup'); },
        html: '<b>백업·복원</b>을 눌러요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { if (!isLevelOpenDom()) enterAttend(); },
        onTap: function () { selectTab('backup'); next(); }
      },
      last
    ];
  }

  function entrySteps() {
    return [
      {
        id: 'en-hub', num: 1,
        target: function () { return hubCard('entry'); },
        html: '<b>입구용 모드</b>예요. 아이들이 직접 번호를 누르는 <b>출석 전용 화면</b>으로 넘어가요. 입구에 공기계를 세워 둘 때 써요.',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () { goHub(); },
        onTap: function () { finishTour(); }
      }
    ];
  }

  /* ───────────────────────── 💬 보호자 자동문자 과정 (Patch 1.0.104) ─────────────────────────
   * 메인 메뉴의 💬 보호자 자동문자 카드에서 기존 '보호자 문자 연동' 화면으로 한 번에 들어갑니다. */
  function smsSteps() {
    const S = isSales();
    const openSms = function () {
      if (typeof window.tkOpenSmsScreen === 'function') call('tkOpenSmsScreen');
      else call('openAttendTab', ['sms']);
    };
    if (!S) {
      return [
        {
          id: 'sm-hub', num: 1,
          target: function () { return hubCard('sms'); },
          html: '여기가 <b>💬 보호자 자동문자</b> 메뉴예요! 눌러 보세요. 아이가 등원·하원할 때 부모님께 문자가 자동으로 나가요.',
          hint: '강조된 버튼을 눌러 보세요',
          onEnter: function () { goHub(); },
          onTap: function () { openSms(); next(); }
        },
        {
          id: 'sm-key', num: 2,
          target: function () { return document.getElementById('smsUrlInput') || document.querySelector('#drawerBody .info-card'); },
          html: '여기에 <b>자동 문자 주소</b>와 <b>등·하원 문구</b>를 확인하고, <b>[문자 설정 저장]</b>을 누르면 돼요.',
          hint: '화면을 터치하면 다음으로 넘어가요',
          onEnter: function () { if (!document.getElementById('smsUrlInput')) openSms(); },
          onTap: function () { next(); }
        },
        {
          id: 'sm-mode', num: 3,
          target: function () { return document.getElementById('smsModeCard') || document.getElementById('smsUrlInput'); },
          html: '새로 생긴 <b>📲 문자 발송 방식</b>이에요. 지금은 <b>기존 Automate</b> 그대로이고, 폰에 <b>문자 발송기 앱</b>을 설치하면 여기서 바꿀 수 있어요.',
          hint: '화면을 터치하면 다음으로 넘어가요',
          onEnter: function () { if (!document.getElementById('smsModeCard')) openSms(); },
          onTap: function () { next(); }
        },
        {
          id: 'sm-test', num: 4,
          target: function () { return document.getElementById('smsTestPhoneInput') || document.querySelector('.sms-test-btn-row') || document.getElementById('smsUrlInput'); },
          html: '맨 아래에서 <b>본인 번호</b>를 넣고 <b>[등원 테스트]</b>를 누르면 문자가 잘 가는지 바로 확인할 수 있어요!',
          hint: '화면을 터치하면 튜토리얼이 끝나요',
          onEnter: function () { if (!document.getElementById('smsUrlInput')) openSms(); },
          onTap: function () { finishTour(); }
        }
      ];
    }
    const openSetup = function () {
      openSms();
      setTimeout(function () {
        const det = document.getElementById('smsSetupDetails');
        if (det) det.setAttribute('open', '');
      }, 80);
    };
    return [
      {
        id: 'sm-hub', num: 1,
        target: function () { return hubCard('sms'); },
        html: '여기가 <b>💬 보호자 자동문자</b> 메뉴예요! 눌러 보세요. 아이가 등원·하원할 때 부모님께 문자가 자동으로 나가요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { openSms(); next(); }
      },
      {
        id: 'sm-3min', num: 2,
        target: function () { return document.querySelector('#smsSetupDetails > summary.sms-guide-head') || document.getElementById('smsSetupDetails'); },
        html: '여기가 <b>📖 보호자 문자 연동 3분 세팅</b>이에요! 오른쪽 파란 <b>열기 ▾</b>를 누르면 따라하기 영상과 사진이 나와서 그대로만 따라 하면 돼요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {
          openSms();
          setTimeout(function () {
            const det = document.getElementById('smsSetupDetails');
            if (det && det.hasAttribute('open')) det.removeAttribute('open');
          }, 40);
        },
        onTap: function () {
          const det = document.getElementById('smsSetupDetails');
          if (det) det.setAttribute('open', '');
          next();
        }
      },
      {
        id: 'sm-key', num: 3,
        target: function () { return document.getElementById('smsUrlInput') || document.querySelector('#smsSetupDetails .sms-key-box') || document.getElementById('smsSetupDetails'); },
        html: '여기에 <b>이메일</b>과 <b>🔑 문자 비밀키</b>를 넣고 <b>[문자 설정 저장]</b>을 누른 뒤, <b>[등원 테스트]</b>로 부모님께 문자가 잘 가는지 확인해요!',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () { openSetup(); },
        onTap: function () { finishTour(); }
      }
    ];
  }

  function homeSteps() {
    return [
      {
        id: 'h-hub', num: 1,
        target: function () { return hubCard('home'); },
        html: '<b>홈트 인증</b>을 눌러 보세요! 부모님이 집에서 보내 주신 수련 인증과 시범 영상을 봐요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { call('switchCategory', ['hometrain']); next(); }
      },
      {
        id: 'h-link', num: 2,
        target: function () { return document.querySelector('#drawerBody .sv-card'); },
        html: '여기서 학부모님께 보낼 <b>수련 노트 링크</b>를 복사하거나, 카톡 안내문·QR로 보여 줄 수 있어요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () { if (!isLevelOpenDom()) enterAttend(); },
        onTap: function () { next(); }
      },
      {
        id: 'h-list', num: 3,
        target: function () { return document.getElementById('htList'); },
        html: '부모님이 올린 인증 사진·영상이 여기 모여요. 보고 <b>[✅ 확인 완료]</b>를 누르면 포인트가 쌓여요.',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () {},
        onTap: function () { finishTour(); }
      }
    ];
  }

  function trialSteps() {
    return [
      {
        id: 't-hub', num: 1,
        target: function () { return hubCard('trial'); },
        html: '<b>체험 예약</b>을 눌러 보세요! 홍보 페이지(QR 명함)로 들어온 무료 체험 예약이 여기 모여요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { call('switchCategory', ['trial']); next(); }
      },
      {
        id: 't-page', num: 2,
        target: function () { return document.querySelector('#drawerBody .sv-card'); },
        html: '부모님이 보는 <b>홍보 페이지 · QR 명함</b>을 여기서 열거나 편집할 수 있어요.',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () { if (!isLevelOpenDom()) enterAttend(); },
        onTap: function () { next(); }
      },
      {
        id: 't-list', num: 3,
        target: function () { return document.getElementById('trList'); },
        html: '들어온 예약은 여기에 1초 만에 나타나요. <b>[대기]·[확정]·[완료]</b>를 눌러 처리하면 돼요.',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () {},
        onTap: function () { finishTour(); }
      }
    ];
  }

  function syncSteps() {
    return [
      {
        id: 's-hub', num: 1,
        target: function () { return hubCard('sync'); },
        html: '<b>실시간 연동</b>을 눌러 보세요! 가족 폰끼리 출석·명단이 저절로 맞춰지는 설정이에요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { call('switchCategory', ['sync']); next(); }
      },
      {
        id: 's-step', num: 2,
        target: function () { return document.querySelector('#drawerBody .sync-step') || document.getElementById('syncDbUrl'); },
        html: '여기 주소·도장 코드·비밀번호를 사범님이 <b>한 번만</b> 넣어 두면, 같은 폰끼리 출석·명단이 저절로 맞춰져요. 평소에는 건드리지 않으셔도 돼요.',
        hint: '화면을 터치하면 튜토리얼이 끝나요',
        onEnter: function () { if (!isLevelOpenDom()) enterAttend(); },
        onTap: function () { finishTour(); }
      }
    ];
  }

  /* ───────────────────────── 🥋 띠 · 줄넘기 급수 과정 (Patch 1.0.105 · 문구 축약 Patch 1.0.108) ─────────────────────────
     3단계: ① 순서 설정 · ② 묶음 배정 · ③ 출석 기준 원터치 승급
     · Patch 1.0.108: 단계마다 1~2줄짜리 짧은 한 문장만 보여 줍니다(어려운 말·긴 설명 없음).
     · 실제 데이터는 하나도 바꾸지 않습니다. */
  function beltSteps() {
    return [
      {
        id: 'b-order', num: 1,
        target: function () { return hubCard('belt'); },
        html: '<b>아이들 띠·줄넘기 급수</b>를 한 번에 배정하고 출석 기준으로 승급하는 메뉴예요.',
        hint: '강조된 버튼을 눌러 보세요',
        onEnter: function () { goHub(); },
        onTap: function () { call('switchCategory', ['belt']); next(); }
      },
      {
        id: 'b-assign', num: 2,
        target: function () {
          if (document.getElementById('tkbBeltInput')) return document.getElementById('tkbBeltInput');
          return document.getElementById('tkbSearchInput') || document.querySelector('#drawerBody .tkb-seg');
        },
        html: '<b>줄넘기</b>는 빈 상태로 시작! <b>[+ 단계 추가]</b>로 이름을 넣고, <b>큰 단계 탭</b>을 누르고 쓸 급수만 고르세요!<br>이름을 쭉 적고 <b>[바로 적용]</b>을 누르면 한 번에 배정!',
        hint: '화면을 터치하면 다음으로 넘어가요',
        onEnter: function () {
          if (!document.querySelector('.hub-card.belt')) return;
          if (!isLevelOpenDom()) call('switchCategory', ['belt']);
          try {
            if (document.getElementById('tkbSearchInput') && typeof tkbSwitchAssignTab === 'function') {
              tkbUi.assignTab = 'belt';
              if (typeof renderBeltSection === 'function') renderBeltSection();
            }
          } catch (e) {}
        },
        onTap: function () { next(); }
      },
      {
        id: 'b-promote', num: 3,
        target: function () {
          if (document.getElementById('tkbThresholdInput')) return document.querySelector('#drawerBody .tkb-split') || document.getElementById('tkbThresholdInput');
          if (document.getElementById('tkbStartBtn')) return document.getElementById('tkbStartBtn');
          return hubCard('belt');
        },
        html: '배정은 <b>단계 탭 먼저 누르고 급수 선택!</b> 승급은 <b>[↑ 승급]</b> 탭에서 한 번에!',
        hint: '강조된 곳을 누르면 튜토리얼이 끝나요',
        onEnter: function () {
          if (!document.querySelector('.hub-card.belt')) return;
          if (!isLevelOpenDom()) call('switchCategory', ['belt']);
          try {
            if (document.getElementById('tkbSearchInput') && typeof tkbSwitchAssignTab === 'function') {
              tkbUi.assignTab = 'promote';
              if (typeof renderBeltSection === 'function') renderBeltSection();
            }
          } catch (e) {}
        },
        onTap: function () { finishTour(); }
      }
    ];
  }

  function courseList() {
    const S = isSales();
    const list = [
      { id: 'core', ico: '📋', icl: 'blue', title: '수련생 등록 · 문자 연동 · 출석', sub: '처음이면 여기부터! 꼭 필요한 ' + (S ? '8' : '7') + '가지를 1분 만에', main: true },
      { id: 'grades', ico: '📊', icl: 'green', title: '월별 출석현황 · 학년 묶기', sub: '학년 묶기 · ✅ 저장 · 엑셀·바로 인쇄 출석부까지', main: true },
      { id: 'vehicle', ico: '🚌', icl: 'amber', title: '차량 · 도보 픽업', sub: '요일·시간대 픽업, 미탑승, 학부모 조사', main: true },
      { id: 'belt', ico: '🥋', icl: 'green', title: '띠 · 줄넘기 급수', sub: '다시 설정하기 · 묶음 배정 · 출석 기준 원터치 승급', main: true }
    ];
    if (S) {
      list.push(
        { id: 'keypad', ico: '🔢', title: '출석 키패드', sub: '아이가 번호로 직접 출석해요' },
        { id: 'fees', ico: '💳', title: '월 회비 · 형제 묶기', sub: '월 회비 · 형제 묶기 · 일괄 납부' },
        { id: 'events', ico: '🎪', title: '행사 · 특강', sub: '신청·입금·출석·대기자 관리' },
        { id: 'backup', ico: '💾', title: '백업 · 복원', sub: '다른 폰으로 옮기기 · 되돌리기' },
        { id: 'entry', ico: '🚪', title: '입구용 모드', sub: '입구 공용 기기의 출석 화면' },
        { id: 'license', ico: '🔑', title: '이용권', sub: '이용권 코드 · 남은 기간 확인' }
      );
    } else {
      list.push(
        { id: 'keypad', ico: '🔢', title: '출석 키패드', sub: '아이가 번호로 직접 출석해요' },
        { id: 'sms', ico: '💬', title: '보호자 자동문자', sub: '등·하원 문자 설정 · 테스트 발송' },
        { id: 'fees', ico: '💳', title: '월 회비 · 형제 묶기', sub: '월 회비 · 형제 묶기 · 일괄 납부' },
        { id: 'events', ico: '🎪', title: '행사 · 특강', sub: '신청·입금·출석·대기자 관리' },
        { id: 'home', ico: '📸', title: '홈트 인증', sub: '수련 인증 · 포인트 · 학부모 링크' },
        { id: 'trial', ico: '🎟️', title: '체험 예약', sub: 'QR 명함으로 들어온 체험 예약' },
        { id: 'sync', ico: '☁️', title: '실시간 연동', sub: '폰끼리 자동으로 맞추기' },
        { id: 'backup', ico: '💾', title: '백업 · 복원', sub: '다른 폰으로 옮기기 · 되돌리기' },
        { id: 'entry', ico: '🚪', title: '입구용 모드', sub: '입구 공용 기기의 출석 화면' }
      );
    }
    return list;
  }

  function buildSteps(kind) {
    if (kind === 'grades') return gradesSteps();
    if (kind === 'vehicle') return vehicleSteps();
    if (kind === 'belt') return beltSteps();
    if (kind === 'keypad') return keypadSteps();
    if (kind === 'fees') return feesSteps();
    if (kind === 'events') return eventsSteps();
    if (kind === 'backup') return backupSteps();
    if (kind === 'entry') return entrySteps();
    if (kind === 'sms') return smsSteps();
    if (kind === 'home') return homeSteps();
    if (kind === 'trial') return trialSteps();
    if (kind === 'sync') return syncSteps();
    return coreSteps();
  }

  /* ───────────────────────── 스타일 (한 번만 주입) ───────────────────────── */
  const CSS = ''
    + '#tkTourRoot{position:fixed;inset:0;z-index:1200;pointer-events:none;font-family:inherit;}'
    + '.tktr-pane{position:fixed;pointer-events:auto;background:transparent;cursor:pointer;}'
    + '.tktr-ring{position:fixed;border-radius:16px;pointer-events:none;box-shadow:0 0 0 3px #ffffff,0 0 0 7px #ffd60a,0 0 0 9999px rgba(8,16,36,.74);transition:border-radius .15s;}'
    + '.tktr-glow{position:fixed;border-radius:20px;pointer-events:none;box-shadow:0 0 26px 10px rgba(255,214,10,.62),inset 0 0 18px rgba(255,255,255,.28);animation:tktrGlowPulse 1.35s ease-in-out infinite;}'
    + '@keyframes tktrGlowPulse{0%,100%{opacity:.65;transform:scale(1);}50%{opacity:1;transform:scale(1.035);}}'
    + '.tktr-bubble{position:fixed;left:10px;top:10px;width:min(344px,calc(100vw - 20px));pointer-events:auto;cursor:pointer;background:#ffffff;border-radius:20px;padding:12px 14px 12px;box-shadow:0 16px 44px rgba(8,18,42,.44),0 0 0 2px rgba(255,214,10,.95);animation:tktrBubbleIn .22s cubic-bezier(.2,1.2,.3,1);}'
    + '@keyframes tktrBubbleIn{from{opacity:0}to{opacity:1}}'
    + '.tktr-bubble button{font-family:inherit;}'
    + '.tktr-arrow{position:absolute;width:16px;height:16px;background:#ffffff;transform:rotate(45deg);border-radius:3px;}'
    + '.tktr-bubble[data-place="below"] .tktr-arrow{top:-8px;box-shadow:-1px -1px 0 rgba(255,214,10,.95);}'
    + '.tktr-bubble[data-place="above"] .tktr-arrow{bottom:-8px;box-shadow:1px 1px 0 rgba(255,214,10,.95);}'
    + '.tktr-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px;}'
    + '.tktr-pill{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:999px;background:linear-gradient(135deg,#3b8bff,#1f6feb);color:#ffffff;font-size:11px;font-weight:900;letter-spacing:.02em;font-variant-numeric:tabular-nums;box-shadow:0 3px 8px rgba(47,124,246,.3);}'
    + '.tktr-skip{flex:none;height:28px;padding:0 10px;border-radius:999px;background:#f1f5fb;border:1px solid #dbe4f0;color:#5b6b82;font-size:11.5px;font-weight:800;white-space:nowrap;cursor:pointer;}'
    + '.tktr-skip:active{background:#e3ebf7;}'
    + '.tktr-text{font-size:14.5px;font-weight:800;line-height:1.5;color:#0f172a;letter-spacing:-.02em;word-break:keep-all;}'
    + '.tktr-text b{color:#1c63da;font-weight:900;background:#eaf2ff;padding:0 4px;border-radius:6px;}'
    + '.tktr-hint{margin-top:8px;font-size:11.5px;font-weight:800;color:#1c63da;display:flex;align-items:center;gap:4px;}'
    + '.tktr-hint:before{content:"👆";font-size:12px;line-height:1;}'
    + '.tktr-dots{display:flex;align-items:center;gap:5px;margin-top:9px;flex-wrap:wrap;}'
    + '.tktr-dot{width:7px;height:7px;border-radius:50%;background:#dbe4f0;transition:all .18s;}'
    + '.tktr-dot.done{background:#9db8ff;}'
    + '.tktr-dot.on{width:18px;border-radius:999px;background:#ffb800;}'
    /* 건너뛰기 안내 카드 */
    + '.tktr-notice{position:fixed;inset:0;z-index:1500;display:flex;align-items:center;justify-content:center;padding:24px;font-family:inherit;}'
    + '.tktr-notice-bd{position:absolute;inset:0;background:rgba(8,16,36,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);}'
    + '.tktr-notice-card{position:relative;width:100%;max-width:320px;background:#ffffff;border-radius:24px;padding:22px 20px 18px;text-align:center;box-shadow:0 22px 60px rgba(8,18,42,.4);animation:tktrPop .28s cubic-bezier(.2,1.2,.3,1);}'
    + '@keyframes tktrPop{from{transform:scale(.9);opacity:0}to{transform:none;opacity:1}}'
    + '.tktr-notice-ico{width:52px;height:52px;border-radius:50%;margin:0 auto 10px;display:grid;place-items:center;font-size:26px;background:linear-gradient(135deg,#eaf2ff,#e2f8f3);}'
    + '.tktr-notice-msg{margin:0 0 16px;font-size:14px;font-weight:800;line-height:1.55;color:#0f172a;letter-spacing:-.02em;word-break:keep-all;}'
    + '.tktr-notice-ok{width:100%;height:46px;border-radius:13px;border:0;background:linear-gradient(135deg,#3b8bff,#1f6feb);color:#ffffff;font-size:14.5px;font-weight:900;box-shadow:0 5px 14px rgba(47,124,246,.3);cursor:pointer;font-family:inherit;}'
    + '.tktr-notice-ok:active{transform:scale(.98);}'
    /* 축하 색종이 */
    + '.tktr-confetti{position:fixed;inset:0;z-index:1600;pointer-events:none;overflow:hidden;}'
    + '.tktr-confetti i{position:absolute;top:-12vh;border-radius:2px;opacity:.95;animation:tktrConfettiFall linear forwards;}'
    + '@keyframes tktrConfettiFall{0%{transform:translateY(0) rotate(0deg);opacity:1;}100%{transform:translateY(118vh) rotate(720deg);opacity:.85;}}'
    /* 튜토리얼 선택 모달 (앱 모달 #modalBox 안) */
    + '.tktr-pick-sub{margin:0 0 10px;font-size:12.5px;font-weight:700;color:#64748b;line-height:1.45;word-break:keep-all;}'
    + '.tktr-pick-opt{display:flex;align-items:center;gap:10px;width:100%;padding:11px 12px;border-radius:16px;background:#f8fbff;border:1.5px solid #dbe8fb;text-align:left;margin:0 0 8px;cursor:pointer;font-family:inherit;transition:transform .08s,border-color .12s,background .12s;}'
    + '.tktr-pick-opt:active{transform:scale(.985);border-color:#a9c8fb;background:#f1f7ff;}'
    + '.tktr-pick-ico{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-size:21px;line-height:1;background:#e8f1ff;}'
    + '.tktr-pick-ico.green{background:#e3f8ef;}'
    + '.tktr-pick-ico.amber{background:#fff1d6;}'
    + '.tktr-pick-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;}'
    + '.tktr-pick-body b{font-size:13.5px;font-weight:900;letter-spacing:-.02em;color:#0f172a;word-break:keep-all;}'
    + '.tktr-pick-body small{font-size:11px;font-weight:700;color:#64748b;line-height:1.4;word-break:keep-all;}'
    + '.tktr-pick-chev{flex:none;color:#b3c0d2;font-size:18px;font-weight:800;line-height:1;}'
    + '.tktr-pick-sec{display:flex;align-items:center;gap:8px;margin:12px 2px 7px;font-size:12px;font-weight:900;color:#475569;letter-spacing:-.2px;}'
    + '.tktr-pick-sec:after{content:"";flex:1;height:1px;background:#e2e8f0;}'
    + '.tktr-pick-row{display:flex;align-items:center;gap:9px;width:100%;padding:8px 10px;border-radius:13px;background:#ffffff;border:1.4px solid #e2e8f0;text-align:left;margin:0 0 6px;cursor:pointer;font-family:inherit;transition:transform .08s,border-color .12s,background .12s;}'
    + '.tktr-pick-row:active{transform:scale(.985);border-color:#a9c8fb;background:#f1f7ff;}'
    + '.tktr-pick-ico.sm{width:32px;height:32px;border-radius:10px;font-size:17px;background:#f1f5fb;}'
    + '.tktr-pick-row .tktr-pick-body b{font-size:12.5px;}'
    + '.tktr-pick-row .tktr-pick-body small{font-size:10.5px;}'
    + '.tktr-pick-close{width:100%;margin-top:4px;height:46px;border-radius:13px;border:1.5px solid #dbe4f0;background:#f8fafc;color:#475569;font-size:14px;font-weight:900;cursor:pointer;font-family:inherit;}'
    + '.tktr-pick-close:active{background:#eef2f7;}';

  function injectCss() {
    if (document.getElementById('tkTourStyle')) return;
    const st = document.createElement('style');
    st.id = 'tkTourStyle';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ───────────────────────── 오버레이 DOM ───────────────────────── */
  function ensureOverlay() {
    injectCss();
    if (T.root) return;
    const root = document.createElement('div');
    root.id = 'tkTourRoot';
    root.className = 'tktr-root';
    root.hidden = true;
    root.innerHTML =
      '<div class="tktr-pane" data-pane="top"></div>' +
      '<div class="tktr-pane" data-pane="bottom"></div>' +
      '<div class="tktr-pane" data-pane="left"></div>' +
      '<div class="tktr-pane" data-pane="right"></div>' +
      '<div class="tktr-glow" id="tkTourGlow" aria-hidden="true"></div>' +
      '<div class="tktr-ring" id="tkTourRing" aria-hidden="true"></div>' +
      '<div class="tktr-bubble" id="tkTourBubble" role="dialog" aria-label="태권체크 PRO 사용법 안내" data-place="below">' +
        '<div class="tktr-arrow" id="tkTourArrow" aria-hidden="true"></div>' +
        '<div class="tktr-top">' +
          '<span class="tktr-pill" id="tkTourPill">STEP 1 / 7</span>' +
          '<button type="button" class="tktr-skip" id="tkTourSkip">건너뛰기</button>' +
        '</div>' +
        '<div class="tktr-text" id="tkTourText"></div>' +
        '<div class="tktr-hint" id="tkTourHint"></div>' +
        '<div class="tktr-dots" id="tkTourDots" aria-hidden="true"></div>' +
      '</div>';
    document.body.appendChild(root);
    T.root = root;
    T.ring = document.getElementById('tkTourRing');
    T.glow = document.getElementById('tkTourGlow');
    T.bubble = document.getElementById('tkTourBubble');
    T.arrow = document.getElementById('tkTourArrow');
    T.panes = {
      top: root.querySelector('[data-pane="top"]'),
      bottom: root.querySelector('[data-pane="bottom"]'),
      left: root.querySelector('[data-pane="left"]'),
      right: root.querySelector('[data-pane="right"]')
    };
    // 가림막 아무 곳이나 탭 → 다음 단계
    Object.keys(T.panes).forEach((k) => {
      T.panes[k].addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        activateStep();
      });
    });
    // 말풍선 카드 탭 → 다음 단계(건너뛰기 버튼 제외)
    T.bubble.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#tkTourSkip')) return;
      e.preventDefault();
      e.stopPropagation();
      activateStep();
    });
    document.getElementById('tkTourSkip').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      skipTour();
    });
  }

  function renderStep(step) {
    document.getElementById('tkTourPill').textContent = 'STEP ' + step.num + ' / ' + T.total;
    document.getElementById('tkTourText').innerHTML = ((typeof step.html === 'function') ? step.html() : step.html) || '';
    document.getElementById('tkTourHint').textContent = step.hint || '화면을 터치하면 다음으로 넘어가요';
    let d = '';
    for (let i = 1; i <= T.total; i++) {
      d += '<span class="tktr-dot' + (i < step.num ? ' done' : (i === step.num ? ' on' : '')) + '"></span>';
    }
    document.getElementById('tkTourDots').innerHTML = d;
    T.root.dataset.step = step.id;
    T.root.dataset.num = String(step.num);
    T.root.dataset.total = String(T.total);
  }

  /* ───────────────────────── 위치 계산 엔진 ───────────────────────── */
  function setRect(el, x, y, w, h) {
    el.style.left = Math.round(x) + 'px';
    el.style.top = Math.round(y) + 'px';
    el.style.width = Math.max(0, Math.round(w)) + 'px';
    el.style.height = Math.max(0, Math.round(h)) + 'px';
  }

  function measureBubble() {
    const b = T.bubble;
    b.style.visibility = 'hidden';
    b.style.animation = 'none';
    b.style.width = '';
    const r = b.getBoundingClientRect();
    T.bubbleSize = { w: r.width || 320, h: r.height || 140 };
    b.style.visibility = '';
    b.style.animation = '';
  }

  function scrollTargetIntoView(el) {
    const sc = el.closest ? el.closest('#drawerHubBody, #drawerBody, #modalBox') : null;
    const r = el.getBoundingClientRect();
    const vw = window.innerWidth || document.documentElement.clientWidth;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const topPad = 70;
    const bottomPad = 26;
    const out = r.top < topPad || r.bottom > vh - bottomPad || r.left < 6 || r.right > vw - 6;
    if (!out) return;
    if (!sc) return;
    try { el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'auto' }); }
    catch (e) { try { el.scrollIntoView(); } catch (e2) {} }
  }

  function layoutOverlay(el, step) {
    const vw = window.innerWidth || document.documentElement.clientWidth;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const r = el.getBoundingClientRect();
    const x0 = clamp(r.left - HOLE_PAD, 0, vw);
    const y0 = clamp(r.top - HOLE_PAD, 0, vh);
    const x1 = clamp(r.right + HOLE_PAD, 0, vw);
    const y1 = clamp(r.bottom + HOLE_PAD, 0, vh);
    const w = Math.max(0, x1 - x0), h = Math.max(0, y1 - y0);

    const key = [Math.round(x0), Math.round(y0), Math.round(w), Math.round(h), vw, vh, step.id, T.bubbleSize.h].join('|');
    if (key === T.lastKey) return;
    T.lastKey = key;

    // 밝은 컷아웃 링 + 바깥 어두운 가림(box-shadow)
    setRect(T.ring, x0, y0, w, h);
    setRect(T.glow, x0 - 3, y0 - 3, w + 6, h + 6);

    // 4개 가림막(클릭 잡이)
    setRect(T.panes.top, 0, 0, vw, y0);
    setRect(T.panes.bottom, 0, y1, vw, Math.max(0, vh - y1));
    setRect(T.panes.left, 0, y0, x0, h);
    setRect(T.panes.right, x1, y0, Math.max(0, vw - x1), h);

    // 말풍선: 강조 영역을 가리지 않도록 위/아래 중 공간이 있는 쪽에 자동 배치
    const bw = T.bubbleSize.w, bh = T.bubbleSize.h;
    const spaceBelow = vh - y1 - VM;
    const spaceAbove = y0 - VM;
    let place;
    if (step.placement === 'below') place = 'below';
    else if (step.placement === 'above') place = 'above';
    else if (spaceBelow >= bh + GAP) place = 'below';
    else if (spaceAbove >= bh + GAP) place = 'above';
    else place = (spaceBelow >= spaceAbove) ? 'below' : 'above';

    let top = place === 'below' ? (y1 + GAP) : (y0 - GAP - bh);
    top = clamp(top, VM, Math.max(VM, vh - VM - bh));
    let overlaps = !(top + bh <= y0 - 2 || top >= y1 + 2);
    if (overlaps) {
      const other = place === 'below' ? 'above' : 'below';
      const raw = other === 'below' ? (y1 + GAP) : (y0 - GAP - bh);
      const otop = clamp(raw, VM, Math.max(VM, vh - VM - bh));
      if (otop + bh <= y0 - 2 || otop >= y1 + 2) { place = other; top = otop; }
    }
    const left = clamp((r.left + r.right) / 2 - bw / 2, VM, Math.max(VM, vw - VM - bw));

    T.bubble.dataset.place = place;
    T.bubble.style.left = Math.round(left) + 'px';
    T.bubble.style.top = Math.round(top) + 'px';

    // 말풍선 꼬리(화살표)가 강조 영역 가운데를 향하도록
    const cx = clamp((r.left + r.right) / 2 - left, 22, Math.max(22, bw - 22));
    const ax = clamp(cx - 8, 12, Math.max(12, bw - 26));
    T.arrow.style.left = Math.round(ax) + 'px';
    if (place === 'below') { T.arrow.style.top = '-8px'; T.arrow.style.bottom = ''; }
    else { T.arrow.style.bottom = '-8px'; T.arrow.style.top = ''; }
  }

  function tick() {
    if (!T.active) return;
    const vk = (window.innerWidth || 0) + 'x' + (window.innerHeight || 0);
    if (vk !== T.vpKey) { T.vpKey = vk; T.needSize = true; T.lastKey = ''; T.needScroll = true; }
    const step = T.steps[T.stepIndex];
    if (step) {
      let el = null;
      try { el = step.target && step.target(); } catch (e) { el = null; }
      let ok = false;
      if (el && el.getBoundingClientRect) {
        const rr = el.getBoundingClientRect();
        ok = rr.width > 0 && rr.height > 0;
      }
      if (ok) {
        T.missing = 0;
        if (T.needSize) { measureBubble(); T.needSize = false; }
        if (T.needScroll) { T.needScroll = false; scrollTargetIntoView(el); }
        layoutOverlay(el, step);
        T.root.dataset.found = '1';
      } else {
        T.missing++;
        T.root.dataset.found = '0';
        // 화면 전환이 늦게 끝난 경우 한 번만 다시 준비
        if (T.missing === 24 && !T.retried) {
          T.retried = true;
          try { if (step.onEnter) step.onEnter(); } catch (e) {}
          T.needSize = true; T.needScroll = true; T.lastKey = '';
        }
      }
    }
    T.raf = requestAnimationFrame(tick);
  }

  /* ───────────────────────── 흐름 제어 ───────────────────────── */
  function curStep() {
    if (!T.active) return null;
    return T.steps[T.stepIndex] || null;
  }
  function activateStep() {
    if (!T.active || T.busy) return;
    const step = curStep();
    if (!step) return;
    T.busy = true;
    try {
      if (step.onTap) step.onTap();
      else next();
    } catch (e) {
      /* 튜토리얼 중 예외가 나도 앱 데이터는 그대로 — 조용히 넘어간다 */
    } finally {
      setTimeout(() => { T.busy = false; }, 60);
    }
  }
  function next() {
    if (!T.active) return;
    gotoStep(T.stepIndex + 1);
  }
  function gotoStep(index) {
    if (!T.active) return;
    if (index >= T.steps.length) { finishTour(); return; }
    if (index < 0) index = 0;
    T.stepIndex = index;
    const step = T.steps[index];
    try { if (step.onEnter) step.onEnter(); } catch (e) {}
    renderStep(step);
    T.lastKey = '';
    T.needScroll = true;
    T.needSize = true;
    T.missing = 0;
    T.retried = false;
  }

  function startTour(kind, opts) {
    if (T.active) return;
    ensureOverlay();
    T.kind = kind || 'core';
    T.steps = buildSteps(T.kind);
    T.total = T.steps.length;
    T.active = true;
    T.stepIndex = -1;
    T.busy = false;
    T.lastKey = '';
    T.vpKey = '';
    T.needSize = true;
    T.needScroll = true;
    T.missing = 0;
    T.retried = false;
    T.root.hidden = false;
    T.root.dataset.kind = T.kind;
    /* Patch 1.0.114 · opts.startIndex — 메뉴에 들어가자마자 자동 시작할 때는 이미 보고 있는 화면 단계부터 시작 */
    let startIdx = 0;
    if (opts && opts.startIndex != null) startIdx = Number(opts.startIndex) || 0;
    startIdx = Math.max(0, Math.min(T.total - 1, startIdx));
    gotoStep(startIdx);
    cancelAnimationFrame(T.raf);
    T.raf = requestAnimationFrame(tick);
  }

  /* 메뉴에 처음 들어갔을 때 — 그 메뉴 안내를 아직 안 봤으면 화면에 보이는 단계부터 딱 1번 자동 시작.
     닫기·건너뛰기·완료하면 cleanup 이 seen 을 '1' 로 기록해 두 번 다시 묻지 않습니다. */
  function autoStartTour(kind, opts) {
    kind = String(kind || '');
    if (!kind || T.active || T.autoKind || isTourSeen(kind)) return false;
    const delay = (opts && opts.delay != null) ? Math.max(0, Number(opts.delay) || 0) : 420;
    T.autoKind = kind;
    setTimeout(function () {
      if (T.autoKind === kind) T.autoKind = '';
      if (T.active || isTourSeen(kind)) return;
      if (!isDrawerOpenDom() || !isLevelOpenDom()) return;
      if (isModalOpenDom()) return;
      if (document.getElementById('tkTourNotice')) return;
      let steps = [];
      try { steps = buildSteps(kind); } catch (e) { steps = []; }
      let idx = -1;
      /* 1단계(허브 카드 안내)는 이미 메뉴 안에 들어왔으니 건너뛰고, 지금 화면에 보이는 단계부터 */
      for (let i = 1; i < steps.length; i++) {
        let el = null;
        try { el = steps[i].target && steps[i].target(); } catch (e) { el = null; }
        if (el && el.getBoundingClientRect) {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) { idx = i; break; }
        }
      }
      if (idx < 1) return;
      startTour(kind, { startIndex: idx });
    }, delay);
    return true;
  }

  function hideOverlay() {
    if (T.root) T.root.hidden = true;
    cancelAnimationFrame(T.raf);
    T.raf = 0;
  }

  function cleanup(opt) {
    opt = opt || {};
    closeAnyModalDom();
    try {
      if (opt.closeDrawer) {
        if (isDrawerOpenDom() && typeof closeDrawer === 'function') call('closeDrawer');
      } else if (isDrawerOpenDom() && isLevelOpenDom() && typeof goDrawerHub === 'function') {
        call('goDrawerHub');
      }
    } catch (e) {}
    hideOverlay();
    T.active = false;
    T.stepIndex = -1;
    T.busy = false;
    /* Patch 1.0.114 · 닫기(건너뛰기)·완료 모두 이 메뉴 튜토리얼을 '본 것'으로 기억 — 다음부턴 자동으로 안 뜸 */
    markTourSeen(T.kind);
    try { localStorage.setItem(TOUR_DONE_KEY, '1'); } catch (e) {}
    try { if (isDrawerOpenDom() && isLevelOpenDom() && typeof renderDrawer === 'function') call('renderDrawer'); } catch (e) {}
  }

  function finishTour() {
    if (!T.active) return;
    cleanup({ closeDrawer: false });
    try { if (typeof toast === 'function') call('toast', [FINISH_MSG]); } catch (e) {}
    confetti();
  }

  function skipTour() {
    if (!T.active) return;
    cleanup({ closeDrawer: false });
    try { goHub(); } catch (e) {}
    showSkipNotice();
  }

  /* ───────────────────────── 건너뛰기 안내 카드 · 축하 효과 ───────────────────────── */
  function showSkipNotice() {
    try {
      const old = document.getElementById('tkTourNotice');
      if (old && old.parentNode) old.parentNode.removeChild(old);
    } catch (e) {}
    const wrap = document.createElement('div');
    wrap.id = 'tkTourNotice';
    wrap.className = 'tktr-notice';
    wrap.innerHTML =
      '<div class="tktr-notice-bd" id="tkNoticeBd"></div>' +
      '<div class="tktr-notice-card" role="dialog" aria-modal="true" aria-labelledby="tkNoticeMsg">' +
        '<div class="tktr-notice-ico" aria-hidden="true">📖</div>' +
        '<p class="tktr-notice-msg" id="tkNoticeMsg">' + SKIP_MSG + '</p>' +
        '<button type="button" class="tktr-notice-ok" id="tkNoticeOk">확인</button>' +
      '</div>';
    document.body.appendChild(wrap);
    const close = () => { try { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); } catch (e) {} };
    document.getElementById('tkNoticeOk').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); close(); });
    document.getElementById('tkNoticeBd').addEventListener('click', (e) => { e.preventDefault(); close(); });
  }

  function confetti() {
    try {
      const old = document.getElementById('tkTourConfetti');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      const wrap = document.createElement('div');
      wrap.id = 'tkTourConfetti';
      wrap.className = 'tktr-confetti';
      wrap.setAttribute('aria-hidden', 'true');
      const colors = ['#ffd60a', '#3b8bff', '#12c4a3', '#ff7aa8', '#ff9f43', '#9b7bff'];
      let html = '';
      for (let i = 0; i < 42; i++) {
        const l = 6 + Math.random() * 88;
        const d = 0.9 + Math.random() * 0.9;
        const dl = Math.random() * 0.25;
        const c = colors[i % colors.length];
        const rot = Math.round(Math.random() * 360);
        const w = 6 + Math.round(Math.random() * 5);
        const h = 9 + Math.round(Math.random() * 6);
        html += '<i style="left:' + l.toFixed(1) + 'vw;width:' + w + 'px;height:' + h + 'px;background:' + c +
          ';animation-duration:' + d.toFixed(2) + 's;animation-delay:' + dl.toFixed(2) + 's;transform:rotate(' + rot + 'deg)"></i>';
      }
      wrap.innerHTML = html;
      document.body.appendChild(wrap);
      setTimeout(() => { try { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); } catch (e) {} }, 2400);
    } catch (e) {}
  }

  /* ───────────────────────── 튜토리얼 선택 모달 (메인 메뉴 📖 튜토리얼) ───────────────────────── */
  function pickerHtml() {
    const list = courseList();
    const mains = list.filter((c) => c.main);
    const others = list.filter((c) => !c.main);
    let html = '<div id="tkTourPicker" class="tktr-pick">' +
      '<div class="modal-head"><strong>📖 튜토리얼</strong>' +
        '<button class="modal-x" type="button" data-tk-pick-close aria-label="튜토리얼 닫기">✕</button></div>' +
      '<p class="tktr-pick-sub">보고 싶은 사용법을 눌러 주세요.<br>화면에서 반짝이는 곳을 따라가면 돼요. 언제든 다시 볼 수 있어요.</p>';
    mains.forEach((c) => {
      html += '<button type="button" class="tktr-pick-opt" data-tk-course="' + c.id + '">' +
        '<span class="tktr-pick-ico ' + (c.icl || 'blue') + '" aria-hidden="true">' + c.ico + '</span>' +
        '<span class="tktr-pick-body"><b>' + c.title + '</b><small>' + c.sub + '</small></span>' +
        '<span class="tktr-pick-chev" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '<p class="tktr-pick-sec">그 밖의 메뉴도 쉽게</p>';
    others.forEach((c) => {
      html += '<button type="button" class="tktr-pick-row" data-tk-course="' + c.id + '">' +
        '<span class="tktr-pick-ico sm" aria-hidden="true">' + c.ico + '</span>' +
        '<span class="tktr-pick-body"><b>' + c.title + '</b><small>' + c.sub + '</small></span>' +
        '<span class="tktr-pick-chev" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '<button type="button" class="tktr-pick-close" data-tk-pick-close>닫기</button>';
    html += '</div>';
    return html;
  }

  function openTourPicker() {
    if (T.active) return;
    if (isModalOpenDom()) return;
    injectCss();
    call('openModal', [pickerHtml()]);
  }

  function pickCourse(kind) {
    if (T.active) return;
    call('closeModal');
    setTimeout(() => { if (!T.active) startTour(kind); }, 220);
  }

  /* ───────────────────────── 전역 이벤트 연결 ───────────────────────── */
  function bindGlobal() {
    // 선택 모달의 과정 버튼 · 닫기
    document.addEventListener('click', (e) => {
      const t = e.target && e.target.closest ? e.target.closest('[data-tk-course], [data-tk-pick-close]') : null;
      if (!t) return;
      if (!t.closest || !t.closest('#tkTourPicker')) return;
      e.preventDefault();
      if (t.hasAttribute('data-tk-pick-close')) { call('closeModal'); return; }
      pickCourse(t.getAttribute('data-tk-course'));
    });

    // 튜토리얼 중 강조된 요소를 직접 눌러도 앱 동작 대신 다음 단계로(안전)
    document.addEventListener('click', (e) => {
      if (!T.active) return;
      const step = curStep();
      if (!step) return;
      let el = null;
      try { el = step.target && step.target(); } catch (err) { el = null; }
      if (el && (e.target === el || (el.contains && el.contains(e.target)))) {
        e.preventDefault();
        e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        activateStep();
      }
    }, true);
  }

  /* ───────────────────────── 시작 ───────────────────────── */
  function boot() {
    ensureOverlay();
    bindGlobal();
    // 첫 실행 자동 시작 — 진짜 새 도장일 때만 (기존 도장은 건드리지 않음)
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      if (T.active) { clearInterval(timer); return; }
      if (tries > 720) { clearInterval(timer); return; }   // 3분까지 기다림 (첫 방문 잠금 화면에서 체험 시작을 마치면 이어서 시작)
      let fresh = false;
      try { fresh = isFreshFirstRun(); } catch (e) { fresh = false; }
      if (!fresh) { clearInterval(timer); return; }
      const sp = document.getElementById('splash-screen');
      if (sp && !sp.classList.contains('hide')) return;
      if (isModalOpenDom()) return;
      if (isSales()) {
        // 판매용: 앱이 관리 메뉴(허브)를 열면 그때 시작
        const back = document.getElementById('drawerBackdrop');
        const hub = document.getElementById('drawerHub');
        if (!(back && back.classList.contains('open') && hub && !hub.hidden)) return;
        clearInterval(timer);
        setTimeout(() => { if (!T.active && isFreshFirstRun()) startTour('core'); }, 280);
      } else {
        // 도장용: 기본 화면(키패드) → 관리 메뉴를 열고 핵심 안내 시작
        clearInterval(timer);
        setTimeout(() => {
          if (T.active || !isFreshFirstRun()) return;
          if (!isDrawerOpenDom()) call('openDrawer');
          setTimeout(() => { if (!T.active && isFreshFirstRun()) startTour('core'); }, 380);
        }, 500);
      }
    }, 250);
  }

  window.tkpTourOpenPicker = openTourPicker;
  window.TkProTour = {
    start: (kind) => startTour(kind || 'core'),
    autoStart: (kind, opts) => autoStartTour(kind, opts),
    isSeen: (kind) => isTourSeen(kind),
    seenKey: (kind) => seenKeyOf(kind),
    skip: () => skipTour(),
    finish: () => finishTour(),
    isActive: () => T.active,
    current: () => {
      const s = curStep();
      return s ? { id: s.id, num: s.num, total: T.total, kind: T.kind } : null;
    },
    isFreshFirstRun: isFreshFirstRun,
    isPlaceholderRoster: isPlaceholderRoster,
    courseList: courseList,
    openPicker: openTourPicker
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
