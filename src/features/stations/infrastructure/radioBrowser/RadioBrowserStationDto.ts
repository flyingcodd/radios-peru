// Forma de una emisora en la API de Radio Browser (solo los campos que usamos).
export type RadioBrowserStationDto = {
  stationuuid: string;
  name: string;
  url: string;
  url_resolved: string;
  favicon: string;
  tags: string;
  countrycode: string;
  state: string;
  clickcount: number;
  bitrate: number;
  codec: string;
};
