// Sonido de cada tecla, generado al momento para no cargar archivos de audio.
(function (g) {
  let ctx;

  // Las dos piezas de cada sonido. Ambas parten fuertes en `t` y se apagan en `dura` segundos.
  function sonar(ctx, fuente, t, dura, fuerza) {
    const salida = ctx.createGain();
    salida.gain.setValueAtTime(fuerza, t);
    salida.gain.exponentialRampToValueAtTime(0.001, t + dura);
    fuente.connect(salida).connect(ctx.destination);
  }
  function ruido(ctx, t, dura, tipo, frecuencia, fuerza) {
    const fuente = ctx.createBufferSource();
    fuente.buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dura), ctx.sampleRate);
    const muestras = fuente.buffer.getChannelData(0);
    for (let i = 0; i < muestras.length; i++) muestras[i] = Math.random() * 2 - 1;
    const filtro = ctx.createBiquadFilter();
    filtro.type = tipo;
    filtro.frequency.value = frecuencia;
    fuente.connect(filtro);
    sonar(ctx, filtro, t, dura, fuerza);
    fuente.start(t);
  }
  function tono(ctx, t, dura, forma, frecuencia, fuerza) {
    const fuente = ctx.createOscillator();
    fuente.type = forma;
    fuente.frequency.value = frecuencia;
    sonar(ctx, fuente, t, dura, fuerza);
    fuente.start(t);
    fuente.stop(t + dura);
  }

  // Máquina de escribir si la letra es correcta; golpe grave y más largo si no lo es.
  function golpe(ctx, bien, volumen) {
    const t = ctx.currentTime;
    if (!bien) {
      ruido(ctx, t, 0.16, 'bandpass', 500, 0.6 * volumen);
      tono(ctx, t, 0.16, 'triangle', 130, 0.6 * volumen);
      return;
    }
    const v = volumen * (0.85 + Math.random() * 0.15), afina = 0.95 + Math.random() * 0.1; // ningún golpe suena igual a otro
    ruido(ctx, t, 0.025, 'highpass', 2200, 0.32 * v); // el tipo golpea el papel
    ruido(ctx, t, 0.05, 'bandpass', 1300 * afina, 0.4 * v);
    tono(ctx, t, 0.07, 'sine', 170 * afina, 0.35 * v); // el rodillo recibe el golpe
    for (const [f, fuerza] of [[2130, 0.07], [3470, 0.05], [5210, 0.03]]) tono(ctx, t, 0.09, 'sine', f * afina, fuerza * v); // el metal vibra
    ruido(ctx, t + 0.055, 0.02, 'bandpass', 3200 * afina, 0.22 * v); // el carro avanza un espacio
  }

  function tecla(bien, volumen) {
    if (!volumen) return;
    try {
      ctx ||= new AudioContext();
      if (ctx.state === 'suspended') ctx.resume();
      golpe(ctx, bien, volumen);
    } catch { /* sin audio, la práctica sigue igual */ }
  }

  g.Sonido = { golpe, tecla };
})(globalThis);
