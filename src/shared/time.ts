// 提供当前毫秒时间及相对过期时间计算。

export function nowMs(): number {
  return Date.now();
}

export function millisecondsFromNow(seconds: number): number {
  return nowMs() + seconds * 1000;
}

