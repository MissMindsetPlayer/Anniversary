import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

// Web Audio synthesizer for premium background orchestral piano
class LoveOrchestraSynth {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private intervalId: any = null;
  private currentStep: number = 0;
  private masterVolume: GainNode | null = null;

  // Romantic progression in C Major / A Minor: C -> G/B -> Am -> Em/G -> F -> C/E -> Dm7 -> G
  private progressions = [
    // Chord 1: Am
    [
      { note: "A2", delay: 0 },
      { note: "E3", delay: 0.15 },
      { note: "A3", delay: 0.3 },
      { note: "C4", delay: 0.45 },
      { note: "E4", delay: 0.7 },
      { note: "C5", delay: 1.2 },
      { note: "B4", delay: 1.8 },
    ],
    // Chord 2: F
    [
      { note: "F2", delay: 0 },
      { note: "C3", delay: 0.15 },
      { note: "F3", delay: 0.3 },
      { note: "A3", delay: 0.45 },
      { note: "C4", delay: 0.7 },
      { note: "A4", delay: 1.2 },
      { note: "G4", delay: 1.8 },
    ],
    // Chord 3: C
    [
      { note: "C2", delay: 0 },
      { note: "G3", delay: 0.15 },
      { note: "C4", delay: 0.3 },
      { note: "E4", delay: 0.45 },
      { note: "G4", delay: 0.7 },
      { note: "E5", delay: 1.2 },
      { note: "D5", delay: 1.8 },
    ],
    // Chord 4: G
    [
      { note: "G2", delay: 0 },
      { note: "D3", delay: 0.15 },
      { note: "G3", delay: 0.3 },
      { note: "B3", delay: 0.45 },
      { note: "D4", delay: 0.7 },
      { note: "B4", delay: 1.2 },
      { note: "G4", delay: 1.8 },
    ],
  ];

  private noteFreqs: { [key: string]: number } = {
    A2: 110.0,
    E3: 164.81,
    A3: 220.0,
    C4: 261.63,
    E4: 329.63,
    C5: 523.25,
    B4: 493.88,
    F2: 87.31,
    C3: 130.81,
    F3: 174.61,
    A4: 440.0,
    G4: 392.0,
    C2: 65.41,
    G3: 196.0,
    E5: 659.25,
    D5: 587.33,
    G2: 98.0,
    D3: 146.83,
    B3: 246.94,
    D4: 293.66,
  };

  constructor() {
    // Lazy initialized on interaction
  }

  init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    this.masterVolume = this.ctx.createGain();
    this.masterVolume.gain.setValueAtTime(0.12, this.ctx.currentTime); // Gentle soothing volume
    this.masterVolume.connect(this.ctx.destination);
  }

  playNote(freq: number, startTime: number, duration: number, isSubtleLine = false) {
    if (!this.ctx || !this.masterVolume) return;

    // Create primary oscillator
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator(); // Ambient string backing

    const oscGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Piano-like envelope: instant attack, long warm decay/release
    oscGain.gain.setValueAtTime(0, startTime);
    oscGain.gain.linearRampToValueAtTime(isSubtleLine ? 0.3 : 0.6, startTime + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    // Warm, slightly muted piano filter (low pass)
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(isSubtleLine ? 700 : 1200, startTime);
    filter.frequency.exponentialRampToValueAtTime(200, startTime + duration);

    osc.type = "triangle"; // Soft organic fundamental tone
    osc.frequency.setValueAtTime(freq, startTime);

    osc2.type = "sine"; // Warm soft string backing octave lower
    osc2.frequency.setValueAtTime(freq / 2, startTime);
    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0, startTime);
    osc2Gain.gain.linearRampToValueAtTime(0.15, startTime + 0.2);
    osc2Gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    // Node connections
    osc.connect(filter);
    filter.connect(oscGain);
    oscGain.connect(this.masterVolume);

    osc2.connect(osc2Gain);
    osc2Gain.connect(this.masterVolume);

    osc.start(startTime);
    osc.stop(startTime + duration);

    osc2.start(startTime);
    osc2.stop(startTime + duration);
  }

  // Synthesize a beautiful physical metallic visual/audio scissor cutting snip sound
  playScissorSnip() {
    this.init();
    if (!this.ctx || !this.masterVolume) return;

    // If context is suspended, resume
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const duration = 0.18;

    // High frequency bandpass white noise for the metal sliding
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(800, now + duration);
    filter.Q.value = 5.0;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.2, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    // High-pitched ringing sine wave representing the crisp metal snap
    const bellOsc = this.ctx.createOscillator();
    const bellGain = this.ctx.createGain();
    bellOsc.type = "sine";
    bellOsc.frequency.setValueAtTime(3200, now);
    bellOsc.frequency.exponentialRampToValueAtTime(1500, now + 0.1);

    bellGain.gain.setValueAtTime(0.1, now);
    bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    // Routing
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterVolume);

    bellOsc.connect(bellGain);
    bellGain.connect(this.masterVolume);

    noise.start(now);
    bellOsc.start(now);

    noise.stop(now + duration);
    bellOsc.stop(now + duration);
  }

  startLoop() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;

    const stepDuration = 3.6; // Time per chord cycle page transition
    
    const playChordCycle = () => {
      if (!this.isPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;
      const currentChord = this.progressions[this.currentStep];

      // Schedule notes inside the chord
      currentChord.forEach(({ note, delay }) => {
        const freq = this.noteFreqs[note];
        if (freq) {
          // Bottom bass notes ring longer
          const duration = note.includes("2") ? 3.4 : 1.8;
          this.playNote(freq, now + delay, duration, note.endsWith("4") || note.endsWith("5"));
        }
      });

      // Move to next step in progress
      this.currentStep = (this.currentStep + 1) % this.progressions.length;
    };

    // Trigger first instantly, then align on intervals
    playChordCycle();
    this.intervalId = setInterval(playChordCycle, stepDuration * 1000);
  }

  stopLoop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  setVolume(v: number) {
    if (this.masterVolume && this.ctx) {
      this.masterVolume.gain.setValueAtTime(v, this.ctx.currentTime);
    }
  }
}

// Export a singleton instance so any component can invoke playScissorSnip!
export const orchestraSynth = new LoveOrchestraSynth();

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextInitialized = useRef(false);

  useEffect(() => {
    // Try to auto-initiate on active key listeners if any, or viewport touch
    const handleGesture = () => {
      if (!audioContextInitialized.current) {
        orchestraSynth.init();
        audioContextInitialized.current = true;
      }
    };

    window.addEventListener("click", handleGesture, { once: true });
    window.addEventListener("scroll", handleGesture, { once: true });
    window.addEventListener("touchstart", handleGesture, { once: true });
    
    return () => {
      window.removeEventListener("click", handleGesture);
      window.removeEventListener("scroll", handleGesture);
      window.removeEventListener("touchstart", handleGesture);
      orchestraSynth.stopLoop();
    };
  }, []);

  const togglePlayback = () => {
    if (isPlaying) {
      orchestraSynth.stopLoop();
      setIsPlaying(false);
    } else {
      orchestraSynth.startLoop();
      setIsPlaying(true);
    }
  };

  return (
    <div id="audio-controller" className="fixed bottom-6 right-6 z-[999]">
      <button
        onClick={togglePlayback}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-black/60 border border-luxury-gold/30 hover:border-luxury-gold/80 text-luxury-gold transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] cursor-pointer backdrop-blur"
        title={isPlaying ? "Mute Background Score" : "Play Wedding Symphony"}
      >
        <span className="absolute inset-0 rounded-full bg-luxury-gold/10 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
        
        {isPlaying ? (
          <div className="relative flex items-center justify-center gap-[3px]">
            {/* Elegant luxury visual musical bars bouncing */}
            <span className="w-[3px] h-4 bg-luxury-gold rounded-full animate-[bounce_0.8s_infinite_0.1s]"></span>
            <span className="w-[3px] h-6 bg-luxury-gold/90 rounded-full animate-[bounce_0.8s_infinite_0.3s]"></span>
            <span className="w-[3px] h-3 bg-luxury-gold/80 rounded-full animate-[bounce_0.8s_infinite_0s]"></span>
            <span className="w-[3px] h-5 bg-luxury-gold/70 rounded-full animate-[bounce_0.8s_infinite_0.4s]"></span>
            <Volume2 className="hidden" />
          </div>
        ) : (
          <div className="relative flex items-center justify-center">
            <VolumeX className="w-5 h-5 text-luxury-dark-silver group-hover:text-luxury-gold transition-colors duration-300 animate-pulse" />
          </div>
        )}

        {/* Small badge to invite interaction */}
        {!isPlaying && (
          <span className="absolute top-1/2 -left-36 -translate-y-1/2 hidden md:flex items-center gap-1.5 px-3 py-1 bg-black/80 border border-luxury-gold/20 text-xxs text-luxury-champagne font-garamond tracking-widest rounded-lg pointer-events-none animate-pulse">
            <Music className="w-3 h-3 text-luxury-gold animate-spin-slow" />
            PLAY WEDDING THEME
          </span>
        )}
      </button>
    </div>
  );
}
