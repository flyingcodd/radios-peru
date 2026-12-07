import { RadioBrowserStationRepository } from '../../features/stations';
import {
  createAxiosHttpClient,
  createRadioBrowserClient,
} from '../../shared/api';
import { env } from '../../shared/config';

// COMPOSITION ROOT: el único lugar donde se eligen las implementaciones
// concretas. Las features solo conocen sus puertos.

/** Radio Browser: catálogo público de emisoras. */
const radioBrowserHttp = createRadioBrowserClient({ userAgent: env.userAgent });

/**
 * API propia. Todavía no la usa ninguna feature; cuando exista un
 * repositorio que la necesite, se le pasa este cliente.
 */
export const appApiHttp = createAxiosHttpClient({
  baseURL: env.appApiUrl,
  // TODO: leer el token del store de sesión cuando haya login.
  getAuthToken: () => null,
});

export const dependencies = {
  stationRepository: new RadioBrowserStationRepository(radioBrowserHttp),
};
