# Radio: arquitectura hexagonal en React Native (RN CLI + TypeScript)

Decisión: **arquitectura hexagonal (puertos y adaptadores)**, organizada **por funcionalidad (feature-first)**, con carpeta `application/` para casos de uso (influencia de arquitectura limpia).
Stack: React Native CLI, TypeScript, API pública Radio Browser.

## 1. Conceptos

- **Núcleo** = `domain` + `application`. Lógica de la radio. No importa React, React Native ni librerías.
- **Puerto** = interfaz TypeScript definida en el núcleo (ej. `AudioPlayerPort`, `StationRepository`, `FavoritesRepository`).
- **Adaptador** = implementación real en `infrastructure` (ej. TrackPlayer, Radio Browser, AsyncStorage).
- **Regla de dependencias**: todo apunta hacia adentro.
  `presentation -> application -> domain <- infrastructure`

## 2. Estructura de carpetas

```
radiosPeru/
├── android/  ios/
├── index.js                         # registra la app y el playbackService de TrackPlayer
├── App.tsx                          # solo monta <AppProviders/>
└── src/
    ├── app/                         # arranque de la app
    │   ├── compositionRoot.ts       # ÚNICO lugar donde se instancian adaptadores y se inyectan
    │   ├── AppProviders.tsx         # contexto con casos de uso para la UI
    │   ├── navigation/              # React Navigation: RootNavigator, TabNavigator (+ MiniPlayer)
    │   └── screens/                 # pantallas que combinan varias features (HomeScreen, SettingsScreen)
    │
    ├── features/
    │   ├── stations/                # buscar y listar emisoras
    │   │   ├── domain/
    │   │   │   ├── Station.ts
    │   │   │   ├── StationCategory.ts          # noticias, música, deportes…
    │   │   │   └── StationRepository.ts        # PUERTO
    │   │   ├── application/
    │   │   │   ├── SearchStations.ts
    │   │   │   ├── GetTopStations.ts
    │   │   │   └── GetStationsByCategory.ts
    │   │   ├── infrastructure/
    │   │   │   ├── RadioBrowserStationRepository.ts   # ADAPTADOR
    │   │   │   ├── radioBrowserClient.ts       # mirrors + fallback
    │   │   │   └── stationMapper.ts            # DTO API -> Station
    │   │   ├── presentation/
    │   │   │   └── screens/  components/  hooks/
    │   │   └── index.ts             # API pública de la feature
    │   │
    │   ├── player/                  # reproducción
    │   │   ├── domain/
    │   │   │   ├── PlaybackState.ts
    │   │   │   └── AudioPlayerPort.ts          # PUERTO
    │   │   ├── application/
    │   │   │   ├── PlayStation.ts
    │   │   │   ├── PausePlayback.ts
    │   │   │   └── StopPlayback.ts
    │   │   ├── infrastructure/
    │   │   │   ├── TrackPlayerAdapter.ts       # ADAPTADOR (librería de audio)
    │   │   │   └── playbackService.ts          # servicio en segundo plano
    │   │   ├── presentation/
    │   │   │   ├── screens/  components/  hooks/
    │   │   │   └── store/           # estado global del reproductor (Zustand)
    │   │   └── index.ts
    │   │
    │   └── favorites/               # favoritos locales
    │       ├── domain/FavoritesRepository.ts   # PUERTO
    │       ├── application/ToggleFavorite.ts, ListFavorites.ts
    │       ├── infrastructure/AsyncStorageFavoritesRepository.ts
    │       ├── presentation/
    │       │   └── screens/  components/  hooks/
    │       └── index.ts
    │
    └── shared/
        ├── ui/                      # componentes genéricos: Button, IconButton, Chip, Badge, SectionHeader
        ├── lib/                     # Result<T,E>, helpers puros (solo TS, sin React ni librerías)
        └── config/                  # constantes y tema: tokens de Figma (colores, tipografía, espaciado, radios, sombras)
```

Tests junto al código: `__tests__/` dentro de cada capa.

### Dónde va cada componente o pantalla

- **`shared/ui/`**: componentes que no saben nada de radios (botón, chip, badge). Una carpeta por componente (`Button/Button.tsx` + `index.ts`) y un `shared/ui/index.ts` que los exporta. Solo reciben props simples y toman estilos del tema (`shared/config`). Nunca importan de `features/`.
- **`features/<feature>/presentation/components/`**: componentes que conocen la feature y usan tipos del dominio (`StationCard` recibe un `Station`). Se arman con piezas de `shared/ui`.
- **`app/screens/`**: pantallas que solo juntan piezas de varias features, como Inicio. No tienen dominio propio, así que no son features.
- **`features/<feature>/presentation/screens/`**: pantallas de una sola feature (Explorar en `stations`, Favoritos en `favorites`).
- Regla para decidir: si lo copiarías tal cual a otra app que no es de radio, va en `shared/ui`. Algo es feature si tiene reglas o datos propios.

### Ejemplo: pantalla Inicio

| Parte                                                                    | Dónde va                            |
| ------------------------------------------------------------------------ | ----------------------------------- |
| Pantalla                                                                 | `app/screens/HomeScreen.tsx`        |
| Saludo según la hora                                                     | `shared/lib/getGreeting.ts`         |
| Botón de búsqueda, chips, badge "EN VIVO", título de sección             | `shared/ui/`                        |
| Tarjeta destacada, tarjetas y carrusel de emisoras, filtro de categorías | `stations/presentation/components/` |
| Mini reproductor y botón play/pausa                                      | `player/presentation/components/`   |
| Barra de tabs                                                            | `app/navigation/TabNavigator.tsx`   |

- El **MiniPlayer** se monta una sola vez en `TabNavigator`, encima de la barra, para que se vea en todas las tabs.
- Un componente de una feature no llama a otra feature: `FeaturedStationCard` recibe `onPlay` por props y la pantalla lo conecta con `PlayStation`.

### Design system

- Los tokens salen de la página **Foundations** del archivo de Figma "RN" y viven en `shared/config/theme.ts` con los mismos nombres (`color/bg/surface` → `colors.bg.surface`, `Heading/H1` → `typography.h1`).
- Ningún componente escribe colores, tamaños de letra o radios a mano: siempre usa un token. Si falta uno, se agrega primero en Figma y luego en `theme.ts`.
- Fuente: Plus Jakarta Sans, un `.ttf` por peso en `assets/fonts/`, enlazada con `npx react-native-asset` (ver `react-native.config.js`). El peso se elige con `fontFamily`, no con `fontWeight`.

## 3. Reglas de importación

| Capa                | Puede importar de                         | NO puede importar de                                                      |
| ------------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| domain              | `shared/lib` (solo TS puro)               | application, infrastructure, presentation, react, react-native, librerías |
| application         | domain, `shared/lib`                      | infrastructure, presentation, react                                       |
| infrastructure      | domain (y application si hace falta)      | presentation                                                              |
| presentation        | application, domain, shared               | infrastructure (nunca directo)                                            |
| app/compositionRoot | todo (es el único que conoce adaptadores) | —                                                                         |

`shared/lib` es la única parte de `shared` que el núcleo puede importar, porque es TS puro. `shared/ui` y `shared/config` son solo para `presentation` y `app`.

- Entre features: solo a través del `index.ts` (API pública) y solo hacia `domain` (ej. `player` usa el tipo `Station` de `stations`).
- Una librería externa nunca se usa directo en `application` o `presentation`: se escribe un adaptador.

### Cómo se hacen cumplir

- ESLint con `import/no-restricted-paths` (o `eslint-plugin-boundaries`) que prohíba las importaciones de la tabla. Así una regla rota es un error de lint, no algo que depende de la revisión.
- Alias en `tsconfig.json` y `babel.config.js`: `@app/*`, `@features/*`, `@shared/*`. Evitan rutas `../../..` y hacen visibles las dependencias entre capas.

## 4. Inyección de dependencias

- Manual, con **composition root** (`src/app/compositionRoot.ts`). Sin contenedor ni decoradores.
- Única excepción: `index.js` registra `playbackService` con `TrackPlayer.registerPlaybackService`, porque la librería lo exige al arrancar, fuera del árbol de React. El servicio solo traduce eventos remotos (play/pausa desde la notificación) a llamadas al reproductor; no lleva lógica de negocio.
- Casos de uso reciben puertos por constructor o `fn(args, deps)`.
- La UI recibe los casos de uso por React Context desde `AppProviders` (el contexto vive en `app/` y `presentation/`, nunca en `domain`/`application`).

## 5. Errores y estado

- Errores de red/audio se convierten en tipos de error del dominio dentro del adaptador y se devuelven con un tipo `Result`. La UI decide qué mostrar.
- Estado del servidor (listas de emisoras): TanStack Query en `presentation`. Estado global del reproductor: Zustand o similar, en `features/player/presentation/store/`. Estado local: `useState`.

## 6. Notas de las piezas externas

- **Radio Browser**: no hay un único servidor. La documentación indica descubrir servidores por DNS (`all.api.radio-browser.info`); en RN lo práctico es una lista de mirrors (de1, nl1, at1...) con fallback y rotación en `radioBrowserClient.ts`. Revisar la doc oficial antes de implementar. Es AGPL-3.0 el servidor; el uso como API pública es gratuito.
- **react-native-track-player**: la v5 tiene licencia comercial (gratis para uso personal/educativo); la v4 sigue en Apache-2.0 (rama v4). Decidir versión antes de instalar. Soporta segundo plano y controles externos. Como está detrás de `AudioPlayerPort`, se puede cambiar sin tocar el núcleo.

## 7. Errores comunes a evitar

- Sobreingeniería: no crear puertos para cosas que no cambiarán.
- Filtrar tipos de la API (DTO) o de la librería de audio dentro de `domain`.
- Lógica de negocio dentro de adaptadores o pantallas.
- Puertos demasiado genéricos (replican la librería) o que cambian con cada caso de uso.
- "Folders are not architecture": lo importante es respetar las reglas de dependencia.

## Fuentes

- Evil Martians, SPA hexagon: https://evilmartians.com/chronicles/spa-hexagon-robust-app-architecture-for-mobile-and-web
- AWS Prescriptive Guidance, hexagonal best practices: https://docs.aws.amazon.com/prescriptive-guidance/latest/hexagonal-architectures/best-practices.html
- Radio Browser API: https://api.radio-browser.info
- react-native-track-player: https://github.com/doublesymmetry/react-native-track-player
- Composition root / DI sin framework: https://arrangeactassert.com/posts/composition-roots-and-fn-args-deps/
