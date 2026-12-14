import { useSyncExternalStore } from 'react';

// Perioada de sărbători pentru decorurile sezoniere (ninsoare, căciulă pe logo):
// 1 decembrie – 7 ianuarie, după data vizitatorului. Pe server și la prima randare = false,
// deci HTML-ul static nu depinde de ziua build-ului.
function inSeason(d = new Date()) {
  const month = d.getMonth();
  return month === 11 || (month === 0 && d.getDate() <= 7);
}

const noop = () => () => {};

export function useHolidaySeason() {
  return useSyncExternalStore(noop, () => inSeason(), () => false);
}
