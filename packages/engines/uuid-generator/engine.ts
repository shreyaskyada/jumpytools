import { UuidGeneratorOptions } from './types';

interface GlobalWithCrypto {
  crypto?: {
    randomUUID?: () => string;
  };
  performance?: {
    now?: () => number;
  };
}

export function generateV4(): string {
  const g = (typeof globalThis !== 'undefined' ? globalThis : {}) as unknown as GlobalWithCrypto;
  if (g.crypto && typeof g.crypto.randomUUID === 'function') {
    return g.crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

interface GlobalWithRandom {
  crypto?: { getRandomValues?: (array: Uint8Array) => Uint8Array };
}

function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  const g = (typeof globalThis !== 'undefined' ? globalThis : {}) as unknown as GlobalWithRandom;
  if (g.crypto && typeof g.crypto.getRandomValues === 'function') {
    g.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return bytes;
}

// Milliseconds between the Gregorian epoch (1582-10-15) used by UUID v1 and the Unix epoch.
const GREGORIAN_OFFSET_MS = 12219292800000;

// RFC 4122 §4.1.5/§4.5: browsers cannot read a MAC address, so the node is a random
// 48-bit value with the multicast bit set, and the clock sequence is random too.
// Both stay fixed for the session; the counters keep IDs from one millisecond unique.
const v1State = {
  node: null as Uint8Array | null,
  clockSeq: -1,
  lastMs: -Infinity,
  lastNs: 0,
};

/** Generates a time-based RFC 4122 version 1 UUID. */
export function generateV1(now: number = Date.now()): string {
  if (!v1State.node) {
    const seed = randomBytes(8);
    v1State.node = seed.slice(0, 6);
    v1State.node[0] = (v1State.node[0] ?? 0) | 0x01;
    v1State.clockSeq = (((seed[6] ?? 0) << 8) | (seed[7] ?? 0)) & 0x3fff;
  }

  let msecs = now;
  let nsecs = v1State.lastNs + 1;
  if (msecs > v1State.lastMs) {
    nsecs = 0;
  } else if (msecs < v1State.lastMs) {
    // Clock moved backwards: change the clock sequence so IDs cannot collide.
    v1State.clockSeq = (v1State.clockSeq + 1) & 0x3fff;
    nsecs = 0;
  } else if (nsecs >= 10000) {
    // More than 10,000 IDs in one millisecond: borrow time from the next millisecond.
    msecs += 1;
    nsecs = 0;
  }
  v1State.lastMs = msecs;
  v1State.lastNs = nsecs;

  // 60-bit count of 100 ns intervals since 1582, split without BigInt for portability.
  const gregorianMs = msecs + GREGORIAN_OFFSET_MS;
  const timeLow = ((gregorianMs % 0x10000000) * 10000 + nsecs) % 0x100000000;
  const timeHigh = Math.floor((gregorianMs / 0x100000000) * 10000) & 0xfffffff;
  const timeMid = timeHigh & 0xffff;
  const timeHiAndVersion = ((timeHigh >>> 16) & 0x0fff) | 0x1000;
  const clockSeqHi = ((v1State.clockSeq >>> 8) & 0x3f) | 0x80;
  const clockSeqLow = v1State.clockSeq & 0xff;

  const hex = (value: number, width: number) => value.toString(16).padStart(width, '0');
  const node = Array.from(v1State.node, (b) => hex(b, 2)).join('');
  return `${hex(timeLow, 8)}-${hex(timeMid, 4)}-${hex(timeHiAndVersion, 4)}-${hex(clockSeqHi, 2)}${hex(clockSeqLow, 2)}-${node}`;
}

/** Decodes the creation time embedded in a version 1 UUID, or null for other versions. */
export function getV1Timestamp(uuid: string): Date | null {
  const hex = uuid.replace(/-/g, '').toLowerCase();
  if (!/^[0-9a-f]{32}$/.test(hex) || hex[12] !== '1') return null;
  const timeLow = parseInt(hex.slice(0, 8), 16);
  const timeMid = parseInt(hex.slice(8, 12), 16);
  const timeHi = parseInt(hex.slice(13, 16), 16);
  const intervals = (timeHi * 0x10000 + timeMid) * 0x100000000 + timeLow;
  return new Date(Math.floor(intervals / 10000) - GREGORIAN_OFFSET_MS);
}

export function formatUuid(uuid: string, options: Pick<UuidGeneratorOptions, 'uppercase' | 'hyphens'>): string {
  let result = uuid;
  if (!options.hyphens) {
    result = result.replace(/-/g, '');
  }
  return options.uppercase ? result.toUpperCase() : result.toLowerCase();
}

export function generateUuids(options: UuidGeneratorOptions): string[] {
  const qty = Math.max(1, Math.min(100, options.quantity));
  const results: string[] = [];
  
  for (let i = 0; i < qty; i++) {
    const rawUuid = options.version === '4' ? generateV4() : generateV1();
    results.push(formatUuid(rawUuid, options));
  }
  
  return results;
}
