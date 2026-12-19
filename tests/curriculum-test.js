/* 마스터 커리큘럼 진행 모드 자동 검증 테스트 (8단계 32미션 링크·진도율·상태 전이) */
module.exports = function (MT, ok) {
  const C = MT.curriculum;
  ok(!!C && Array.isArray(C.STAGES) && C.STAGES.length === 8, 'curriculum has 8 stages');
  const keys = new Set();
  const lessonIds = new Set((MT.lessons || []).map((l) => l.id));
  const cSceneIds = new Set(((MT.courses && MT.courses.c && MT.courses.c.scenes) || []).map((s) => s.id));

  let totalItems = 0;
  C.STAGES.forEach((st) => {
    st.items.forEach((it) => {
      totalItems++;
      ok(!keys.has(it.k), 'curriculum unique key ' + it.k);
      keys.add(it.k);
      if (it.type === 'lesson') ok(lessonIds.has(it.id), 'curriculum lesson exists ' + it.id);
      if (it.type === 'lessonMulti') it.ids.forEach((id) => ok(lessonIds.has(id), 'curriculum multi lesson exists ' + id));
      if (it.type === 'sim') ok(!!MT.scenarioById(it.id), 'curriculum sim exists ' + it.id);
      if (it.type === 'scene' && it.course === 'c') ok(cSceneIds.has(it.id), 'curriculum c-scene exists ' + it.id);
    });
  });
  ok(totalItems === 32, 'curriculum total 32 missions', totalItems);

  // 진도율 자동 계산 & 다음 미션 전이 검증 (메모리 모의 저장소)
  const oldGet = MT.store.get, oldSet = MT.store.set;
  const mem = {};
  MT.store.get = (k, d) => (k in mem ? JSON.parse(mem[k]) : d);
  MT.store.set = (k, v) => { mem[k] = JSON.stringify(v); };

  const s0 = C.summary();
  ok(s0.done === 0 && s0.pct === 0 && s0.nextItem && s0.nextItem.item.k === 'hts', 'curriculum starts at 0% with interactive HTS tour', s0.pct + ' ' + (s0.nextItem && s0.nextItem.item.k));

  // 1단계 4개 미션 모두 완료 시 2단계로 자동 이동
  MT.store.set('lessons', { L0: true, L5: true });
  MT.store.set('htsTour', 4);
  MT.store.set('pad', [{ score: 88 }]);
  const s1 = C.summary();
  ok(s1.done === 4 && s1.stages[0].complete && s1.currentStage === 'st2' && s1.nextItem.item.k === 'l:L1', 'curriculum advances to stage 2 after stage 1 complete', s1.currentStage);

  // 모든 미션 완료 시 100% · 마스터 트레이더 도달
  const allL = {};
  (MT.lessons || []).forEach((l) => { allL[l.id] = true; });
  MT.store.set('lessons', allL);
  MT.store.set('c-scene', [{ id: 'c-sort', score: 90 }]);
  MT.store.set('results', ['judge', 'strike', 'tempt', 'pair', 'breakout', 'rebreak', 'sangtta', 'openbet', 'jongga', 'vi', 'leader', 'nakju'].map((id) => ({ id: id, score: 85 })));
  MT.store.set('day-run', { level: 3, days: [{ lv: 1, parts: { sum: 80 } }, { lv: 2, parts: { sum: 78 } }, { lv: 3, parts: { sum: 82 } }] });
  const sAll = C.summary();
  ok(sAll.done === 32 && sAll.pct === 100 && !sAll.nextItem && /마스터/.test(sAll.rank), 'curriculum reaches 100% master rank', sAll.pct + '% ' + sAll.done);

  // 커리큘럼 진행 모드 세션 활성/종료 검증
  C.start('hts');
  ok(C.isActive() === true && MT.store.get('curLastKey') === 'hts', 'curriculum session start sets active & lastKey');
  C.stop();
  ok(C.isActive() === false, 'curriculum session stop clears active');

  MT.store.get = oldGet;
  MT.store.set = oldSet;
};
