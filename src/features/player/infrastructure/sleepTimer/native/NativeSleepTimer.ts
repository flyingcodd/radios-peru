import type { CodegenTypes, TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

// Spec del TurboModule del temporizador (codegen: ver "codegenConfig" en
// package.json). La implementación está en
// android/app/src/main/java/com/radiosperu/sleeptimer/SleepTimerModule.kt.
// Este archivo debe quedar solo en su carpeta: codegen lee toda la carpeta.

export interface Spec extends TurboModule {
  /** Programa el aviso dentro de `delayMs`. Reemplaza al anterior. */
  start(delayMs: number): void;
  cancel(): void;
  /** Se emite cuando vence el tiempo, aunque la app esté en segundo plano. */
  readonly onFire: CodegenTypes.EventEmitter<void>;
}

// `get` y no `getEnforcing`: en iOS (y en los tests) no existe y se usa
// setTimeout, que en iOS sí sigue corriendo en segundo plano.
export default TurboModuleRegistry.get<Spec>('RadiosPeruSleepTimer');
