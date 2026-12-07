export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });

export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

/**
 * Devuelve el valor o lanza el error. Útil en el borde con librerías que
 * esperan excepciones, como el queryFn de TanStack Query.
 */
export function unwrap<T, E>(result: Result<T, E>): T {
  if (result.ok) {
    return result.value;
  }
  // Se lanza el error de dominio tal cual (no un Error) para que la UI
  // pueda leer su `kind`. Es intencional.
  // eslint-disable-next-line @typescript-eslint/only-throw-error
  throw result.error;
}
