import { DestroyRef, inject, signal } from '@angular/core';

/** Signal que acompanha uma media query. */
export function mediaSignal(query: string) {
  const list = matchMedia(query);
  const matches = signal(list.matches);
  const update = () => matches.set(list.matches);
  list.addEventListener('change', update);
  inject(DestroyRef).onDestroy(() => list.removeEventListener('change', update));
  return matches.asReadonly();
}
