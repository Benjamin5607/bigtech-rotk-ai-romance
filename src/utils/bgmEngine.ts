/** Lightweight BGM controller — relative paths for Electron file:// */

type TrackId = 'title' | 'warroom' | 'campaign' | 'tianxia' | 'crisis' | 'victory';

const TRACKS: Record<TrackId, string> = {
  title: './audio/bgm/title-theme.wav',
  warroom: './audio/bgm/war-room.wav',
  campaign: './audio/bgm/campaign-chronicle.wav',
  tianxia: './audio/bgm/tianxia-map.wav',
  crisis: './audio/bgm/crisis-alert.wav',
  victory: './audio/bgm/victory-fanfare.wav'
};

let current: HTMLAudioElement | null = null;
let currentId: TrackId | null = null;
let muted = false;

export function setBgmMuted(m: boolean) {
  muted = m;
  if (current) current.muted = m;
}

export function playBgm(id: TrackId, volume = 0.35) {
  if (typeof window === 'undefined') return;
  if (currentId === id && current && !current.paused) return;
  try {
    if (current) {
      current.pause();
      current = null;
    }
    const audio = new Audio(TRACKS[id]);
    audio.loop = id !== 'victory';
    audio.volume = volume;
    audio.muted = muted;
    current = audio;
    currentId = id;
    void audio.play().catch(() => {
      /* autoplay may be blocked until user gesture */
    });
  } catch {
    /* ignore */
  }
}

export function stopBgm() {
  if (current) {
    current.pause();
    current = null;
    currentId = null;
  }
}
