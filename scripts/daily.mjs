// The daily window starts at 01:00 UTC. A visit can recover a missed cron.
export const windowStart = (now) =>
  Math.floor((now - 3600000) / 86400000) * 86400000 + 3600000;
export async function daily(cache, key, fallback, load, now = Date.now()) {
  const entry = await cache.get(key).catch(() => null);
  const previous =
    entry?.value &&
    Date.parse(entry.value.updated) > Date.parse(fallback.updated)
      ? entry.value
      : fallback;
  const start = windowStart(now);
  if (
    entry &&
    (Date.parse(previous.updated) >= start ||
      (entry.retryAt > now && entry.attempt >= start))
  )
    return previous;
  let value = previous,
    retryAt = 0;
  try {
    value = await load();
  } catch (error) {
    console.warn("Stats refresh failed", key, error.message);
    retryAt = now + 3600000;
  }
  await cache
    .set(key, { value, attempt: now, retryAt }, { ttl: 2592000 })
    .catch((error) => console.warn("Stats cache write failed", error.message));
  return value;
}
