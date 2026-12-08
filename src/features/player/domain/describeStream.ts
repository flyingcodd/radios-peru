import type { Station } from '../../stations';

/** "128 kbps · AAC", o null si la emisora no informa nada. */
export function describeStream({ bitrate, codec }: Station): string | null {
  const parts = [bitrate ? `${bitrate} kbps` : null, codec].filter(Boolean);
  return parts.length > 0 ? parts.join(' · ') : null;
}
