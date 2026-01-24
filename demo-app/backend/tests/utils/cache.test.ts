import { CacheManager } from '../../src/utils/cache';

describe('CacheManager', () => {
  let cache: CacheManager;

  beforeEach(() => {
    cache = new CacheManager(1000); // 1 second TTL for tests
  });

  afterEach(() => {
    cache.clear();
  });

  it('should store and retrieve data', () => {
    cache.set('test-key', { value: 123 });
    const result = cache.get<{ value: number }>('test-key');

    expect(result).toEqual({ value: 123 });
  });

  it('should return null for non-existent keys', () => {
    const result = cache.get('non-existent');
    expect(result).toBeNull();
  });

  it('should expire data after TTL', async () => {
    cache.set('short-lived', 'data', 100); // 100ms TTL

    // Should exist immediately
    expect(cache.has('short-lived')).toBe(true);

    // Wait for expiration
    await new Promise(resolve => setTimeout(resolve, 150));

    // Should be expired
    expect(cache.has('short-lived')).toBe(false);
    expect(cache.get('short-lived')).toBeNull();
  });

  it('should delete entries', () => {
    cache.set('to-delete', 'value');
    expect(cache.has('to-delete')).toBe(true);

    cache.delete('to-delete');
    expect(cache.has('to-delete')).toBe(false);
  });

  it('should clear all entries', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');

    expect(cache.getStats().size).toBe(2);

    cache.clear();
    expect(cache.getStats().size).toBe(0);
  });

  it('should provide cache stats', () => {
    cache.set('stat1', 'value1');
    cache.set('stat2', 'value2');

    const stats = cache.getStats();
    expect(stats.size).toBe(2);
    expect(stats.keys).toContain('stat1');
    expect(stats.keys).toContain('stat2');
  });

  it('should use custom TTL when provided', () => {
    cache.set('custom-ttl', 'data', 2000); // 2 second TTL

    expect(cache.has('custom-ttl')).toBe(true);
  });
});
