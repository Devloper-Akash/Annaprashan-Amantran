/**
 * Synthesizes a soft, copyright-free auspicious Indian pentatonic melody
 * (inspired by Raag Bhupali: Sa Re Ga Pa Dha) using the Web Audio API.
 * Used as a gentle placeholder until the family drops in a custom audio file.
 */
export class AuspiciousMelodyPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private stepTimer: number | null = null;
  private isPlaying = false;
  private isMuted = false;
  private stepIndex = 0;

  // Frequencies in Hz (C4 pentatonic: Sa, Re, Ga, Pa, Dha, Sa')
  private readonly scale = [
    261.63, // Sa (C4)
    293.66, // Re (D4)
    329.63, // Ga (E4)
    392.0,  // Pa (G4)
    440.0,  // Dha (A4)
    523.25, // Sa' (C5)
    440.0,  // Dha
    392.0,  // Pa
    329.63, // Ga
    293.66, // Re
    329.63, // Ga
    392.0,  // Pa
    523.25, // Sa'
    440.0,  // Dha
    392.0,  // Pa
    261.63, // Sa
  ];

  public start(): void {
    if (this.isPlaying) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.22;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    this.startTanpuraDrone();
    this.scheduleNextNote();
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    this.stopTanpuraDrone();
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.22, this.ctx.currentTime, 0.08);
    }
  }

  public dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }

  private startTanpuraDrone(): void {
    if (!this.ctx || !this.masterGain || this.droneOsc1) return;

    const droneGain = this.ctx.createGain();
    droneGain.gain.value = 0.06;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    droneGain.connect(filter);
    filter.connect(this.masterGain);

    // Sa (C3) + Pa (G3) warm soft drone
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 130.81;

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 196.0;

    osc1.connect(droneGain);
    osc2.connect(droneGain);

    osc1.start();
    osc2.start();

    this.droneOsc1 = osc1;
    this.droneOsc2 = osc2;
  }

  private stopTanpuraDrone(): void {
    if (this.droneOsc1) {
      try {
        this.droneOsc1.stop();
        this.droneOsc1.disconnect();
      } catch {
        // Ignore already stopped oscillator
      }
      this.droneOsc1 = null;
    }
    if (this.droneOsc2) {
      try {
        this.droneOsc2.stop();
        this.droneOsc2.disconnect();
      } catch {
        // Ignore already stopped oscillator
      }
      this.droneOsc2 = null;
    }
  }

  private scheduleNextNote(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;

    const freq = this.scale[this.stepIndex % this.scale.length];
    this.playSantoorNote(freq);
    this.stepIndex += 1;

    const delayMs = this.stepIndex % 4 === 0 ? 1150 : 720;
    this.stepTimer = window.setTimeout(() => this.scheduleNextNote(), delayMs);
  }

  private playSantoorNote(freq: number): void {
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.28, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.05, now + 0.03);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    noteGain.connect(this.masterGain);
    overtoneGain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.85);
    overtone.stop(now + 0.85);
  }
}
