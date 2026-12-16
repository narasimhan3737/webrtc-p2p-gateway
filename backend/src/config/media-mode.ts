export type MediaMode = 'p2p' | 'mediaserver';

/** Accept legacy `dm` / `go2rtc` as aliases for mediaserver mode. */
export function parseMediaMode(raw: string | undefined): MediaMode {
  const v = (raw ?? 'mediaserver').trim().toLowerCase();
  if (v === 'p2p') return 'p2p';
  return 'mediaserver';
}

export function normalizeMediaserverBase(
  raw: string | undefined,
  fallback: string,
): string {
  const base = (raw?.trim() || fallback).replace(/\/$/, '');
  return base.replace(/\/\/localhost\b/i, '//127.0.0.1');
}

export function mediaModeLabel(mode: MediaMode): string {
  return mode === 'p2p' ? 'P2P' : 'Mediaserver';
}
