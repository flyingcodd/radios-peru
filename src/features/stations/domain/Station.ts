export type Station = {
  id: string;
  name: string;
  streamUrl: string;
  logoUrl?: string;
  city?: string;
  countryCode: string;
  tags: string[];
};
