// Sonido de cada tecla: un golpe grabado de máquina de escribir si es correcta, o uno grave generado al momento si no lo es.
(function (g) {
  let ctx, golpes;

  function leerGolpe(ctx, base64) {
    const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
    const muestras = new Int16Array(bytes.buffer);
    const audio = ctx.createBuffer(1, muestras.length, 32000);
    audio.getChannelData(0).set(Float32Array.from(muestras, m => m / 32768));
    return audio;
  }

  function acierto(ctx, volumen) {
    golpes ||= g.Golpes.map(b => leerGolpe(ctx, b));
    const fuente = ctx.createBufferSource(), salida = ctx.createGain();
    fuente.buffer = golpes[Math.floor(Math.random() * golpes.length)];
    fuente.playbackRate.value = 0.96 + Math.random() * 0.08; // ningún golpe suena igual a otro
    salida.gain.value = 0.6 * volumen;
    fuente.connect(salida).connect(ctx.destination);
    fuente.start(ctx.currentTime);
  }

  function error(ctx, volumen) {
    const t = ctx.currentTime, dura = 0.16;
    const salida = ctx.createGain();
    salida.gain.setValueAtTime(0.6 * volumen, t);
    salida.gain.exponentialRampToValueAtTime(0.001, t + dura);
    salida.connect(ctx.destination);

    const ruido = ctx.createBufferSource();
    ruido.buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dura), ctx.sampleRate);
    const muestras = ruido.buffer.getChannelData(0);
    for (let i = 0; i < muestras.length; i++) muestras[i] = Math.random() * 2 - 1;
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.frequency.value = 500;
    ruido.connect(filtro).connect(salida);

    const cuerpo = ctx.createOscillator();
    cuerpo.type = 'triangle';
    cuerpo.frequency.value = 130;
    cuerpo.connect(salida);

    ruido.start(t);
    cuerpo.start(t);
    cuerpo.stop(t + dura);
  }

  const golpe = (ctx, bien, volumen) => (bien ? acierto : error)(ctx, volumen);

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
