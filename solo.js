(() => {
  'use strict';
  const {gear, comparisonGear, soloGear, tokens} = window.WOW_DATA;
  const routes = window.WOW_SOLO_ROUTES;
  const items = new Map([...gear, ...comparisonGear, ...soloGear].map(item => [item.id,item]));
  const {item:itemButton} = window.WOW_POPUP;
  const storageKey = 'wowforever-druid-progress-v1';
  const $ = id => document.getElementById(id);
  const safe = value => String(value).replace(/[&<>"']/g,ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const groups = {
    event:'野外材料與活動',
    craft:'刷材料與製作',
    market:'拍賣場與單人準備',
    elite:'可試單刷的精英任務'
  };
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
    const visible = routes.filter(route => (spec === 'all' || items.get(route.id).spec === spec)
      && (method === 'all' || route.group === method) && (!missingOnly || !state.owned.includes(route.id)));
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
          return `<article class="panel solo-card">
            <header><span class="spec-tag ${item.spec}">${item.spec === 'feral' ? '貓德' : '恢復德'}</span>
              <span>${safe(item.slot)}</span>
              <label class="rank-owned"><input type="checkbox" data-solo-owned="${item.id}" ${owned?'checked':''} aria-label="${safe(item.name)} 已取得">已取得</label>
            </header>
            <h3>${itemButton(item)}</h3>
            <p class="solo-place">${safe(route.place)}</p>
            <ol>${(route.steps || item.steps).map(step => `<li>${safe(step)}</li>`).join('')}</ol>
            <a class="evidence" href="${item.routeUrl || item.itemUrl}" target="_blank" rel="noopener noreferrer">Forever 來源</a>
          </article>`;
        }).join('')}</div>
      </section>`;
    }).join('');
  }

  for (const id of ['soloSpec','soloMethod','soloMissing']) $(id).addEventListener('change', () => render());
  $('soloGrid').addEventListener('change', event => {
    const id = event.target.dataset.soloOwned;
    if (!id) return;
    const state = progress();
    state.owned = event.target.checked ? [...new Set([...state.owned,id])] : state.owned.filter(value => value !== id);
    try { localStorage.setItem(storageKey,JSON.stringify(state)); }
    catch { $('soloCount').textContent = '這個瀏覽器未能儲存進度'; return; }
    if ($('soloMissing').checked) render(state);
  });
  addEventListener('pageshow', () => render());
  addEventListener('storage', event => { if (event.key === storageKey) render(); });
  render();
})();
