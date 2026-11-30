// 提供当前毫秒时间及相对过期时间计算。 / Provide the current time in milliseconds and relative-expiry calculations.

export function nowMs(): number {
  return Date.now();
}

export function millisecondsFromNow(seconds: number): number {
  return nowMs() + seconds * 1000;
}

