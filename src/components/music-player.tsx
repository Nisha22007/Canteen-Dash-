'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Music, VolumeX } from 'lucide-react';
import type { Sequence } from 'tone';

let Tone: any;

// A simplified, royalty-free melody inspired by classic 8-bit platformer games.
const melody = [
  ['E5', 'E5', null, 'E5', null, 'C5', 'E5', null],
  ['G5', null, null, null, 'G4', null, null, null],
  ['C5', null, null, 'G4', null, null, 'E4', null],
  [null, 'A4', null, 'B4', null, 'A#4', 'A4', null],

  ['G4', 'E5', 'G5', 'A5', null, 'F5', 'G5', null],
  [null, 'E5', null, 'C5', 'D5', 'B4', null, null],
  ['C5', null, null, 'G4', null, null, 'E4', null],
  [null, 'A4', null, 'B4', null, 'A#4', 'A4', null],

  ['G4', 'E5', 'G5', 'A5', null, 'F5', 'G5', null],
  [null, 'E5', null, 'C5', 'D5', 'B4', null, null],
];

export default function MusicPlayer() {
  const [isMuted, setIsMuted] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);
  const synth = useRef<any>(null);
  const seq = useRef<Sequence | null>(null);

  const initializeAudio = async () => {
    if (typeof window !== 'undefined' && !isInitialized) {
      Tone = await import('tone');

      // Only initialize once
      if (!synth.current) {
        synth.current = new Tone.Synth({
          oscillator: { type: 'pulse', width: 0.2 },
          envelope: { attack: 0.01, decay: 0.1, sustain: 0.2, release: 0.1 },
        }).toDestination();
      }

      if (!seq.current) {
        seq.current = new Tone.Sequence(
          (time, note) => {
            if (note) {
              synth.current.triggerAttackRelease(note, '8n', time);
            }
          },
          melody,
          '8n'
        );
        Tone.Transport.bpm.value = 120;
      }
      setIsInitialized(true);
    }
  };

  const toggleMute = async () => {
    if (!isInitialized) {
      await initializeAudio();
    }

    if (!Tone) return;

    if (Tone.context.state !== 'running') {
      await Tone.start();
    }
    
    if (isMuted) {
      // Start music
      Tone.Transport.start();
      seq.current?.start(0);
    } else {
      // Stop music
      Tone.Transport.stop();
      seq.current?.stop();
    }
    setIsMuted(!isMuted);
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      if (Tone && Tone.Transport.state === 'started') {
        Tone.Transport.stop();
        Tone.Transport.cancel();
        seq.current?.dispose();
        synth.current?.dispose();
      }
    };
  }, []);

  return (
    <Button
      onClick={toggleMute}
      variant="ghost"
      size="icon"
      className="fixed bottom-4 left-4 z-50 h-12 w-12 rounded-full pixel-border bg-card/80 backdrop-blur-sm"
    >
      {isMuted ? <VolumeX className="h-6 w-6" /> : <Music className="h-6 w-6 animate-pulse" />}
      <span className="sr-only">Toggle Music</span>
    </Button>
  );
}
