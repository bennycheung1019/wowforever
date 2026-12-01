(() => {
  'use strict';
  const { gear:allGear, dungeons, tokens:allTokens, comparisonGear, soloGear, isHordeGear } = window.WOW_DATA;
  const gear = allGear.filter(isHordeGear);
  const tokens = allTokens.filter(isHordeGear);
  const {item:itemLink, route:routeLink} = window.WOW_POPUP;
  const matchesDungeon = (item, id) => (item.dungeons || [item.dungeon]).includes(id);
  const STORAGE_KEY = 'wowforever-druid-progress-v1';
  const allGearIds = new Set([...allGear, ...window.WOW_SET.upgrades, ...comparisonGear, ...soloGear].map(item => item.id));
  const allTokenIds = new Set(allTokens.map(item => item.id));
  const defaults = () => ({ version: 1, owned: [], purchased: [], selected: tokens.filter(item => item.recommended).map(item => item.id), coinHeld: 0 });
  let state = load();
  const requestedDungeon = new URLSearchParams(location.search).get('dungeon');
  let dungeon = dungeons.some(entry => entry.id === requestedDungeon) ? requestedDungeon : 'all';
  const $ = id => document.getElementById(id);

  function cleanState(input) {
    if (!input || typeof input !== 'object' || input.version !== 1 || !Array.isArray(input.owned) || !Array.isArray(input.purchased) || !Array.isArray(input.selected)) throw new Error('備份格式不正確。');
    return {
      version: 1,
      owned: [...new Set(input.owned.filter(id => typeof id === 'string' && allGearIds.has(id)))],
      purchased: [...new Set(input.purchased.filter(id => typeof id === 'string' && allTokenIds.has(id)))],
      selected: [...new Set(input.selected.filter(id => typeof id === 'string' && allTokenIds.has(id)))],
      coinHeld: Number.isSafeInteger(input.coinHeld) && input.coinHeld >= 0 ? input.coinHeld : 0
    };
  }
  function load() {
    try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? cleanState(JSON.parse(saved)) : defaults(); }
    catch { return defaults(); }
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); setStatus('已自動儲存進度。'); }
    catch { setStatus('瀏覽器無法儲存，請下載備份。'); }
  }
  function setStatus(message) { $('status').textContent = message; }
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  function specLabel(spec) { return spec === 'feral' ? '貓德' : '恢復德'; }
  function priorityLabel(priority) { return ({high:'主刷目標',medium:'替代選擇',set:'套裝前置'})[priority]; }
  const needMethods = {
    '需求':'可 Need',
    '區域掉落':'副本掉落可 Need',
    '特殊召喚':'召喚後掉落可 Need',
    '掉落／召喚寶箱':'首領掉落可 Need／召喚寶箱'
  };
  const weaponSlots = new Set(['主手','副手','雙手武器']);
  const routeMethods = {
    '寶箱':'開箱／隊伍分配',
    '配方掉落':'副本掉配方 · 取得成品須製作',
    '副本任務前置':'副本前置 · 完成任務鏈領取',
    '掉落待核':'掉落來源待核',
    '任務':'交任務領取',
    '任務／召喚':'召喚後交任務領取'
  };
  function lootLabel(item) {
    return needMethods[item.method] || routeMethods[item.method] || item.method;
  }
  function toggle(arrayName, id) { state[arrayName] = state[arrayName].includes(id) ? state[arrayName].filter(value => value !== id) : [...state[arrayName], id]; save(); render(); }

  function renderNav() {
    const options = [{id:'all',name:'全部副本',short:'ALL',detail:'完整清單'}, ...dungeons];
    $('dungeonNav').innerHTML = options.map(item => `<button type="button" class="dungeon-button ${dungeon === item.id ? 'active' : ''}" data-dungeon="${item.id}" aria-pressed="${dungeon === item.id}"><span class="dungeon-monogram">${item.short === 'ALL' ? '✦' : item.short.slice(0,2)}</span><span class="dungeon-name"><strong>${item.name}</strong><small>${item.detail}</small></span><span class="nav-count">${item.id === 'all' ? gear.length : gear.filter(g => matchesDungeon(g, item.id)).length}</span></button>`).join('');
  }
  function filteredGear() {
    const query = $('search').value.trim().toLocaleLowerCase();
    const spec = $('specFilter').value;
    const priority = $('priorityFilter').value;
    return gear.filter(item => (dungeon === 'all' || matchesDungeon(item, dungeon))
      && (spec === 'all' || item.spec === spec)
      && (priority === 'all' || item.priority === priority)
      && ($('gearType').value !== 'weapon' || weaponSlots.has(item.slot))
      && (!$('needOnly').checked || Boolean(needMethods[item.method]))
      && (!$('hideOwned').checked || !state.owned.includes(item.id))
      && (!query || [item.name,item.original,item.slot,item.source,specLabel(item.spec),...dungeons.filter(d => matchesDungeon(item,d.id)).map(d => d.name)].filter(Boolean).join(' ').toLocaleLowerCase().includes(query)));
  }
  function renderGear() {
    const items = filteredGear();
    $('gearSub').textContent = dungeon === 'all' ? '副本掉落、任務獎勵及來源狀態逐項列出。' : `${dungeons.find(d => d.id === dungeon).detail} · ${items.length} 件符合目前篩選`;
    $('visibleCount').textContent = `顯示 ${items.length} / ${gear.length} 件`;
    $('emptyState').hidden = items.length > 0;
    $('gearBody').innerHTML = items.map(item => {
      const owned = state.owned.includes(item.id);
      const name = escapeHtml(item.name);
      return `<tr id="gear-${item.id}" class="${owned ? 'owned' : ''}"><td data-label="取得"><label class="own-check"><input type="checkbox" data-gear="${item.id}" ${owned ? 'checked' : ''} aria-label="${owned ? '取消已取得' : '標記已取得'}：${name}"><span aria-hidden="true"></span></label></td><td data-label="裝備"><div class="item-name">${itemLink(item)}</div>${item.original ? `<div class="item-original">${escapeHtml(item.original)}</div>` : '<div class="item-original">原文名 · 台服譯名待核</div>'}<div class="mobile-slot">${escapeHtml(item.slot)}</div></td><td data-label="專精"><span class="spec-tag ${item.spec}">${specLabel(item.spec)}</span></td><td data-label="來源"><span class="source-name">${escapeHtml(item.source)}</span><span class="source-extra">${escapeHtml(dungeons.filter(d => matchesDungeon(item,d.id)).map(d => d.name).join("／"))}</span><span class="loot-tag ${needMethods[item.method] ? 'loot-need' : 'loot-action'}">${escapeHtml(lootLabel(item))}</span>${routeLink(item)}${item.note ? `<span class="item-note">${escapeHtml(item.note)}</span>` : ''}</td><td data-label="優先"><span class="priority ${item.priority}">${priorityLabel(item.priority)}</span></td><td data-label="資料"><a class="evidence" href="${item.routeUrl || item.itemUrl}" target="_blank" rel="noopener noreferrer">Forever 來源 ↗</a>${item.certainty === 'check' ? '<span class="uncertain">來源待核</span>' : ''}</td></tr>`;
    }).join('');
  }
  function renderTokens() {
    $('coinHeld').value = state.coinHeld;
    const outstanding = tokens.filter(item => state.selected.includes(item.id) && !state.purchased.includes(item.id));
    const target = outstanding.reduce((sum,item) => sum + item.price, 0);
    const gap = Math.max(0, target - state.coinHeld);
    $('coinTarget').textContent = target;
    $('coinGap').textContent = gap;
    $('coinRemaining').textContent = gap;
    $('tokenList').innerHTML = tokens.map((item,index) => {
      const selected = state.selected.includes(item.id);
      const purchased = state.purchased.includes(item.id);
      return `<div class="token-row ${purchased ? 'purchased' : ''}"><div class="token-order">${String(index+1).padStart(2,'0')}</div><div class="token-item"><strong>${itemLink(item)}</strong>${item.original ? `<small>${escapeHtml(item.original)}</small>` : '<small>原文名 · 譯名待核</small>'}<div class="token-meta">${specLabel(item.spec)} · ${escapeHtml(item.slot)} · <a href="${item.routeUrl || item.itemUrl}" target="_blank" rel="noopener noreferrer">Forever 來源 ↗</a></div></div><div class="token-price"><strong>${item.price}</strong><small>真幣</small></div><label class="token-control"><input type="checkbox" data-select="${item.id}" ${selected ? 'checked' : ''}><span>納入目標</span></label><label class="token-control"><input type="checkbox" data-purchased="${item.id}" ${purchased ? 'checked' : ''}><span>已兌換</span></label></div>`;
    }).join('');
  }
  function renderProgress() {
    $('gearProgress').textContent = `${gear.filter(item => state.owned.includes(item.id)).length} / ${gear.length}`;
    $('gearMeter').style.width = `${100 * gear.filter(item => state.owned.includes(item.id)).length / gear.length}%`;
    for (const spec of ['feral','resto']) {
      const list = gear.filter(item => item.spec === spec);
      $(spec + 'Progress').textContent = `${list.filter(item => state.owned.includes(item.id)).length} / ${list.length}`;
    }
  }
  function render() { renderNav(); renderGear(); renderTokens(); renderProgress(); }

  $('dungeonNav').addEventListener('click', event => { const button = event.target.closest('[data-dungeon]'); if (button) { dungeon = button.dataset.dungeon; render(); document.querySelector('.gear-panel').scrollIntoView({behavior:'smooth',block:'start'}); } });
  $('gearBody').addEventListener('change', event => { if (event.target.dataset.gear) toggle('owned', event.target.dataset.gear); });
  $('tokenList').addEventListener('change', event => { if (event.target.dataset.select) toggle('selected', event.target.dataset.select); if (event.target.dataset.purchased) toggle('purchased', event.target.dataset.purchased); });
  for (const id of ['search','specFilter','priorityFilter','gearType','needOnly','hideOwned']) $(id).addEventListener(id === 'search' ? 'input' : 'change', renderGear);
  $('coinHeld').addEventListener('input', event => {
    const value = Number(event.target.value);
    state.coinHeld = Number.isSafeInteger(value) && value >= 0 ? value : 0;
    save();
    const target = tokens.filter(item => state.selected.includes(item.id) && !state.purchased.includes(item.id)).reduce((sum,item) => sum + item.price, 0);
    const gap = Math.max(0, target - state.coinHeld);
    $('coinGap').textContent = gap;
    $('coinRemaining').textContent = gap;
  });
  $('clearFilters').addEventListener('click', () => { $('search').value = ''; $('specFilter').value = 'all'; $('priorityFilter').value = 'all'; $('hideOwned').checked = false; $('needOnly').checked = false; $('gearType').value = 'all'; dungeon = 'all'; render(); });
  $('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({...state, exportedAt:new Date().toISOString()}, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'wowforever-druid-progress.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000); setStatus('進度備份已下載。');
  });
  $('importFile').addEventListener('change', async event => {
    const file = event.target.files?.[0]; if (!file) return;
    try {
      if (file.size > 100000) throw new Error('檔案過大，請選擇本站匯出的備份。');
      const imported = cleanState(JSON.parse(await file.text()));
      if (!confirm('匯入會取代此瀏覽器目前的收集與真幣進度。確定繼續？')) return;
      state = imported; save(); render(); setStatus('備份已匯入。');
    } catch (error) { setStatus(error.message || '無法讀取備份。'); }
    finally { event.target.value = ''; }
  });
  function refreshProgress() { state = load(); render(); }
  addEventListener('pageshow', event => { if (event.persisted) refreshProgress(); });
  addEventListener('storage', event => { if (event.key === STORAGE_KEY) refreshProgress(); });
  render();
  if (location.hash.startsWith('#gear-')) {
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
})();
