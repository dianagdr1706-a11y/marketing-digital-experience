/**
 * Lightweight offline Web Audio API synthesizer.
 * Always muted by default per spec ("Sonido: Siempre apagado al inicio, con botón").
 */
class SoundEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (this.enabled && !this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended' && this.enabled) {
      this.ctx.resume().catch(() => {});
    }
  }

  isEnabled() {
    return this.enabled;
  }

  playTone(freq, duration = 0.14, type = 'sine', gainPeak = 0.08) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore audio errors when blocked by autoplay policies
    }
  }

  playSecretUnlock() {
    this.playTone(587.33, 0.12, 'triangle', 0.09);
    setTimeout(() => this.playTone(880, 0.22, 'triangle', 0.09), 90);
  }

  playStamp() {
    this.playTone(130, 0.16, 'sine', 0.14);
  }

  playCardSnap() {
    this.playTone(420, 0.07, 'triangle', 0.05);
  }

  playWhistle() {
    if (!this.enabled || !this.ctx) return;
    this.playTone(2650, 0.18, 'sine', 0.06);
    setTimeout(() => this.playTone(2580, 0.32, 'sine', 0.06), 210);
  }

  playStadiumPulse() {
    if (!this.enabled || !this.ctx) return;
    this.playTone(95, 0.45, 'sawtooth', 0.03);
    setTimeout(() => this.playTone(190, 0.35, 'triangle', 0.04), 160);
  }
}

export const soundEngine = new SoundEngine();
