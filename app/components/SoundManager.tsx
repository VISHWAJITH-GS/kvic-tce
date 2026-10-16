'use client';

export type SoundName =
  | 'hover'
  | 'click'
  | 'toggle'
  | 'transition'
  | 'keystroke'
  | 'denied'
  | 'ask'
  | 'play'
  | 'chomp'
  | 'shutter';

export const soundEngine = {
  muted: true,
  unlock() {},
  play(_name?: SoundName) {},
};

export const playSound = (_name?: SoundName) => {};
export const requestSoundMute = (_muted?: boolean) => {};

export default function SoundManager() {
  return null;
}

