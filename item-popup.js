(() => {
  'use strict';
  const details = window.WOW_ITEM_DETAILS;
  const {gear,tokens,comparisonGear,soloGear,sources} = window.WOW_DATA;
  const items = new Map([...gear, ...tokens, ...window.WOW_SET.upgrades, ...comparisonGear, ...soloGear].map(item => [item.id, item]));
  const safe = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const icon = item => `<img class="wow-icon" alt="" decoding="async" loading="lazy" src="https://wow.zamimg.com/images/wow/icons/medium/${details[item.id].icon}.jpg">`;
  const itemUrl = data => `https://www.wowhead.com/forever/tw/item=${data.id}`;
  const popup = document.createElement('section');
  popup.id = 'item-popup';
  popup.className = 'item-popup';
  popup.setAttribute('aria-label', '物品資訊');
  popup.hidden = true;
  document.body.append(popup);

  let anchor, pinned, timer;
  function hide(restoreFocus = false) {
    clearTimeout(timer);
    const previous = anchor;
    if (previous) previous.setAttribute('aria-expanded', 'false');
    popup.hidden = true;
    anchor = null;
    pinned = false;
    if (restoreFocus && previous?.isConnected) {
      previous.focus();
      clearTimeout(timer);
    }
  }
  function position() {
    if (!anchor?.isConnected) return hide();
    const rect = anchor.getBoundingClientRect();
    const margin = 10;
    const x = Math.max(margin, Math.min(rect.left, document.documentElement.clientWidth - popup.offsetWidth - margin));
    const below = rect.bottom + 6;
    const above = rect.top - popup.offsetHeight - 6;
    const y = below + popup.offsetHeight < innerHeight - margin ? below : Math.max(margin, above);
    Object.assign(popup.style, {left:`${x}px`, top:`${y}px`});
  }
  function show(button) {
    clearTimeout(timer);
    if (button === anchor) return;
    if (pinned) return;
    const item = items.get(button.dataset.item);
    const data = details[item.id];
    hide();
    anchor = button;
    const stats = button.dataset.view !== 'route';
    const route = item.steps?.length;
    const origin = item.routeUrl || (item.ref === 'sets' ? sources.sets : item.itemUrl);
    popup.innerHTML = `
      <header>${icon(item)}<div><strong>${safe(item.name)}</strong><small>${safe(item.original)}</small></div>
        <button class="popup-close" type="button" aria-label="關閉物品資訊">×</button>
      </header>
      ${stats ? `<ul class="popup-stats">${data.stats.map(line => `<li>${safe(line)}</li>`).join('')}</ul>` : ''}
      <div class="popup-route"><b>取得方式</b><p>${safe(item.source || `${item.price} 真幣兌換`)}</p>
        ${route ? `<ol>${item.steps.map(step => `<li>${safe(step)}</li>`).join('')}</ol>` : ''}
      </div>
      <div class="popup-links"><a href="${origin}" target="_blank" rel="noopener noreferrer">Forever 來源</a>
        ${stats ? `<a href="${itemUrl(data)}" target="_blank" rel="noopener noreferrer">物品資料</a>` : ''}
        ${stats && data.nameUrl ? `<a href="${data.nameUrl}" target="_blank" rel="noopener noreferrer">${safe(data.nameSource)}</a>` : stats ? `<span>${safe(data.nameSource)}</span>` : ''}
      </div>`;
    popup.className = `item-popup quality-${data.quality}`;
    button.setAttribute('aria-expanded', 'true');
    popup.hidden = false;
    popup.scrollTop = 0;
    position();
  }
  function leave() {
    if (!pinned) timer = setTimeout(hide, 160);
  }
  let skipFocus = false;
  document.addEventListener('pointerover', event => {
    const button = event.target.closest('[data-item]');
    if (button && event.pointerType !== 'touch') show(button);
    if (popup.contains(event.target)) clearTimeout(timer);
  });
  document.addEventListener('pointerout', event => {
    const area = event.target.closest('[data-item], #item-popup');
    if (area && !area.contains(event.relatedTarget)) leave();
  });
  document.addEventListener('focusin', event => {
    if (skipFocus) return;
    const button = event.target.closest('[data-item]');
    if (button) show(button);
    else if (popup.contains(event.target)) clearTimeout(timer);
    else if (!pinned) hide();
  });
  function dismiss() {
    skipFocus = true;
    hide(true);
    skipFocus = false;
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-item]');
    if (button) {
      if (pinned && button === anchor) return dismiss();
      pinned = false;
      show(button);
      pinned = true;
      if (event.detail === 0) popup.querySelector('.popup-close').focus();
    } else if (event.target.closest('.popup-close')) dismiss();
    else if (!popup.contains(event.target)) hide();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && anchor) dismiss();
  });
  addEventListener('resize', position);
  addEventListener('scroll', event => {
    if (anchor && !popup.contains(event.target)) position();
  }, true);
  new MutationObserver(() => { if (anchor && !anchor.isConnected) hide(); }).observe(document.querySelector('main'), {subtree:true,childList:true});

  window.WOW_POPUP = {
    item(item) {
      return `<button class="wow-item quality-${details[item.id].quality}" type="button" data-item="${item.id}" aria-controls="item-popup" aria-expanded="false">${icon(item)}<span>${safe(item.name)}</span></button>`;
    },
    route(item) {
      return item.steps?.length ? `<button class="route-trigger" type="button" data-item="${item.id}" data-view="route" aria-label="${safe(item.name)}的取得步驟" aria-controls="item-popup" aria-expanded="false">查看步驟</button>` : '';
    }
  };
})();
