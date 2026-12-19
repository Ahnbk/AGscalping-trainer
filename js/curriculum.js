/* 마스터 커리큘럼 진행 모드 (#curriculum):
   환경·손동작 → 생존·금기 → 시황·DB → 호가·탈출 → 주력 기법 → 확장 기법 → 상급 대응 → 하루 실전 졸업 (8단계 32미션).
   모든 진도율은 앱의 실제 저장소(lessons, results, scene-c, pad, hts, day-run)에서 실시간 자동 계산한다. */
(function (root) {
  const MT = root.MT;
  const h = (...a) => MT.h(...a);

  const STAGES = [
    {
      id: 'st1', no: 1, title: '환경 세팅 & 호가창 손동작', tag: '화면 보며 익히기',
      why: '글로만 외우지 않고 실제 호가창·차트·체결창에 위치 표시를 보며 직접 눌러 손에 익힙니다.',
      items: [
        { k: 'hts', type: 'hts', title: 'HTS 호가주문창 둘러보기 (실제 창 위치 표시 가이드)', goal: '둘러보기 4단계+ 또는 과제 1회', href: '#train/hts', altHref: '#train/hts/practice', altText: '실전 과제' },
        { k: 'pad', type: 'pad', min: 80, title: '호가창 클릭 주문 연습 (9가지 손동작 실습)', goal: '실전 80점 이상', href: '#train/pad', altHref: '#train/pad/practice', altText: '실전 연습' },
        { k: 'l:L0', type: 'lesson', id: 'L0', title: '훈련 화면 읽는 법 정리 (1등주·2등주·프로그램 · L0)', goal: '레슨 완료', href: '#learn/L0', altHref: '#train/pair/guide', altText: '호가창 가이드' },
        { k: 'l:L5', type: 'lesson', id: 'L5', title: 'HTS 세팅 · 듀얼 모니터 배치 (L5)', goal: '레슨 완료', href: '#learn/L5', altHref: '#h/home', altText: 'HTS 배치 실습' },
      ],
    },
    {
      id: 'st2', no: 2, title: '생존 철학 · 절대 금기 · 계좌 솔루션', tag: '안 잃는 법',
      why: '수익을 내기 전에 깡통을 피하는 자금관리·손절 심법·계좌 병목 진단을 먼저 체화합니다.',
      items: [
        { k: 'l:L1', type: 'lesson', id: 'L1', title: '4대 핵심 철학 · 영점 조절 (L1)', goal: '레슨 완료', href: '#learn/L1' },
        { k: 'l:L13', type: 'lesson', id: 'L13', title: '자금관리 · 매일 출금 · 시드 증액 (L13)', goal: '레슨 완료', href: '#learn/L13' },
        { k: 'l:L14', type: 'lesson', id: 'L14', title: '손절 · 멘탈 · 심법 (L14)', goal: '레슨 완료', href: '#learn/L14' },
        { k: 'sc:c-sort', type: 'scene', course: 'c', id: 'c-sort', min: 80, title: '실전 판단 혼합 (지뢰 · 결단 · 복기 · 계좌 솔루션)', goal: '실전 80점 이상', href: '#c/train/scene/c-sort', altHref: '#c/train/scene/c-sort/practice', altText: '실전 평가' },
      ],
    },
    {
      id: 'st3', no: 3, title: '시황 · 코스피/코스닥 분리 판별 · 매일 DB', tag: '장세와 종목',
      why: '코스피·코스닥 거래대금 분리 판별과 전날 15:30 DB 루틴이 매일 아침 승률의 70%를 결정합니다.',
      items: [
        { k: 'l:L2', type: 'lesson', id: 'L2', title: '공통 6대 정량 기준 · 호가 두께 (L2)', goal: '레슨 완료', href: '#learn/L2' },
        { k: 'l:L4', type: 'lesson', id: 'L4', title: '테마 DB와 1·2·3등주 서열 정하기 (L4)', goal: '레슨 완료', href: '#learn/L4' },
        { k: 'l:L6', type: 'lesson', id: 'L6', title: '하루 타임라인 08:00~20:00 (L6)', goal: '레슨 완료', href: '#learn/L6' },
        { k: 'l:L12', type: 'lesson', id: 'L12', title: '기법 고르기 & 코스피·코스닥 분리 판별 (L12)', goal: '레슨 완료', href: '#learn/L12' },
      ],
    },
    {
      id: 'st4', no: 4, title: '호가창 판독 · 허수 구별 · 3-Strike 탈출', tag: '방어와 탈출',
      why: '진입보다 탈출이 먼저입니다. 허수벽을 걸러내고 3-Strike(시가·프로그램·체결)로 기계적 탈출을 익힙니다.',
      items: [
        { k: 'l:L3', type: 'lesson', id: 'L3', title: '호가창 · 체결창 · 프로그램 판독 (L3)', goal: '레슨 완료', href: '#learn/L3' },
        { k: 'sim:judge', type: 'sim', id: 'judge', min: 80, title: '허수 · 진성 판별 훈련', goal: '실전 80점 이상', href: '#train/judge/guide', altHref: '#train/judge/practice', altText: '실전 연습' },
        { k: 'sim:strike', type: 'sim', id: 'strike', min: 80, title: '3-Strike 탈출 (지수 윗꼬리 · 15:10 청산)', goal: '실전 80점 이상', href: '#train/strike/guide', altHref: '#train/strike/practice', altText: '실전 연습' },
        { k: 'sim:tempt', type: 'sim', id: 'tempt', min: 80, title: '유혹 견디기 (선취매 · FOMO · 보험혼합 금지)', goal: '실전 80점 이상', href: '#train/tempt/guide', altHref: '#train/tempt/practice', altText: '실전 연습' },
      ],
    },
    {
      id: 'st5', no: 5, title: '핵심 주력 기법 — 짝꿍 · 돌파 · 눌림 재돌파', tag: '오전 주력',
      why: '오전 골든타임(09:03~10:30)에 가장 빈번하고 손익비가 뛰어난 3대 핵심 주력 기법을 마스터합니다.',
      items: [
        { k: 'lm:L7+L8', type: 'lessonMulti', ids: ['L7', 'L8'], title: '짝꿍매매(L7) · 돌파매매(L8) 이론', goal: '두 레슨 완료', href: '#learn/L7', altHref: '#learn/L8', altText: 'L8 돌파' },
        { k: 'sim:pair', type: 'sim', id: 'pair', min: 80, title: '짝꿍매매 (1등주 잠김 → 2등주)', goal: '실전 80점 이상', href: '#train/pair/guide', altHref: '#train/pair/practice', altText: '실전 연습' },
        { k: 'sim:breakout', type: 'sim', id: 'breakout', min: 80, title: '돌파매매 (라운드피겨 · 시가지지 선제돌파)', goal: '실전 80점 이상', href: '#train/breakout/guide', altHref: '#train/breakout/practice', altText: '실전 연습' },
        { k: 'sim:rebreak', type: 'sim', id: 'rebreak', min: 80, title: '재돌파 · 호가창 눌림목 (물타기 금지)', goal: '실전 80점 이상', href: '#train/rebreak/guide', altHref: '#train/rebreak/practice', altText: '실전 연습' },
      ],
    },
    {
      id: 'st6', no: 6, title: '확장 기법 — 상따 · 시가 베팅 · 종가 · NXT', tag: '전천후 확장',
      why: '장전 NXT 프리마켓, 개장 시가 베팅, 10시 전 첫 상따, 15~17시 종가 베팅까지 하루 전 구간을 커버합니다.',
      items: [
        { k: 'lm:L9+L11', type: 'lessonMulti', ids: ['L9', 'L11'], title: '상따(L9) · 종가·시가 베팅(L11) 이론', goal: '두 레슨 완료', href: '#learn/L9', altHref: '#learn/L11', altText: 'L11 종가·시가' },
        { k: 'sim:sangtta', type: 'sim', id: 'sangtta', min: 80, title: '상따 매매 (오전 10시 전 1등주 첫 상한가)', goal: '실전 80점 이상', href: '#train/sangtta/guide', altHref: '#train/sangtta/practice', altText: '실전 연습' },
        { k: 'sim:openbet', type: 'sim', id: 'openbet', min: 80, title: '시가 베팅 (프리마켓 허수 갭 · 신규주)', goal: '실전 80점 이상', href: '#train/openbet/guide', altHref: '#train/openbet/practice', altText: '실전 연습' },
        { k: 'sim:jongga', type: 'sim', id: 'jongga', min: 80, title: '종가 베팅 (17시 NXT · 08시 거시 반전 청산)', goal: '실전 80점 이상', href: '#train/jongga/guide', altHref: '#train/jongga/practice', altText: '실전 연습' },
      ],
    },
    {
      id: 'st7', no: 7, title: '상급 대응 — VI · 대장 체인지 · 낙주 매매', tag: '변동성 마스터',
      why: '급락 패닉장과 VI 변동성, 1·2등주 역전 순간까지 흔들리지 않고 대응하는 최상급 스킬을 완성합니다.',
      items: [
        { k: 'lm:L10+L15', type: 'lessonMulti', ids: ['L10', 'L15'], title: '낙주 매매(L10) · 복기 로드맵(L15) 이론', goal: '두 레슨 완료', href: '#learn/L10', altHref: '#learn/L15', altText: 'L15 복기' },
        { k: 'sim:vi', type: 'sim', id: 'vi', min: 80, title: 'VI 대응 (개장 직후 동적 VI · 해제 대응)', goal: '실전 80점 이상', href: '#train/vi/guide', altHref: '#train/vi/practice', altText: '실전 연습' },
        { k: 'sim:leader', type: 'sim', id: 'leader', min: 80, title: '대장 체인지 (2등주 역전 상한가 대응)', goal: '실전 80점 이상', href: '#train/leader/guide', altHref: '#train/leader/practice', altText: '실전 연습' },
        { k: 'sim:nakju', type: 'sim', id: 'nakju', min: 80, title: '낙주 매매 (형님주 바닥 · 가짜 바닥 구별)', goal: '실전 80점 이상', href: '#train/nakju/guide', altHref: '#train/nakju/practice', altText: '실전 연습' },
      ],
    },
    {
      id: 'st8', no: 8, title: '최종 졸업 — 하루 실전 풀코스 (1·2·3단계)', tag: '실전 통합',
      why: '전날 DB → 08:30 장세 → 09:05 풍향계 → 골든타임(기법 미표기) → 종가 → O/X 복기까지 하루 전체를 완주합니다.',
      items: [
        { k: 'l:L16', type: 'lesson', id: 'L16', title: '절대 금지 10계명 & 체크리스트 (L16)', goal: '레슨 완료', href: '#learn/L16' },
        { k: 'day:1', type: 'day', lv: 1, min: 0, title: '하루 실전 1단계 (가이드 모드) 완주', goal: '1회 이상 완료', href: '#train/day' },
        { k: 'day:2', type: 'day', lv: 2, min: 70, title: '하루 실전 2단계 (힌트 모드) 통과', goal: '70점 이상', href: '#train/day' },
        { k: 'day:3', type: 'day', lv: 3, min: 75, title: '하루 실전 3단계 (실전 · 20초 타이머) 졸업', goal: '75점 이상', href: '#train/day' },
      ],
    },
  ];

  function evalItem(it) {
    const lessons = MT.store.get('lessons', {});
    if (it.type === 'lesson') {
      const ok = !!lessons[it.id];
      return { done: ok, status: ok ? '완료' : '미완료', nextHref: it.href };
    }
    if (it.type === 'lessonMulti') {
      const doneCnt = it.ids.filter((id) => !!lessons[id]).length;
      const ok = doneCnt === it.ids.length;
      const firstTodo = it.ids.find((id) => !lessons[id]) || it.ids[0];
      return { done: ok, status: ok ? '모두 완료' : doneCnt + ' / ' + it.ids.length + ' 완료', nextHref: '#learn/' + firstTodo };
    }
    if (it.type === 'hts') {
      const hr = MT.store.get('hts', []), tour = MT.store.get('htsTour', 0);
      const ok = hr.length > 0 || tour >= 3;
      return { done: ok, status: hr.length ? '과제 ' + hr.length + '회 (최고 ' + Math.max(...hr.map((x) => x.score)) + '점)' : tour ? '둘러보기 ' + (tour + 1) + '단계' : '미완료', nextHref: tour >= 3 ? it.altHref : it.href };
    }
    if (it.type === 'pad') {
      const pr = MT.store.get('pad', []);
      const best = pr.length ? Math.max(...pr.map((x) => x.score)) : null;
      const ok = best != null && best >= it.min;
      return { done: ok, status: best != null ? '최고 ' + best + '점' : '미완료', nextHref: best == null ? it.href : it.altHref };
    }
    if (it.type === 'scene') {
      const key = it.course === 'c' ? 'c-scene' : 'scene';
      const list = (MT.store.get(key, []) || []).filter((x) => x.id === it.id);
      const best = list.length ? Math.max(...list.map((x) => x.score)) : null;
      const ok = best != null && best >= it.min;
      return { done: ok, status: best != null ? '최고 ' + best + '점' : '미완료', nextHref: best == null ? it.href : it.altHref };
    }
    if (it.type === 'sim') {
      const res = (MT.store.get('results', []) || []).filter((x) => x.id === it.id);
      const best = res.length ? Math.max(...res.map((x) => x.score)) : null;
      const ok = best != null && best >= it.min;
      return { done: ok, status: best != null ? '최고 ' + best + '점 (' + res.length + '회)' : '미완료', nextHref: best == null ? it.href : it.altHref };
    }
    if (it.type === 'day') {
      const dg = MT.day && MT.day.load ? MT.day.load() : MT.store.get('day-run', { days: [] });
      const runs = (dg.days || []).filter((d) => d.lv === it.lv);
      const best = runs.length ? Math.max(...runs.map((d) => (d.parts && d.parts.sum) || 0)) : null;
      const ok = best != null && best >= it.min;
      return { done: ok, status: best != null ? '최고 ' + best + '점 (' + runs.length + '회)' : '미완료', nextHref: it.href };
    }
    return { done: false, status: '미완료', nextHref: it.href };
  }

  function summary() {
    let total = 0, done = 0, currentStage = null, nextItem = null;
    const stages = STAGES.map((st) => {
      const items = st.items.map((it) => {
        const ev = evalItem(it);
        total++;
        if (ev.done) done++;
        if (!ev.done && !nextItem) { nextItem = { stage: st, item: it, ev: ev }; currentStage = st.id; }
        return { item: it, ev: ev };
      });
      const stDone = items.filter((x) => x.ev.done).length;
      return { stage: st, items: items, done: stDone, total: items.length, pct: Math.round(stDone / items.length * 100), complete: stDone === items.length };
    });
    const pct = total ? Math.round(done / total * 100) : 0;
    const rank = pct >= 100 ? '🏆 마스터 트레이더' : pct >= 75 ? '🔥 실전 상급자' : pct >= 50 ? '⚡ 실전 중급자' : pct >= 25 ? '🧭 기본기 완성 중' : '🌱 입문 트레이더';
    return { stages: stages, total: total, done: done, pct: pct, rank: rank, currentStage: currentStage, nextItem: nextItem };
  }

  function isActive() { return !!MT.store.get('curActive', false); }
  function start(itemKey) {
    MT.store.set('curActive', true);
    if (itemKey) MT.store.set('curLastKey', itemKey);
  }
  function stop() {
    MT.store.set('curActive', false);
    const old = typeof document !== 'undefined' && document.getElementById('cur-ribbon');
    if (old) old.remove();
  }
  function findItem(k) {
    for (const st of STAGES) {
      const it = st.items.find((x) => x.k === k);
      if (it) return { stage: st, item: it };
    }
    return null;
  }

  function renderRibbon() {
    if (typeof document === 'undefined') return;
    const viewEl = document.getElementById('view');
    if (!viewEl || !viewEl.parentNode) return;
    const old = document.getElementById('cur-ribbon');
    const hash = (location.hash || '#home').replace(/^#/, '');
    // 커리큘럼 홈 자체에서는 히어로 카드가 있으므로 상단 리본 생략
    if (!isActive() || hash === 'curriculum') { if (old) old.remove(); return; }
    const sum = summary();
    const lastKey = MT.store.get('curLastKey', '');
    const curRef = findItem(lastKey);
    const curEv = curRef ? evalItem(curRef.item) : null;
    const curDone = !!(curEv && curEv.done);
    const label = curRef ? (curRef.stage.no + '단계 · ' + curRef.item.title) : (sum.nextItem ? sum.nextItem.stage.no + '단계 · ' + sum.nextItem.item.title : '전체 마스터 완료!');
    const nextHref = sum.nextItem ? sum.nextItem.ev.nextHref : '#train/day';
    const nextKey = sum.nextItem ? sum.nextItem.item.k : '';

    const bar = h('div', { id: 'cur-ribbon', class: 'cur-ribbon' + (curDone ? ' done' : ''), role: 'region', 'aria-label': '커리큘럼 진행 상태' }, [
      h('div', { class: 'cur-rb-l' }, [
        h('span', { class: 'cur-rb-badge' }, ['🎓 커리큘럼']),
        h('b', { class: 'cur-rb-now' }, [label]),
        curDone ? h('span', { class: 'cur-rb-ok' }, ['✓ 완료!']) : null,
      ].filter(Boolean)),
      h('div', { class: 'cur-rb-m' }, [
        h('div', { class: 'cur-rb-bar' }, [h('i', { style: 'width:' + sum.pct + '%' })]),
        h('span', { class: 'cur-rb-pct' }, [sum.pct + '% (' + sum.done + '/' + sum.total + ')']),
      ]),
      h('div', { class: 'cur-rb-r' }, [
        curDone && sum.nextItem ? h('a', { class: 'btn small cur-rb-next', href: nextHref, onclick: () => start(nextKey) }, ['다음 미션 ▶']) : null,
        h('a', { class: 'btn small ghost', href: '#curriculum' }, ['🎓 커리큘럼 홈']),
        h('button', { type: 'button', class: 'cur-rb-x', title: '커리큘럼 모드 종료', 'aria-label': '커리큘럼 모드 종료', onclick: stop }, ['✕']),
      ].filter(Boolean)),
    ]);
    if (old) old.replaceWith(bar);
    else viewEl.parentNode.insertBefore(bar, viewEl);
  }

  function view(rootEl) {
    const sum = summary();
    const hero = h('section', { class: 'cur-hero' }, [
      h('div', { class: 'cur-hero-top' }, [
        h('div', null, [
          h('span', { class: 'cur-rank' }, [sum.rank]),
          h('h1', null, ['마스터 커리큘럼']),
          h('p', { class: 'muted' }, ['환경·금기·시황·호가·기법·하루 실전까지, 위에서 아래로 그대로 따라가면 전업 수준의 원칙이 몸에 뱁니다.']),
        ]),
        h('div', { class: 'cur-pct-box' }, [
          h('b', { class: 'cur-pct' }, [sum.pct + '%']),
          h('small', null, [sum.done + ' / ' + sum.total + ' 미션 완료']),
        ]),
      ]),
      h('div', { class: 'cur-bar', role: 'progressbar', 'aria-valuenow': String(sum.pct), 'aria-valuemin': '0', 'aria-valuemax': '100' }, [
        h('i', { style: 'width:' + sum.pct + '%' }),
      ]),
      sum.nextItem ? h('div', { class: 'cur-next' }, [
        h('div', { class: 'cur-next-info' }, [
          h('span', { class: 'cur-next-l' }, ['지금 할 차례 · ' + sum.nextItem.stage.no + '단계 ' + sum.nextItem.stage.title]),
          h('b', null, [sum.nextItem.item.title]),
          h('small', { class: 'muted' }, ['통과 기준: ' + sum.nextItem.item.goal + ' · 현재: ' + sum.nextItem.ev.status]),
        ]),
        h('a', { class: 'btn big', href: sum.nextItem.ev.nextHref, onclick: () => start(sum.nextItem.item.k) }, ['▶ 지금 바로 시작하기']),
      ]) : h('div', { class: 'cur-next done' }, [
        h('div', { class: 'cur-next-info' }, [
          h('span', { class: 'cur-next-l' }, ['🏆 전체 8단계 마스터 완료!']),
          h('b', null, ['모든 커리큘럼을 통과했습니다. 매일 하루 실전 3단계로 감각을 유지하세요.']),
        ]),
        h('a', { class: 'btn big', href: '#train/day', onclick: () => start('day:3') }, ['▶ 하루 실전 3단계']),
      ]),
    ]);

    const list = h('div', { class: 'cur-stages' }, sum.stages.map((s) => {
      const isNow = sum.currentStage === s.stage.id;
      const cls = 'cur-stage' + (s.complete ? ' complete' : isNow ? ' now' : '');
      const det = h('details', { class: cls, open: isNow || (!sum.currentStage && s.stage.no === 8) }, [
        h('summary', { class: 'cur-st-h' }, [
          h('span', { class: 'cur-st-no' }, [s.complete ? '✓' : String(s.stage.no)]),
          h('div', { class: 'cur-st-t' }, [
            h('div', { class: 'cur-st-row' }, [
              h('b', null, [s.stage.no + '단계 · ' + s.stage.title]),
              h('span', { class: 'cur-st-tag' }, [s.stage.tag]),
              h('span', { class: 'cur-st-prog' }, [s.done + '/' + s.total + ' (' + s.pct + '%)']),
            ]),
            h('p', { class: 'cur-st-why' }, [s.stage.why]),
          ]),
        ]),
        h('ul', { class: 'cur-items' }, s.items.map(({ item, ev }) => {
          const isTarget = sum.nextItem && sum.nextItem.item.k === item.k;
          return h('li', { class: 'cur-item' + (ev.done ? ' done' : '') + (isTarget ? ' target' : '') }, [
            h('span', { class: 'cur-ck', 'aria-hidden': 'true' }, [ev.done ? '✓' : isTarget ? '▶' : '○']),
            h('div', { class: 'cur-it-b' }, [
              h('b', null, [item.title]),
              h('div', { class: 'cur-it-m' }, [
                h('span', { class: 'cur-goal' }, ['기준: ' + item.goal]),
                h('span', { class: 'cur-stat' + (ev.done ? ' ok' : '') }, [ev.status]),
              ]),
            ]),
            h('div', { class: 'cur-it-acts' }, [
              h('a', { class: 'btn small' + (ev.done ? ' ghost' : ''), href: item.href, onclick: () => start(item.k) }, [item.altHref ? (item.type === 'lessonMulti' ? item.ids[0] : '가이드') : (ev.done ? '복습' : '시작')]),
              item.altHref ? h('a', { class: 'btn small ' + (ev.done ? 'ghost' : 'alt'), href: item.altHref, onclick: () => start(item.k) }, [item.altText || '실전']) : null,
            ].filter(Boolean)),
          ]);
        })),
      ]);
      return det;
    }));

    MT.put(rootEl, hero, list);
  }

  MT.curriculum = { STAGES: STAGES, evalItem: evalItem, summary: summary, isActive: isActive, start: start, stop: stop, renderRibbon: renderRibbon, view: view };
})(typeof window !== 'undefined' ? window : globalThis);
