class SpatialAudioManager {
  private ctx: AudioContext | null = null;
  private isInitialized = false;
  private ambientGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  // Active procedural nodes
  private activeLoopNodes: { [key: string]: { stop: () => void } } = {};

  public init() {
    if (this.isInitialized) return;
    try {
      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();

      // Master Buses
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.4;
      this.ambientGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.5;
      this.musicGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.6;
      this.sfxGain.connect(this.ctx.destination);

      this.isInitialized = true;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    } catch (e) {
      console.warn('Web Audio API not supported or blocked:', e);
    }
  }

  public setMasterVolume(volume: number) {
    if (!this.ctx) return;
    if (this.ambientGain) this.ambientGain.gain.setTargetAtTime(volume * 0.4, this.ctx.currentTime, 0.1);
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(volume * 0.5, this.ctx.currentTime, 0.1);
    if (this.sfxGain) this.sfxGain.gain.setTargetAtTime(volume * 0.6, this.ctx.currentTime, 0.1);
  }

  // --- Ambient Generators ---

  public playForestWind() {
    if (!this.ctx || !this.isInitialized || !this.ambientGain) return;
    if (this.activeLoopNodes['wind']) return;

    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 350;

    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.15; // Slow swell
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 150;

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    whiteNoise.connect(filter);
    filter.connect(this.ambientGain);

    whiteNoise.start();
    lfo.start();

    this.activeLoopNodes['wind'] = {
      stop: () => {
        try {
          whiteNoise.stop();
          lfo.stop();
          whiteNoise.disconnect();
        } catch (_) {}
      },
    };
  }

  public playFireplaceCrackle() {
    if (!this.ctx || !this.isInitialized || !this.ambientGain) return;
    if (this.activeLoopNodes['fireplace']) return;

    // Crackle noise generator using periodic pops
    const interval = setInterval(() => {
      if (!this.ctx || !this.ambientGain) return;
      if (Math.random() > 0.3) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(100 + Math.random() * 300, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.ambientGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    }, 80);

    this.activeLoopNodes['fireplace'] = {
      stop: () => clearInterval(interval),
    };
  }

  // --- Sound Effects ---

  public playMagicChime() {
    if (!this.ctx || !this.isInitialized || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    freqs.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 1.2);

      osc.connect(gain);
      gain.connect(this.sfxGain!);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 1.3);
    });
  }

  public playDoorOpen() {
    if (!this.ctx || !this.isInitialized || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 1.5);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 1.5);
  }

  public playPianoNote(noteFreq: number = 440) {
    if (!this.ctx || !this.isInitialized || !this.musicGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(noteFreq, now);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(now);
    osc.stop(now + 2.0);
  }

  public playFireworkExplosion() {
    if (!this.ctx || !this.isInitialized || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    // Boom pulse
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(150, now);
    sub.frequency.exponentialRampToValueAtTime(30, now + 0.8);
    subGain.gain.setValueAtTime(0.4, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

    sub.connect(subGain);
    subGain.connect(this.sfxGain);
    sub.start(now);
    sub.stop(now + 0.9);

    // Crackle burst
    setTimeout(() => this.playMagicChime(), 150);
  }

  public stopAllAmbience() {
    Object.keys(this.activeLoopNodes).forEach((key) => {
      this.activeLoopNodes[key].stop();
      delete this.activeLoopNodes[key];
    });
  }
}

export const soundManager = new SpatialAudioManager();
