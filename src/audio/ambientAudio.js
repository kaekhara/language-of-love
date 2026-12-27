// Pure Web Audio API generative ambient soundtrack (zero external files).
// Must be started synchronously inside a user gesture for iOS Safari audio unlock.

const CHORDS = [
  // Fmaj7: F3, A3, C4, E4, G4
  [174.61, 220.0, 261.63, 329.63, 392.0],
  // Dm9: D3, A3, C4, E4, F4
  [146.83, 220.0, 261.63, 329.63, 349.23],
  // Bbmaj7: Bb2, F3, A3, D4, C5 (soft airy top)
  [116.54, 174.61, 220.0, 293.66, 523.25],
  // Cadd9: C3, G3, D4, E4, G4
  [130.81, 196.0, 293.66, 329.63, 392.0],
];

const CHORD_DURATION = 6.5;

function createReverbImpulse(ctx, seconds = 3.8, decay = 2.6) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      data[i] = (Math.random() * 2 - 1) * env;
    }
  }
  return impulse;
}

export function createAmbientAudio() {
  let ctx = null;
  let masterGain = null;
  let filterNode = null;
  let reverbNode = null;
  let chordTimer = null;
  let activeVoices = [];
  let chordIndex = 0;
  let muted = false;
  let started = false;
  let paused = false;
  let bloomChimed = false;
  let portraitChimed = false;
  let quoteChimed = false;

  const ensureContext = () => {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    filterNode = ctx.createBiquadFilter();
    filterNode.type = 'lowpass';
    filterNode.frequency.setValueAtTime(520, ctx.currentTime);
    filterNode.Q.setValueAtTime(0.7, ctx.currentTime);

    reverbNode = ctx.createConvolver();
    reverbNode.buffer = createReverbImpulse(ctx, 4.0, 2.5);

    const dryGain = ctx.createGain();
    dryGain.gain.setValueAtTime(0.42, ctx.currentTime);
    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.72, ctx.currentTime);

    filterNode.connect(dryGain);
    filterNode.connect(reverbNode);
    reverbNode.connect(wetGain);
    dryGain.connect(masterGain);
    wetGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    return ctx;
  };

  const stopVoicesSoon = (fadeSec = 1.6) => {
    if (!ctx) return;
    const now = ctx.currentTime;
    const toStop = activeVoices;
    activeVoices = [];
    for (const v of toStop) {
      try {
        v.gain.gain.cancelScheduledValues(now);
        v.gain.gain.setValueAtTime(Math.max(0.0001, v.gain.gain.value), now);
        v.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        v.osc.stop(now + fadeSec + 0.08);
      } catch {
        // already stopped
      }
    }
  };

  const playChord = (notes) => {
    if (!ctx || !filterNode) return;
    const now = ctx.currentTime;
    stopVoicesSoon(2.4);

    notes.forEach((freq, idx) => {
      // Soft detuned pair for warm cinematic pad shimmer
      const detunes = idx < 2 ? [0] : [-4.5, 4.5];
      detunes.forEach((det) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(det, now);

        const targetAmp = idx === 0 ? 0.075 : idx === notes.length - 1 ? 0.024 : 0.032;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(targetAmp, now + 2.4);

        osc.connect(gain);
        gain.connect(filterNode);
        osc.start(now);

        activeVoices.push({ osc, gain });
      });
    });
  };

  const playChime = (notes, gainScale = 0.035) => {
    if (!ctx || !reverbNode || muted || paused) return;
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const start = now + i * 0.28;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(gainScale, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 3.4);
      osc.connect(gain);
      gain.connect(reverbNode);
      osc.start(start);
      osc.stop(start + 3.6);
    });
  };

  const scheduleChords = () => {
    if (chordTimer) clearInterval(chordTimer);
    playChord(CHORDS[chordIndex % CHORDS.length]);
    chordIndex++;
    chordTimer = setInterval(() => {
      if (!started || paused) return;
      playChord(CHORDS[chordIndex % CHORDS.length]);
      chordIndex++;
    }, CHORD_DURATION * 1000);
  };

  const updateMasterGain = (fadeSec = 0.6) => {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const target = muted || paused || !started ? 0.0001 : 0.85;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(target, now + fadeSec);
  };

  return {
    start() {
      const c = ensureContext();
      if (!c) return;
      if (c.state === 'suspended') {
        c.resume().catch(() => {});
      }
      started = true;
      paused = false;
      bloomChimed = false;
      portraitChimed = false;
      quoteChimed = false;
      chordIndex = 0;
      filterNode.frequency.setValueAtTime(480, c.currentTime);
      scheduleChords();
      updateMasterGain(1.6);
    },

    restart() {
      bloomChimed = false;
      portraitChimed = false;
      quoteChimed = false;
      chordIndex = 0;
      if (!started) {
        this.start();
        return;
      }
      paused = false;
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (ctx && filterNode) {
        filterNode.frequency.cancelScheduledValues(ctx.currentTime);
        filterNode.frequency.linearRampToValueAtTime(480, ctx.currentTime + 0.8);
      }
      scheduleChords();
      updateMasterGain(0.8);
    },

    updateTime(t) {
      if (!ctx || !filterNode || !started || paused) return;
      // Gently brighten filter as the flower blooms
      const openFactor = Math.min(1, Math.max(0, t / 14));
      const targetFreq = 460 + openFactor * 720;
      filterNode.frequency.setTargetAtTime(targetFreq, ctx.currentTime, 0.45);

      if (!bloomChimed && t >= 6.0) {
        bloomChimed = true;
        playChime([523.25, 659.25, 783.99], 0.025); // C5, E5, G5
      }
      if (!portraitChimed && t >= 21.0) {
        portraitChimed = true;
        playChime([440.0, 554.37, 659.25, 880.0], 0.024); // warm lift as flower turns into her portrait
      }
      if (!quoteChimed && t >= 27.5) {
        quoteChimed = true;
        playChime([587.33, 698.46, 880.0, 1046.5], 0.022); // D5, F5, A5, C6
      }
    },

    setPaused(nextPaused) {
      paused = nextPaused;
      updateMasterGain(0.35);
    },

    toggleMute() {
      muted = !muted;
      updateMasterGain(0.28);
      return muted;
    },

    isMuted() {
      return muted;
    },

    dispose() {
      if (chordTimer) clearInterval(chordTimer);
      stopVoicesSoon(0.1);
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
      }
    },
  };
}
