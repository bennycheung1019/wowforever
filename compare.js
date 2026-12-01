(() => {
  'use strict';
  const {gear, tokens, comparisonGear, soloGear} = window.WOW_DATA;
  const {pieces, stages, upgrades} = window.WOW_SET;
  const ranks = window.WOW_RANKINGS;
  const tigerSuffix = window.WOW_TIGER_SUFFIX;
  const {item:itemButton, route:routeButton} = window.WOW_POPUP;
  const items = new Map([...gear, ...tokens, ...upgrades, ...comparisonGear, ...soloGear].map(item => [item.id, item]));
  const soloRoutes = new Map(window.WOW_SOLO_ROUTES.map(route => [route.id,route]));
  const rankSearchAliases = {1:'bis', 2:'第二選 第2選 替代 BiS Alternative BiS', 3:'Great'};
  const storageKey = 'wowforever-druid-progress-v1';
  const $ = id => document.getElementById(id);
  let spec = new URLSearchParams(location.search).get('spec') === 'resto' ? 'resto' : 'feral';

  const safe = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function progress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved?.version === 1 && ['owned','purchased','selected'].every(key => Array.isArray(saved[key]))) return saved;
    } catch {}
    return {version:1, owned:[], purchased:[], selected:tokens.filter(item => item.recommended).map(item => item.id), coinHeld:0};
  }
  function isOwned(item, state) { return state[item.price ? 'purchased' : 'owned'].includes(item.id); }
  function setOwned(item, owned) {
    const state = progress();
    const key = item.price ? 'purchased' : 'owned';
    state[key] = owned ? [...new Set([...state[key], item.id])] : state[key].filter(id => id !== item.id);
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
  }
  function checkbox(item, state) {
    const label = item.price ? '已兌換' : '已取得';
    return `<label class="rank-owned"><input type="checkbox" data-owned="${item.id}" aria-label="${safe(item.name)} ${label}" ${isOwned(item,state) ? 'checked' : ''}><span>${label}</span></label>`;
  }

  function renderSet(state) {
    const targetCount = pieces.filter(piece => piece.goal === '四件目標' && isOwned(items.get(piece.resto),state)).length;
    $('setSummary').textContent = `恢復德目標 ${targetCount} / 4`;
    $('setGuide').innerHTML = `
      <p><strong>恢復德穿護腕、手套、肩、腳</strong>。3 件每 5 秒回 8 點法力，4 件施法有機率回 200 點法力。
        治療版腿可替換護腕。要走到第三階段，先備齊前 6 件 T0，包含要交的腰帶和腿；頭、胸在第四階段。</p>
      <p>交裝備前先選好專精版本。恢復德選治療版，貓德選近戰版。交件會消耗 T0；有重複品時先放銀行。</p>
      <div class="set-rows">
        ${pieces.map(piece => {
          const base = items.get(piece.base);
          const upgrade = items.get(piece[spec]);
          return `<article class="set-row">
            <div><strong>${piece.slot}</strong><small class="set-goal">${piece.goal}</small></div>
            <div>${itemButton(base)}<p>${safe(base.source)}</p>${checkbox(base,state)}</div>
            <div>${itemButton(upgrade)}<p>${safe(upgrade.source)} · ${spec === 'resto' ? '治療版' : '近戰版'}</p>${routeButton(upgrade)}${checkbox(upgrade,state)}</div>
          </article>`;
        }).join('')}
      </div>
      <div class="set-stages">
        ${Object.values(stages).map(stage => `<details><summary>${safe(stage.title)}</summary><ol>${stage.steps.map(step => `<li>${safe(step)}</li>`).join('')}</ol></details>`).join('')}
      </div>
      <div class="source-links"><a href="${window.WOW_DATA.sources.sets}" target="_blank" rel="noopener noreferrer">Forever 套裝任務攻略</a><a href="https://www.wowhead.com/forever/item-set=1667" target="_blank" rel="noopener noreferrer">T0.5 套裝效果與變體</a></div>`;
  }

  const weaponSlots = ['主手','副手','雙手武器'];
  function renderWeaponGuide() {
    $('weaponSummary').textContent = spec === 'resto'
      ? '刷本先追精靈法師的禮物＋波尼的玫瑰。奧山崇拜後可把副手換成生命花環。已有雙手杖或錘時，拿整組主手＋副手的治療、回魔和附魔一起比。'
      : '貓德團本前攻略以雙手武器為主。穿雙手時副手欄會留空。已拿到單手時，可把主手＋副手的總屬性與雙手武器比較，優先看貓形態適用的攻強、敏捷和命中。';
    $('weaponNav').innerHTML = ranks[spec].filter(group => weaponSlots.includes(group.slot)).map(group =>
      `<a href="#slot-${encodeURIComponent(group.slot)}">${group.slot}</a>`
    ).join('');
  }
  $('weaponNav').addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    $('compareSearch').value = '';
    $('compareOwnedOnly').checked = false;
    renderRankings(progress());
  });

  function renderRankings(state) {
    const query = $('compareSearch').value.trim().toLocaleLowerCase();
    const ownedOnly = $('compareOwnedOnly').checked;
    document.querySelectorAll('[data-spec]').forEach(button => {
      const active = button.dataset.spec === spec;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active);
    });
    const groups = ranks[spec].map(group => {
      const suffixTier = spec === 'feral' && !ownedOnly ? tigerSuffix.get(group.slot) : undefined;
      const suffixSearch = `${group.slot} 猛虎 老虎 綠裝 詞綴 of the tiger ${window.WOW_RANK_LABEL(suffixTier)} ${rankSearchAliases[suffixTier] || ''}`;
      const tiger = suffixTier && suffixSearch.toLowerCase().includes(query) ? suffixTier : undefined;
      const visible = group.items.filter(([id,rank]) => {
        const item = items.get(id);
        return (!ownedOnly || isOwned(item,state))
          && (!query || [item.name,item.original,group.slot,item.source,window.WOW_RANK_LABEL(rank),rankSearchAliases[rank]].join(' ').toLocaleLowerCase().includes(query));
      });
      return {...group, tiger, visible};
    }).filter(group => group.visible.length || group.tiger);
    $('slotNav').innerHTML = groups.map(group => `<a href="#slot-${encodeURIComponent(group.slot)}">${safe(group.slot)}<span>${group.visible.length || '詞綴'}</span></a>`).join('');
    const itemCount = groups.reduce((sum,group) => sum + group.visible.length,0);
    const suffixCount = groups.filter(group => group.tiger).length;
    $('compareCount').textContent = `${itemCount} 件裝備${suffixCount ? ` · ${suffixCount} 個部位有詞綴建議` : ''}`;
    $('compareEmpty').hidden = groups.length > 0;
    $('rankingGrid').innerHTML = groups.map(group => {
      const rows = group.visible.map(([id,rank,note]) => {
        const item = items.get(id);
        const label = window.WOW_RANK_LABEL(rank);
        const solo = soloRoutes.get(id);
        return `<article id="item-${id}" class="rank-row ${isOwned(item,state) ? 'is-owned' : ''}">
          <div class="rank-position ${rank === 1 ? 'first' : ''}">${safe(label)}</div>
          <div class="rank-item">${itemButton(item)}<small>${safe(item.original)}</small>
            <p>${safe(note)}</p><div class="rank-source">${safe(item.source || `${item.price} 真幣兌換`)}</div>${routeButton(item)}
            ${item.dungeon ? `<a class="evidence route-crosslink" href="index.html?dungeon=${item.dungeon}#gear-${id}">查看副本清單</a>` : ''}
            ${solo ? `<a class="evidence route-crosslink" href="solo.html?spec=${spec}#route-${id}">${solo.group === 'prep' ? '可先單人做的前置' : '單人頁路線'}</a>` : ''}
            ${item.price ? '<a class="evidence route-crosslink" href="index.html#tokens">查看真幣清單</a>' : ''}</div>
          ${checkbox(item,state)}
        </article>`;
      });
      if (group.tiger) {
        const index = group.visible.findIndex(([,rank]) => rank > group.tiger);
        rows.splice(index < 0 ? rows.length : index, 0, `<p class="rank-tip"><strong>${window.WOW_RANK_LABEL(group.tiger)}</strong> · 50 級以上的「猛虎」詞綴綠裝（of the Tiger）。可在拍賣場按部位搜尋，核對力量和敏捷。</p>`);
      }
      return `<section class="rank-card" id="slot-${safe(group.slot)}">
        <header><h2>${safe(group.slot)}</h2><small>${group.visible.length ? `${group.visible.length} 件` : '隨機詞綴'}</small></header>
        <div class="rank-rows">${rows.join('')}</div>
      </section>`;
    }).join('');
  }
  function render() {
    const state = progress();
    renderSet(state);
    renderWeaponGuide();
    renderRankings(state);
  }
  document.querySelectorAll('[data-spec]').forEach(button => button.addEventListener('click', () => {
    spec = button.dataset.spec;
    history.replaceState(null,'',`?spec=${spec}${location.hash}`);
    render();
  }));
  $('compareSearch').addEventListener('input', () => renderRankings(progress()));
  $('compareOwnedOnly').addEventListener('change', () => renderRankings(progress()));
  document.querySelector('main').addEventListener('change', event => {
    const id = event.target.dataset.owned;
    if (!id) return;
    setOwned(items.get(id),event.target.checked);
    render();
  });
  function openSetFromLink() {
    if (location.hash === '#druid-set') $('druid-set').open = true;
  }
  addEventListener('hashchange', openSetFromLink);
  addEventListener('pageshow', event => { if (event.persisted) render(); });
  addEventListener('storage', event => { if (event.key === storageKey) render(); });
  render();
  openSetFromLink();
  if (location.hash.startsWith('#item-')) {
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
})();
