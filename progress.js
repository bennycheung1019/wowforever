(() => {
  'use strict';
  const key = 'wowforever-druid-progress-v1';
  const {gear, tokens, comparisonGear, soloGear, isHordeGear} = window.WOW_DATA;
  const gearItems = [...gear, ...window.WOW_SET.upgrades, ...comparisonGear, ...soloGear];
  const gearIds = new Set(gearItems.map(item => item.id));
  const tokenIds = new Set(tokens.map(item => item.id));
  const items = [...gearItems, ...tokens].filter(isHordeGear);
  const itemIds = new Set(items.map(item => item.id));

  const defaults = () => ({
    version: 1,
    owned: [],
    purchased: [],
    selected: tokens.filter(item => item.recommended && isHordeGear(item)).map(item => item.id),
    coinHeld: 0,
    loadouts: {feral: {}, resto: {}}
  });
  const cleanIds = (ids, allowed) => [...new Set(ids.filter(id => allowed.has(id)))];

  function clean(input) {
    if (input?.version !== 1 || !['owned','purchased','selected'].every(field => Array.isArray(input[field]))) {
      throw new Error('備份格式不正確。');
    }
    const loadouts = Object.fromEntries(['feral','resto'].map(spec => [
      spec, Object.fromEntries(Object.entries(input.loadouts?.[spec] ?? {}).filter(
        ([slot,id]) => slot.length <= 12 && (id === null || itemIds.has(id))
      ))
    ]));
    return {
      version: 1,
      owned: cleanIds(input.owned, gearIds),
      purchased: cleanIds(input.purchased, tokenIds),
      selected: cleanIds(input.selected, tokenIds),
      coinHeld: Number.isSafeInteger(input.coinHeld) && input.coinHeld >= 0 ? input.coinHeld : 0,
      loadouts
    };
  }

  function read() {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return clean(JSON.parse(raw));
    } catch {}
    return defaults();
  }

  function write(state) { localStorage.setItem(key, JSON.stringify(state)); }
  window.WOW_PROGRESS = {key, items, clean, read, write};
})();
