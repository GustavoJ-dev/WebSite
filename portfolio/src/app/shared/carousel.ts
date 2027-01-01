/** Posição de um cartão no carrossel em relação ao cartão atual. */
export type CarouselPos = 'active' | 'left' | 'right' | 'hide';

export function carouselPos(i: number, current: number, n: number): CarouselPos {
  const half = Math.floor(n / 2);
  const off = ((i - current + n + half) % n) - half;
  return off === 0 ? 'active' : off === -1 ? 'left' : off === 1 ? 'right' : 'hide';
}

export function wrap(i: number, n: number): number {
  return ((i % n) + n) % n;
}
