package com.radiosperu.sleeptimer

import android.os.Handler
import android.os.Looper
import com.facebook.react.bridge.ReactApplicationContext
import com.radiosperu.specs.NativeSleepTimerSpec

/**
 * Temporizador de apagado. Los setTimeout de JS se detienen cuando la app
 * pasa a segundo plano, así que la cuenta se lleva aquí y al vencer se avisa
 * a JS con el evento onFire (los eventos sí llegan en segundo plano).
 *
 * Mientras suena la radio, el servicio de reproducción mantiene vivo el
 * proceso y el CPU despierto, así que el Handler vence a tiempo.
 */
class SleepTimerModule(reactContext: ReactApplicationContext) :
    NativeSleepTimerSpec(reactContext) {

  private val handler = Handler(Looper.getMainLooper())
  private val fire = Runnable { emitOnFire() }

  override fun start(delayMs: Double) {
    handler.removeCallbacks(fire)
    handler.postDelayed(fire, delayMs.toLong().coerceAtLeast(0L))
  }

  override fun cancel() {
    handler.removeCallbacks(fire)
  }

  override fun invalidate() {
    handler.removeCallbacks(fire)
    super.invalidate()
  }

  companion object {
    const val NAME = NativeSleepTimerSpec.NAME
  }
}
