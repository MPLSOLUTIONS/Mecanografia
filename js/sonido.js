// Sonido de cada tecla, generado al momento para no cargar archivos de audio.
(function (g) {
  let ctx;

  // Golpe seco y agudo si la letra es correcta; grave y más largo si no lo es.
  function golpe(ctx, bien, volumen) {
    const t = ctx.currentTime, dura = bien ? 0.05 : 0.16;
    const salida = ctx.createGain();
    salida.gain.setValueAtTime((bien ? 0.5 : 0.6) * volumen, t);
    salida.gain.exponentialRampToValueAtTime(0.001, t + dura);
    salida.connect(ctx.destination);

    const ruido = ctx.createBufferSource();
    ruido.buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dura), ctx.sampleRate);
    const muestras = ruido.buffer.getChannelData(0);
    for (let i = 0; i < muestras.length; i++) muestras[i] = Math.random() * 2 - 1;
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.frequency.value = bien ? 2600 + Math.random() * 400 : 500;
    ruido.connect(filtro).connect(salida);

    const cuerpo = ctx.createOscillator();
    cuerpo.type = 'triangle';
    cuerpo.frequency.value = bien ? 420 : 130;
    cuerpo.connect(salida);

    ruido.start(t);
    cuerpo.start(t);
    cuerpo.stop(t + dura);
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
