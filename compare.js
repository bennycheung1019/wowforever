(() => {
  'use strict';
  const {gear, tokens, dungeons} = window.WOW_DATA;
  const ranks = window.WOW_RANKINGS;
  const ids = window.WOW_ITEM_IDS;
  const items = new Map([...gear, ...tokens].map(item => [item.id, item]));
  const storageKey = 'wowforever-druid-progress-v1';
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  let spec = params.get('spec') === 'resto' ? 'resto' : 'feral';
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  function progress() { const fresh = () => ({version:1, owned:[], purchased:[], selected:tokens.filter(item => item.recommended).map(item => item.id), coinHeld:0}); try { const s = JSON.parse(localStorage.getItem(storageKey)); return s?.version === 1 && Array.isArray(s.owned) && Array.isArray(s.purchased) && Array.isArray(s.selected) ? s : fresh(); } catch { return fresh(); } }
  function isOwned(item, state) { return item.price ? state?.purchased?.includes(item.id) : state?.owned?.includes(item.id); }
  function setOwned(item, owned) { const s = progress(); const key = item.price ? 'purchased' : 'owned'; s[key] = owned ? [...new Set([...s[key], item.id])] : s[key].filter(id => id !== item.id); try { localStorage.setItem(storageKey, JSON.stringify(s)); } catch {} }
  function source(item) { return item.price ? `${item.price} 真幣兌換` : `${dungeons.find(d => d.id === item.dungeon)?.name || ''} · ${item.source}`; }
  function render() {
    const query = $('compareSearch').value.trim().toLocaleLowerCase();
    const ownedOnly = $('compareOwnedOnly').checked;
    const state = progress();
    document.querySelectorAll('[data-spec]').forEach(button => { button.classList.toggle('active', button.dataset.spec === spec); button.setAttribute('aria-pressed', button.dataset.spec === spec); });
    const groups = ranks[spec].filter(group => group.items.length).map(group => ({...group, visible:group.items.filter(([id]) => { const item = items.get(id); return item && (!ownedOnly || isOwned(item,state)) && (!query || [item.name,item.original,group.slot,item.source].filter(Boolean).join(' ').toLocaleLowerCase().includes(query)); })})).filter(group => group.visible.length);
    $('slotNav').innerHTML = ranks[spec].filter(group => group.items.length).map(group => `<a href="#slot-${encodeURIComponent(group.slot)}">${escapeHtml(group.slot)}<span>${group.items.length}</span></a>`).join('');
    $('compareCount').textContent = `${groups.reduce((sum,g) => sum + g.visible.length,0)} 件裝備`;
    $('compareEmpty').hidden = groups.length > 0;
    $('rankingGrid').innerHTML = groups.map(group => `<section class="rank-card" id="slot-${escapeHtml(group.slot)}"><header><div><span class="rank-slot-icon">◈</span><h2>${escapeHtml(group.slot)}</h2></div><small>${group.visible.length} 件</small></header><div class="rank-rows">${group.visible.map(([id,rank,note]) => { const item=items.get(id); const owned=isOwned(item,state); const wowId=ids[id]; const label=escapeHtml(item.name); return `<article class="rank-row ${owned?'is-owned':''}"><div class="rank-position ${rank===1?'first':''}">${rank===1?'首選':`第 ${rank} 選`}</div><div class="rank-item"><a class="wow-item" href="https://www.wowhead.com/forever/item=${wowId}" target="_blank" rel="noopener noreferrer" title="查看 Forever 物品屬性：${label}">${label}</a>${item.original ? `<small>${escapeHtml(item.original)}</small>` : '<small>台服譯名待核</small>'}<p>${escapeHtml(note)}</p><div class="rank-source">${escapeHtml(source(item))}</div></div><label class="rank-owned"><input type="checkbox" data-owned="${id}" ${owned?'checked':''}><span>${item.price?'已兌換':'已取得'}</span></label></article>`; }).join('')}</div></section>`).join('');
    if (window.WH?.Tooltips?.refreshLinks) window.WH.Tooltips.refreshLinks();
    else if (window.$WowheadPower?.refreshLinks) window.$WowheadPower.refreshLinks();
  }
  window.addEventListener('load', render);
  document.querySelectorAll('[data-spec]').forEach(button => button.addEventListener('click', () => { spec = button.dataset.spec; history.replaceState(null,'',`?spec=${spec}`); render(); }));
  $('compareSearch').addEventListener('input',render);
  $('compareOwnedOnly').addEventListener('change',render);
  $('rankingGrid').addEventListener('change',event => { const id=event.target.dataset.owned; if (!id) return; setOwned(items.get(id),event.target.checked); render(); });
  render();
})();
