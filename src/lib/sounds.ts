'use client';

import { Muted } from 'lucide-react';

let synth: any;
let Tone: any;

export const playCoinSound = async () => {
  if (typeof window !== 'undefined') {
    if (!Tone) {
      Tone = await import('tone');
    }
    if (!synth) {
      synth = new Tone.Synth({
        oscillator: { type: 'square' },
        envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.1 },
      }).toDestination();
    }
    // A classic coin sound effect progression
    synth.triggerAttackRelease('B5', '32n', Tone.now());
    synth.triggerAttackRelease('E6', '32n', Tone.now() + 0.05);
  }
};
