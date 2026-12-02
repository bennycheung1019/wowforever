(() => {
  'use strict';
  const {items} = window.WOW_PROGRESS;
  const slots = window.WOW_SLOT_ORDER.filter(type => type !== '雙手武器').flatMap(type => {
    const types = type === '主手' ? [type, '雙手武器'] : [type];
    return (['戒指','飾品'].includes(type) ? [`${type} 1`, `${type} 2`] : [type])
      .map(label => ({label, types}));
  });

  const ranks = Object.fromEntries(Object.entries(window.WOW_RANKINGS).map(([spec, groups]) => [
    spec, new Map(groups.flatMap(group => group.items).map(([id, tier], order) => [id, {tier, order}]))
  ]));
  const tierOf = (spec, item) => ranks[spec].get(item.id)?.tier ?? (item.spec === spec ? 4 : 5);
  const byRank = spec => (a, b) => tierOf(spec, a) - tierOf(spec, b)
    || (ranks[spec].get(a.id)?.order ?? items.length) - (ranks[spec].get(b.id)?.order ?? items.length)
    || a.name.localeCompare(b.name, 'zh-Hant');
  const conflicts = (a, b) => a.id === b.id || Boolean(a.equipGroup && a.equipGroup === b.equipGroup);

  function collected(state) {
    const owned = new Set(state.owned);
    const purchased = new Set(state.purchased);
    return items.filter(item => (item.price ? purchased : owned).has(item.id));
  }

  function build(spec, state) {
    const inventory = collected(state).sort(byRank(spec));
    const overrides = state.loadouts[spec];
    const rows = slots.map(slot => ({
      ...slot, options: inventory.filter(item => slot.types.includes(item.slot)), chosen: null, manual: false, blocked: false
    }));

    // Reserve explicit choices before the automatic pass, including the second ring or trinket.
    const used = [];
    for (const row of rows) {
      if (!Object.hasOwn(overrides, row.label)) continue;
      const id = overrides[row.label];
      const chosen = row.options.find(item => item.id === id && !used.some(other => conflicts(item, other)));
      if (id !== null && !chosen) continue;
      row.manual = true;
      row.chosen = chosen ?? null;
      if (chosen) used.push(chosen);
    }

    const main = rows.find(row => row.label === '主手');
    const off = rows.find(row => row.label === '副手');
    const automatic = row => row.options.filter(item =>
      tierOf(spec, item) < 5 && !used.some(other => conflicts(item, other))
    );
    for (const row of rows) {
      if (row === off && main.chosen?.slot === '雙手武器') {
        row.chosen = null;
        row.blocked = true;
        continue;
      }
      if (row.manual) continue;

      const choices = automatic(row);
      if (row === main) {
        const preferOneHand = off.manual ? Boolean(off.chosen) : automatic(off).length > 0;
        const weaponPriority = item => Number((item.slot === '主手') !== preferOneHand);
        choices.sort((a,b) => tierOf(spec, a) - tierOf(spec, b) || weaponPriority(a) - weaponPriority(b));
      }
      row.chosen = choices[0] ?? null;
      if (row.chosen) used.push(row.chosen);
    }
    return rows;
  }

  function setChoice(spec, state, label, value) {
    const rows = build(spec, state);
    const row = rows.find(entry => entry.label === label);
    if (!row || row.blocked) return false;
    const overrides = state.loadouts[spec];
    if (value === 'auto') {
      delete overrides[label];
      return true;
    }
    if (value === null) {
      overrides[label] = null;
      return true;
    }
    const item = row.options.find(option => option.id === value);
    if (!item) return false;
    for (const other of rows) {
      if (other !== row && other.manual && other.chosen && conflicts(item, other.chosen)) {
        delete overrides[other.label];
      }
    }
    overrides[label] = value;
    return true;
  }

  window.WOW_PLANNER = {slots, collected, build, setChoice, tierOf};
})();
