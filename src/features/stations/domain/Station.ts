export type Station = {
  id: string;
  name: string;
  streamUrl: string;
  logoUrl?: string;
  city?: string;
  countryCode: string;
  tags: string[];
  /** Calidad del stream en kbps, si la emisora la informa. */
  bitrate?: number;
  /** Formato del stream: MP3, AAC... */
  codec?: string;
};
