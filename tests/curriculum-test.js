/* 전 과정 통합 마스터 커리큘럼 진행 모드 자동 검증 테스트 (5개 전 과정 · 10단계 40미션) */
module.exports = function (MT, ok) {
  const C = MT.curriculum;
  ok(!!C && Array.isArray(C.STAGES) && C.STAGES.length === 9, 'curriculum has 9 stages');
  const keys = new Set();
  const lessonIds = new Set((MT.lessons || []).map((l) => l.id));
  const sceneIdsOf = (cid) => new Set(((MT.courses && MT.courses[cid] && MT.courses[cid].scenes) || []).map((s) => s.id));
  const hSceneIds = new Set(MT.setup && MT.setup.sitDrill ? [MT.setup.sitDrill.id] : []);

  let totalItems = 0;
  C.STAGES.forEach((st) => {
    st.items.forEach((it) => {
      totalItems++;
      ok(!keys.has(it.k), 'curriculum unique key ' + it.k);
      keys.add(it.k);
      if (it.type === 'lesson') ok(lessonIds.has(it.id), 'curriculum lesson exists ' + it.id);
      if (it.type === 'lessonMulti') it.ids.forEach((id) => ok(lessonIds.has(id), 'curriculum multi lesson exists ' + id));
      if (it.type === 'sim') ok(!!MT.scenarioById(it.id), 'curriculum sim exists ' + it.id);
      if (it.type === 'scene') {
        const set = it.course === 'h' ? hSceneIds : sceneIdsOf(it.course);
        ok(set.has(it.id), 'curriculum scene exists ' + it.course + ':' + it.id);
      }
    });
  });
  ok(totalItems === 36, 'curriculum total 36 missions', totalItems);

  // 진도율 자동 계산 & 다음 미션 전이 검증 (메모리 모의 저장소)
  const oldGet = MT.store.get, oldSet = MT.store.set;
  const mem = {};
  MT.store.get = (k, d) => (k in mem ? JSON.parse(mem[k]) : d);
  MT.store.set = (k, v) => { mem[k] = JSON.stringify(v); };

  const s0 = C.summary();
  ok(s0.done === 0 && s0.pct === 0 && s0.nextItem && s0.nextItem.item.k === 'hts', 'curriculum starts at 0% with interactive HTS tour', s0.pct + ' ' + (s0.nextItem && s0.nextItem.item.k));

  // 1단계 4개 미션 완료 시 2단계로 자동 이동
  MT.store.set('htsTour', 4);
  MT.store.set('pad', [{ score: 88 }]);
  MT.store.set('h-scene', [{ id: 'h-sit', score: 90 }]);
  MT.store.set('lessons', { L0: true, L5: true });
  const s1 = C.summary();
  ok(s1.done === 4 && s1.stages[0].complete && s1.currentStage === 'st2' && s1.nextItem.item.k === 'lm:L1+L13+L14', 'curriculum advances to stage 2 after stage 1 complete', s1.currentStage + ' ' + (s1.nextItem && s1.nextItem.item.k));

  // 모든 40미션 완료 시 100% · 마스터 트레이더 도달
  const allL = {};
  (MT.lessons || []).forEach((l) => { allL[l.id] = true; });
  MT.store.set('lessons', allL);
  MT.store.set('c-scene', ['c-sort', 'c-money', 'c-check', 'c-day', 'c-news'].map((id) => ({ id: id, score: 90 })));
  MT.store.set('t-scene', ['t-regime', 't-leader', 't-zone', 't-exit'].map((id) => ({ id: id, score: 88 })));
  MT.store.set('results', ['judge', 'strike', 'tempt', 'pair', 'breakout', 'rebreak', 'sangtta', 'openbet', 'jongga', 'vi', 'leader', 'nakju'].map((id) => ({ id: id, score: 85 })));
  MT.store.set('day-run', { level: 3, days: [{ lv: 1, parts: { sum: 80 } }, { lv: 2, parts: { sum: 78 } }, { lv: 3, parts: { sum: 82 } }] });
  const sAll = C.summary();
  ok(sAll.done === 36 && sAll.pct === 100 && !sAll.nextItem && /마스터/.test(sAll.rank), 'curriculum reaches 100% master rank across all 4 courses', sAll.pct + '% ' + sAll.done);

  // 커리큘럼 진행 모드 세션 활성/종료 및 처음부터 초기화(reset) 검증
  C.start('hts');
  ok(C.isActive() === true && MT.store.get('curLastKey') === 'hts', 'curriculum session start sets active & lastKey');
  C.stop();
  ok(C.isActive() === false, 'curriculum session stop clears active');
  const oldRem = MT.store.remove;
  MT.store.remove = (k) => { delete mem[k]; };
  C.reset();
  const sReset = C.summary();
  ok(sReset.done === 0 && sReset.pct === 0 && !C.isActive(), 'curriculum reset returns to 0%', sReset.pct);
  MT.store.remove = oldRem;

  MT.store.get = oldGet;
  MT.store.set = oldSet;
};
