(() => {
  'use strict';
  const {gear, comparisonGear, soloGear, tokens} = window.WOW_DATA;
  const routes = window.WOW_SOLO_ROUTES;
  const ranks = Object.fromEntries(Object.entries(window.WOW_RANKINGS).map(([spec,groups]) => [spec,
    new Map(groups.flatMap(group => group.items.map(([id,rank]) => [id,rank])))
  ]));
  const items = new Map([...gear, ...comparisonGear, ...soloGear].map(item => [item.id,item]));
  const {item:itemButton} = window.WOW_POPUP;
  const storageKey = 'wowforever-druid-progress-v1';
  const $ = id => document.getElementById(id);
  const safe = value => String(value).replace(/[&<>"']/g,ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const specLabels = {feral:'貓德', resto:'恢復德'};
  const groups = {
    quest:'可單人完成的野外任務',
    pvp:'可單排 PvP',
    event:'野外材料與活動',
    craft:'刷材料與製作',
    market:'拍賣場與交易',
    elite:'精英任務 · 可嘗試單刷',
    prep:'可先單人做前置 · 後續需跑副本'
  };
  const requestedSpec = new URLSearchParams(location.search).get('spec');
  if (requestedSpec === 'feral' || requestedSpec === 'resto') $('soloSpec').value = requestedSpec;
  function progress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved?.version === 1 && ['owned','purchased','selected'].every(key => Array.isArray(saved[key]))) return saved;
    } catch {}
    return {version:1, owned:[], purchased:[], selected:tokens.filter(item => item.recommended).map(item => item.id), coinHeld:0};
  }

  function render(state = progress()) {
    const spec = $('soloSpec').value;
    const method = $('soloMethod').value;
    const missingOnly = $('soloMissing').checked;
    const query = $('soloSearch').value.trim().toLocaleLowerCase();
    const visible = routes.filter(route => {
      const item = items.get(route.id);
      return (spec === 'all' || (route.specs || [item.spec]).includes(spec))
        && (method === 'all' || route.group === method) && (!missingOnly || !state.owned.includes(route.id))
        && (!query || [item.name,item.original,item.slot,item.source,route.place].join(' ').toLocaleLowerCase().includes(query));
    });
    $('soloCount').textContent = `顯示 ${visible.length} 條路線`;
    $('soloEmpty').hidden = visible.length > 0;
    $('soloGrid').innerHTML = Object.entries(groups).map(([group,label]) => {
      const section = visible.filter(route => route.group === group);
      if (section.length === 0) return '';
      return `<section class="solo-group" aria-labelledby="solo-${group}">
        <h2 id="solo-${group}">${label}</h2>
        <div class="solo-cards">${section.map(route => {
          const item = items.get(route.id);
          const owned = state.owned.includes(item.id);
          const specs = spec === 'all' ? route.specs || [item.spec] : [spec];
          return `<article class="panel solo-card" id="route-${item.id}">
            <header>${specs.map(value => `<span class="spec-tag ${value}">${specLabels[value]}</span>`).join('')}
              <span>${safe(item.slot)}</span>
              <label class="rank-owned"><input type="checkbox" data-solo-owned="${item.id}" ${owned?'checked':''} aria-label="${safe(item.name)} 已取得">已取得</label>
            </header>
            <h3>${itemButton(item)}</h3>
            <div class="solo-rank">${specs.map(value => `<a class="evidence" href="compare.html?spec=${value}#item-${item.id}">${specLabels[value]} ${safe(window.WOW_RANK_LABEL(ranks[value].get(item.id)))} · 比較${safe(item.slot)}</a>`).join('')}</div>
            <p class="solo-place">${safe(route.place || item.source)}</p>
            <ol>${(route.steps || item.steps).map(step => `<li>${safe(step)}</li>`).join('')}</ol>
            <a class="evidence" href="${item.routeUrl || item.itemUrl}" target="_blank" rel="noopener noreferrer">${item.routeUrl === window.WOW_DATA.sources.alterac ? '暴雪奧山更新' : 'Forever 來源'}</a>
            ${group === 'pvp' && item.routeUrl !== item.itemUrl ? `<a class="evidence route-crosslink" href="${item.itemUrl}" target="_blank" rel="noopener noreferrer">Forever 物品資料</a>` : ''}
            ${item.dungeon ? `<a class="evidence route-crosslink" href="index.html?dungeon=${item.dungeon}#gear-${item.id}">查看副本路線</a>` : ''}
          </article>`;
        }).join('')}</div>
      </section>`;
    }).join('');
  }

  for (const id of ['soloSpec','soloMethod','soloMissing']) $(id).addEventListener('change', () => render());
  $('soloSearch').addEventListener('input', () => render());
  $('soloGrid').addEventListener('change', event => {
    const id = event.target.dataset.soloOwned;
    if (!id) return;
    const state = progress();
    state.owned = event.target.checked ? [...new Set([...state.owned,id])] : state.owned.filter(value => value !== id);
    try { localStorage.setItem(storageKey,JSON.stringify(state)); }
    catch { $('soloCount').textContent = '這個瀏覽器未能儲存進度'; return; }
    if ($('soloMissing').checked) render(state);
  });
  addEventListener('pageshow', event => { if (event.persisted) render(); });
  addEventListener('storage', event => { if (event.key === storageKey) render(); });
  render();
  if (location.hash.startsWith('#route-')) {
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
})();
