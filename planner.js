(() => {
  'use strict';
  const {key, read, write} = window.WOW_PROGRESS;
  const {collected, build, setChoice, tierOf} = window.WOW_PLANNER;
  const {item:itemButton} = window.WOW_POPUP;
  const specLabels = {feral:'貓德 DPS', resto:'恢復德'};
  const safe = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const specButtons = document.querySelectorAll('[data-build-spec]');
  const $ = id => document.getElementById(id);
  const equipment = $('equipment');
  let spec = new URLSearchParams(location.search).get('spec') === 'resto' ? 'resto' : 'feral';
  let expanded = null;

  function optionLabel(item) {
    const tier = tierOf(spec, item);
    if (tier < 5) return window.WOW_RANK_LABEL(tier);
    return specLabels[item.spec] || '共用裝備';
  }

  function renderOptions(row) {
    return `<div class="planner-options" id="planner-options-${row.label.replace(' ', '-')}">
      <ul>${row.options.map(item => {
        const selected = item.id === row.chosen?.id;
        return `<li>${itemButton(item)}<span class="option-tier">${selected ? '目前配裝' : optionLabel(item)}</span>
          <button type="button" class="planner-button" data-choice="${item.id}" aria-label="選用${safe(item.name)}"${selected && row.manual ? ' disabled' : ''}>
            ${selected && row.manual ? '已選' : '選用'}
          </button></li>`;
      }).join('')}</ul>
      ${row.manual || row.chosen ? `<div class="planner-options-actions">
        ${row.manual ? '<button type="button" class="planner-button" data-choice="auto">恢復自動選裝</button>' : ''}
        ${row.chosen ? '<button type="button" class="planner-button" data-choice="">留空</button>' : ''}
      </div>` : ''}
    </div>`;
  }

  function renderSlot(row) {
    const open = expanded === row.label;
    const missing = !row.blocked && !row.chosen;
    const canChange = !row.blocked && (row.options.length > 0 || row.manual);
    const emptyMessage = row.manual ? '已留空' : row.options.length ? '尚未配裝' : '未取得';
    const slotId = row.label.replace(' ', '-');
    return `<article class="planner-slot${missing ? ' is-missing' : ''}${row.blocked ? ' is-blocked' : ''}" data-slot="${row.label}">
      <div class="planner-slot-row">
        <h3>${row.label}</h3>
        <div class="planner-slot-item">
          ${row.chosen ? itemButton(row.chosen) : `<span class="planner-empty-item">${row.blocked ? '雙手武器占用' : emptyMessage}</span>`}
          ${row.chosen?.slot === '雙手武器' ? '<span class="planner-item-tag">雙手</span>' : ''}
          ${row.chosen && row.manual ? '<span class="planner-item-tag">自選</span>' : ''}
        </div>
        ${canChange ? `<button type="button" class="planner-button planner-change" data-expand aria-label="${row.label}${row.chosen ? '換裝' : '選擇裝備'}" aria-expanded="${open}"${open ? ` aria-controls="planner-options-${slotId}"` : ''}>${row.chosen ? '換裝' : '選擇'}${row.options.length > 1 ? ` <span>${row.options.length}</span>` : ''}</button>` : ''}
      </div>
      ${open && canChange ? renderOptions(row) : ''}
    </article>`;
  }

  function renderBuild(state, focus = false) {
    const rows = build(spec, state);
    if (!rows.some(row => row.label === expanded && !row.blocked && (row.options.length || row.manual))) expanded = null;
    const missing = rows.filter(row => !row.chosen && !row.blocked).length;
    const count = rows.length - missing;
    const details = missing === 0 ? '已配齊' : `${missing} 個空位`;
    $('plannerCoverage').innerHTML = `<span><strong>${count} / ${rows.length}</strong> 個部位已配妥</span><span class="${missing ? 'coverage-missing' : 'coverage-complete'}">${details}</span>`;
    $('plannerGuide').href = `compare.html?spec=${spec}`;
    for (const button of specButtons) button.setAttribute('aria-pressed', String(button.dataset.buildSpec === spec));
    const bound = Math.ceil(rows.length / 2);
    equipment.innerHTML = `<div class="planner-column">${rows.slice(0,bound).map(renderSlot).join('')}</div>
      <div class="planner-column">${rows.slice(bound).map(renderSlot).join('')}</div>`;
    if (focus) {
      const article = Array.from(equipment.querySelectorAll('[data-slot]')).find(element => element.dataset.slot === focus);
      article?.querySelector('[data-expand]')?.focus({preventScroll:true});
    }
  }

  function renderCollection(state) {
    const items = collected(state);
    $('collectionBadge').textContent = items.length;
    $('collectionCount').textContent = `${items.length} 件`;
    $('collectionEmpty').hidden = items.length !== 0;
    $('collectionItems').innerHTML = window.WOW_SLOT_ORDER.map(slot => {
      const group = items.filter(item => item.slot === slot)
        .sort((a,b) => a.name.localeCompare(b.name, 'zh-Hant'));
      if (!group.length) return '';
      return `<article class="collection-group">
        <h3>${slot}<span>${group.length} 件</span></h3>
        <ul>${group.map(item => `<li>${itemButton(item)}
          <small>${specLabels[item.spec] || '共用裝備'}${item.price ? ' · 已兌換' : ''}</small>
        </li>`).join('')}</ul>
      </article>`;
    }).join('');
  }

  function render() {
    const state = read();
    renderBuild(state);
    renderCollection(state);
  }

  for (const button of specButtons) button.addEventListener('click', () => {
    spec = button.dataset.buildSpec;
    expanded = null;
    const url = new URL(location.href);
    url.searchParams.set('spec', spec);
    history.replaceState(null, '', url);
    renderBuild(read());
  });

  equipment.addEventListener('click', event => {
    const button = event.target.closest('[data-expand], [data-choice]');
    if (!button) return;
    const label = button.closest('[data-slot]').dataset.slot;
    const state = read();
    if (button.hasAttribute('data-expand')) {
      expanded = expanded === label ? null : label;
      renderBuild(state, label);
      return;
    }
    if (!setChoice(spec, state, label, button.dataset.choice || null)) return render();
    const status = $('plannerStatus');
    try {
      write(state);
      status.hidden = true;
    } catch {
      status.textContent = '瀏覽器無法儲存配裝。';
      status.hidden = false;
      return;
    }
    expanded = null;
    renderBuild(state, label);
  });

  addEventListener('pageshow', event => { if (event.persisted) render(); });
  addEventListener('storage', event => { if (event.key === key || event.key === null) render(); });
  render();
})();
