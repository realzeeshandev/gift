import { useEffect, useRef, useState } from "react";

type AudioStore = {
  context: AudioContext;
  master: GainNode;
  timerId: number;
  step: number;
};

const melody = [523.25, 659.25, 783.99, 659.25, 698.46, 880, 783.99, 587.33];
const harmony = [261.63, 329.63, 392, 329.63, 349.23, 440, 392, 293.66];

function playBell(context: AudioContext, master: GainNode, frequency: number, time: number, volume = 0.11) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, time);
  oscillator.detune.setValueAtTime(Math.random() * 6 - 3, time);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.15);

  oscillator.connect(gain);
  gain.connect(master);
  oscillator.start(time);
  oscillator.stop(time + 1.2);
}

export function useAudioMagic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const storeRef = useRef<AudioStore | null>(null);

  const stopMusic = () => {
    const store = storeRef.current;

    if (!store) {
      return;
    }

    window.clearInterval(store.timerId);
    store.master.gain.cancelScheduledValues(store.context.currentTime);
    store.master.gain.setTargetAtTime(0.0001, store.context.currentTime, 0.08);

    window.setTimeout(() => {
      void store.context.close();
    }, 450);

    storeRef.current = null;
    setIsPlaying(false);
  };

  const startMusic = async () => {
    if (storeRef.current) {
      return;
    }

    const AudioContextClass = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioContextClass) {
      return;
    }

    const context = new AudioContextClass();
    await context.resume();

    const master = context.createGain();
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.exponentialRampToValueAtTime(0.18, context.currentTime + 0.35);
    master.connect(context.destination);

    const schedule = () => {
      const store = storeRef.current;
      if (!store) {
        return;
      }

      const time = context.currentTime + 0.02;
      const noteIndex = store.step % melody.length;
      playBell(context, master, melody[noteIndex], time, 0.09);
      playBell(context, master, harmony[noteIndex], time + 0.04, 0.035);
      store.step += 1;
    };

    const timerId = window.setInterval(schedule, 720);
    storeRef.current = { context, master, timerId, step: 0 };
    schedule();
    setIsPlaying(true);
  };

  useEffect(() => stopMusic, []);

  return {
    isPlaying,
    toggleMusic: () => {
      if (isPlaying) {
        stopMusic();
      } else {
        void startMusic();
      }
    },
  };
}