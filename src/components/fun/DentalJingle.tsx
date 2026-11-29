import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX, Music, X, Maximize2 } from 'lucide-react';

// ══════════════════════════════════════════════════════════════
//  🎵  FAMILY DENTISTRY OF HUNTSVILLE — OFFICIAL JINGLE
//  "Brush, Floss, Smile!" — Original Dental Pop Banger
//  Fully synthesized via Web Audio API — zero external files.
//  Auto-plays on first page interaction. Full karaoke mode.
// ══════════════════════════════════════════════════════════════

// ── Each word has: the word, when it appears (ms), color class ──
const WORDS: { word: string; at: number; color: string; size: string }[] = [
  { word: '🎵',              at: 0,     color: 'text-gold-400',   size: 'text-5xl' },
  { word: 'Brush',           at: 300,   color: 'text-white',      size: 'text-6xl sm:text-8xl' },
  { word: 'in',              at: 750,   color: 'text-gold-300',   size: 'text-4xl sm:text-5xl' },
  { word: 'the',             at: 1000,  color: 'text-gold-300',   size: 'text-4xl sm:text-5xl' },
  { word: 'morning,',        at: 1250,  color: 'text-white',      size: 'text-5xl sm:text-7xl' },
  { word: 'brush',           at: 1900,  color: 'text-crimson-300',size: 'text-6xl sm:text-8xl' },
  { word: 'at',              at: 2300,  color: 'text-gold-300',   size: 'text-4xl sm:text-5xl' },
  { word: 'night!',          at: 2550,  color: 'text-gold-400',   size: 'text-6xl sm:text-8xl' },
  { word: '✨',              at: 3100,  color: 'text-gold-400',   size: 'text-5xl' },
  { word: 'Keep',            at: 3400,  color: 'text-white',      size: 'text-5xl sm:text-7xl' },
  { word: 'those',           at: 3800,  color: 'text-gold-300',   size: 'text-4xl sm:text-5xl' },
  { word: 'pearly',          at: 4150,  color: 'text-white',      size: 'text-5xl sm:text-7xl' },
  { word: 'whites',          at: 4600,  color: 'text-gold-400',   size: 'text-6xl sm:text-8xl' },
  { word: 'shining',         at: 5100,  color: 'text-white',      size: 'text-5xl sm:text-6xl' },
  { word: 'bright!',         at: 5600,  color: 'text-crimson-300',size: 'text-7xl sm:text-9xl' },
  { word: '🦷',              at: 6200,  color: 'text-white',      size: 'text-6xl' },
  { word: 'Floss',           at: 6500,  color: 'text-gold-400',   size: 'text-6xl sm:text-8xl' },
  { word: 'between',         at: 6950,  color: 'text-white',      size: 'text-4xl sm:text-5xl' },
  { word: 'every',           at: 7300,  color: 'text-gold-300',   size: 'text-4xl sm:text-5xl' },
  { word: 'tooth',           at: 7650,  color: 'text-white',      size: 'text-5xl sm:text-7xl' },
  { word: "you've",          at: 8050,  color: 'text-gold-300',   size: 'text-4xl sm:text-5xl' },
  { word: 'got!',            at: 8400,  color: 'text-crimson-300',size: 'text-7xl sm:text-9xl' },
  { word: 'A',               at: 9000,  color: 'text-gold-300',   size: 'text-4xl sm:text-5xl' },
  { word: 'healthy',         at: 9250,  color: 'text-white',      size: 'text-5xl sm:text-7xl' },
  { word: 'smile —',         at: 9700,  color: 'text-gold-400',   size: 'text-6xl sm:text-8xl' },
  { word: 'believe',         at: 10150, color: 'text-white',      size: 'text-5xl sm:text-6xl' },
  { word: 'it',              at: 10550, color: 'text-gold-300',   size: 'text-4xl' },
  { word: 'or',              at: 10750, color: 'text-gold-300',   size: 'text-4xl' },
  { word: 'not!',            at: 11000, color: 'text-crimson-300',size: 'text-7xl sm:text-9xl' },
  { word: '🎉',              at: 11600, color: 'text-gold-400',   size: 'text-5xl' },
  { word: 'Come',            at: 11900, color: 'text-white',      size: 'text-5xl sm:text-7xl' },
  { word: 'to',              at: 12250, color: 'text-gold-300',   size: 'text-4xl' },
  { word: 'Huntsville,',     at: 12500, color: 'text-gold-400',   size: 'text-5xl sm:text-7xl' },
  { word: 'TX!',             at: 13100, color: 'text-crimson-300',size: 'text-7xl sm:text-9xl' },
  { word: 'Family',          at: 13700, color: 'text-white',      size: 'text-5xl sm:text-7xl' },
  { word: 'Dentistry',       at: 14150, color: 'text-gold-400',   size: 'text-5xl sm:text-6xl' },
  { word: 'has',             at: 14600, color: 'text-gold-300',   size: 'text-4xl' },
  { word: 'all',             at: 14850, color: 'text-gold-300',   size: 'text-4xl' },
  { word: 'the',             at: 15050, color: 'text-gold-300',   size: 'text-4xl' },
  { word: 'tricks!',         at: 15300, color: 'text-crimson-300',size: 'text-7xl sm:text-9xl' },
  { word: '🏆',              at: 15900, color: 'text-gold-400',   size: 'text-6xl' },
];

// ── Full lyric lines for the player panel ──
const LINES = [
  { text: '🎵 Brush in the morning, brush at night,',  at: 0     },
  { text: 'Keep those pearly whites shining bright!',  at: 3400  },
  { text: "Floss between every tooth you've got,",     at: 6500  },
  { text: 'A healthy smile — believe it or not!',      at: 9000  },
  { text: '🦷 Come to Huntsville, TX!',                at: 11900 },
  { text: 'Family Dentistry has all the tricks!',      at: 13700 },
  { text: 'Implants, cleanings, whitening too —',      at: 16300 },
  { text: 'We care for the whole family crew! 🎉',      at: 18100 },
];

// ── Notes: a catchy 2-part riff ──
const NOTES: { freq: number; dur: number; t: number; type?: OscillatorType }[] = [
  // ♪ Intro riff
  { freq:523.25, dur:0.35, t:0.0  }, { freq:659.25, dur:0.35, t:0.4  },
  { freq:783.99, dur:0.35, t:0.8  }, { freq:1046.5, dur:0.5,  t:1.2  },
  { freq:783.99, dur:0.25, t:1.75 }, { freq:698.46, dur:0.25, t:2.05 },
  { freq:659.25, dur:0.5,  t:2.35 },
  // ♪ Verse 1
  { freq:523.25, dur:0.3,  t:3.0  }, { freq:587.33, dur:0.3,  t:3.35 },
  { freq:659.25, dur:0.3,  t:3.7  }, { freq:783.99, dur:0.5,  t:4.05 },
  { freq:698.46, dur:0.3,  t:4.65 }, { freq:659.25, dur:0.3,  t:5.0  },
  { freq:523.25, dur:0.6,  t:5.35 },
  // ♪ Verse 2
  { freq:659.25, dur:0.3,  t:6.2  }, { freq:698.46, dur:0.3,  t:6.55 },
  { freq:783.99, dur:0.3,  t:6.9  }, { freq:880.00, dur:0.5,  t:7.25 },
  { freq:783.99, dur:0.3,  t:7.85 }, { freq:698.46, dur:0.3,  t:8.2  },
  { freq:659.25, dur:0.6,  t:8.55 },
  // ♪ Chorus — big!
  { freq:1046.5, dur:0.4,  t:9.4  }, { freq:987.77, dur:0.3,  t:9.85 },
  { freq:880.00, dur:0.3,  t:10.2 }, { freq:783.99, dur:0.5,  t:10.55},
  { freq:880.00, dur:0.3,  t:11.1 }, { freq:987.77, dur:0.3,  t:11.45},
  { freq:1046.5, dur:0.6,  t:11.8 },
  // ♪ Bridge — Huntsville!
  { freq:523.25, dur:0.25, t:12.5 }, { freq:659.25, dur:0.25, t:12.8 },
  { freq:783.99, dur:0.25, t:13.1 }, { freq:1046.5, dur:0.25, t:13.4 },
  { freq:1174.7, dur:0.5,  t:13.7 }, { freq:1046.5, dur:0.3,  t:14.25},
  { freq:880.00, dur:0.3,  t:14.6 }, { freq:783.99, dur:0.6,  t:14.95},
  // ♪ Outro — tada chord
  { freq:523.25, dur:0.5,  t:15.75}, { freq:659.25, dur:0.5,  t:15.75},
  { freq:783.99, dur:0.5,  t:15.75}, { freq:1046.5, dur:0.8,  t:15.75},
  // ♪ Percussion (triangle-ish)
  { freq:2093,   dur:0.1,  t:0.0,  type:'triangle' },
  { freq:2093,   dur:0.1,  t:0.8,  type:'triangle' },
  { freq:2093,   dur:0.1,  t:1.6,  type:'triangle' },
  { freq:2637,   dur:0.08, t:3.0,  type:'triangle' },
  { freq:2637,   dur:0.08, t:3.8,  type:'triangle' },
  { freq:2637,   dur:0.08, t:4.6,  type:'triangle' },
  { freq:2093,   dur:0.08, t:6.2,  type:'triangle' },
  { freq:2637,   dur:0.1,  t:9.4,  type:'triangle' },
  { freq:3136,   dur:0.15, t:11.8, type:'triangle' },
  { freq:3136,   dur:0.1,  t:13.4, type:'triangle' },
  { freq:4186,   dur:0.2,  t:15.75,type:'triangle' },
];

const TOTAL_MS = 17500;

function synthesize(ctx: AudioContext, vol: number): () => void {
  const master = ctx.createGain();
  master.gain.value = vol;
  master.connect(ctx.destination);
  const oscs: OscillatorNode[] = [];

  NOTES.forEach(({ freq, dur, t, type = 'sine' }) => {
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0, ctx.currentTime + t);
    gain.gain.linearRampToValueAtTime(type === 'triangle' ? 0.3 : 0.55, ctx.currentTime + t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + dur);

    osc.connect(gain);
    gain.connect(master);
    osc.start(ctx.currentTime + t);
    osc.stop(ctx.currentTime + t + dur + 0.05);
    oscs.push(osc);
  });

  return () => oscs.forEach(o => { try { o.stop(0); } catch { /* ended already */ } });
}

// ── Random positions for karaoke words ──
const POSITIONS = [
  'top-[10%] left-[5%]',   'top-[8%]  right-[6%]',
  'top-[25%] left-[8%]',   'top-[22%] right-[10%]',
  'top-[42%] left-[4%]',   'top-[40%] right-[5%]',
  'top-[58%] left-[12%]',  'top-[56%] right-[8%]',
  'top-[72%] left-[6%]',   'top-[70%] right-[12%]',
  'top-[20%] left-[40%]',  'top-[50%] left-[38%]',
  'top-[35%] left-[55%]',  'top-[65%] left-[45%]',
  'top-[15%] left-[30%]',  'top-[80%] left-[30%]',
  'top-[48%] left-[20%]',  'top-[30%] right-[25%]',
  'top-[62%] right-[22%]', 'top-[18%] left-[60%]',
];

export default function DentalJingle() {
  const [playing,      setPlaying]      = useState(false);
  const [muted,        setMuted]        = useState(false);
  const [progress,     setProgress]     = useState(0);
  const [currentLine,  setCurrentLine]  = useState(-1);
  const [visibleWords, setVisibleWords] = useState<number[]>([]);
  const [karaoke,      setKaraoke]      = useState(false);  // full-screen mode
  const [dismissed,    setDismissed]    = useState(false);  // banner closed
  const [autoPrompt,   setAutoPrompt]   = useState(true);   // show "tap to start"

  const ctxRef    = useRef<AudioContext | null>(null);
  const stopRef   = useRef<(() => void) | null>(null);
  const timersRef = useRef<number[]>([]);
  const startRef  = useRef<number>(0);
  const rafRef    = useRef<number>(0);

  const clearAll = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    cancelAnimationFrame(rafRef.current);
  };

  const stopJingle = useCallback(() => {
    clearAll();
    stopRef.current?.();
    setPlaying(false);
    setCurrentLine(-1);
    setVisibleWords([]);
    setProgress(0);
  }, []);

  const startJingle = useCallback((vol?: number) => {
    if (playing) { stopJingle(); return; }

    setAutoPrompt(false);

    // Create / resume AudioContext
    if (!ctxRef.current || ctxRef.current.state === 'closed') {
      ctxRef.current = new (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    setPlaying(true);
    setKaraoke(true);
    startRef.current = performance.now();

    // ── Schedule floating words ──
    WORDS.forEach((w, i) => {
      const id = window.setTimeout(() => {
        setVisibleWords(prev => [...prev, i]);
        // remove word after 2.2s
        const removeId = window.setTimeout(
          () => setVisibleWords(prev => prev.filter(x => x !== i)),
          2200
        );
        timersRef.current.push(removeId);
      }, w.at);
      timersRef.current.push(id);
    });

    // ── Schedule lyric line highlights ──
    LINES.forEach((l, i) => {
      const id = window.setTimeout(() => setCurrentLine(i), l.at);
      timersRef.current.push(id);
    });

    // ── End ──
    const endId = window.setTimeout(() => {
      setPlaying(false);
      setCurrentLine(-1);
      setVisibleWords([]);
      setProgress(0);
      // keep karaoke open so user sees finished state
    }, TOTAL_MS);
    timersRef.current.push(endId);

    // ── Progress bar rAF ──
    const tick = () => {
      const elapsed = performance.now() - startRef.current;
      setProgress(Math.min((elapsed / TOTAL_MS) * 100, 100));
      if (elapsed < TOTAL_MS) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    // ── Synthesize audio ──
    stopRef.current = synthesize(ctx, muted ? 0 : (vol ?? 0.45));
  }, [playing, muted, stopJingle]);

  // ── Auto-play on FIRST user interaction with the page ──
  useEffect(() => {
    const handler = () => {
      document.removeEventListener('click',     handler);
      document.removeEventListener('keydown',   handler);
      document.removeEventListener('touchstart', handler);
      // Small delay so the UI has rendered
      setTimeout(() => startJingle(0.35), 400);
    };
    document.addEventListener('click',      handler, { once: true, passive: true });
    document.addEventListener('keydown',    handler, { once: true, passive: true });
    document.addEventListener('touchstart', handler, { once: true, passive: true });
    return () => {
      document.removeEventListener('click',      handler);
      document.removeEventListener('keydown',    handler);
      document.removeEventListener('touchstart', handler);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => { stopJingle(); ctxRef.current?.close(); }, [stopJingle]);

  if (dismissed) return null;

  return (
    <>
      {/* ══════════════════════════════════════════════════
          KARAOKE FULL-SCREEN OVERLAY
         ══════════════════════════════════════════════════ */}
      {karaoke && (
        <div className="fixed inset-0 z-[200] bg-ink overflow-hidden select-none"
          style={{ background: 'radial-gradient(ellipse at center, #2d0a0a 0%, #1a0000 40%, #0a0a0a 100%)' }}
          aria-live="polite" aria-label="Dental jingle karaoke">

          {/* ── Floating karaoke words ── */}
          {visibleWords.map(idx => {
            const w = WORDS[idx];
            const pos = POSITIONS[idx % POSITIONS.length];
            return (
              <span key={`${idx}-${w.at}`}
                className={`absolute font-fredoka font-bold pointer-events-none select-none leading-none
                            ${w.color} ${w.size} ${pos}
                            animate-fade-up drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]`}
                style={{ textShadow: '0 0 30px rgba(245,158,11,0.4), 0 0 60px rgba(192,17,31,0.3)' }}>
                {w.word}
              </span>
            );
          })}

          {/* ── Current lyric line — big bottom caption ── */}
          {currentLine >= 0 && (
            <div className="absolute bottom-28 left-0 right-0 text-center px-6 pointer-events-none">
              <p className="font-fredoka text-2xl sm:text-4xl text-white leading-tight animate-fade-up
                            drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
                style={{ textShadow: '2px 2px 0px #000, 0 0 20px rgba(245,158,11,0.3)' }}>
                {LINES[currentLine]?.text}
              </p>
            </div>
          )}

          {/* ── Background floating emojis ── */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {['🦷','✨','🎵','⭐','💫','🎶','🦷','✨','🎵'].map((e, i) => (
              <span key={i} className="absolute text-4xl opacity-5 animate-float"
                style={{
                  left:            `${(i * 11) % 95}%`,
                  top:             `${(i * 17) % 90}%`,
                  animationDelay:  `${i * 0.6}s`,
                  animationDuration:`${5 + i}s`,
                }}>
                {e}
              </span>
            ))}
          </div>

          {/* ── Progress bar ── */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/10">
            <div className="h-full bg-gradient-to-r from-crimson-700 to-gold-500 transition-none"
              style={{ width: `${progress}%` }} />
          </div>

          {/* ── Control bar ── */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm px-6 py-4
                          flex items-center justify-between gap-4 border-t border-white/10">

            {/* Track info */}
            <div className="flex items-center gap-3 min-w-0">
              <div className={`text-3xl ${playing ? 'animate-spin-slow' : ''}`}>🦷</div>
              <div className="min-w-0">
                <p className="font-fredoka text-white text-sm truncate">Brush, Floss, Smile!</p>
                <p className="text-white/40 text-xs truncate">Family Dentistry of Huntsville</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <button onClick={() => { stopJingle(); startJingle(); }}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all
                            ${playing ? 'bg-gold-500 hover:bg-gold-600' : 'bg-crimson-700 hover:bg-crimson-800'}`}
                aria-label={playing ? 'Restart' : 'Play again'}>
                {playing ? <Pause size={16} className="text-white" /> : <Play size={16} className="text-white ml-0.5" />}
              </button>

              <button onClick={() => setMuted(m => !m)}
                className="text-white/60 hover:text-white transition-colors p-1" aria-label={muted ? 'Unmute' : 'Mute'}>
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>

              <button onClick={() => setKaraoke(false)}
                className="text-white/60 hover:text-white transition-colors p-1" aria-label="Minimise">
                <Maximize2 size={15} />
              </button>

              <button onClick={() => { stopJingle(); setKaraoke(false); setDismissed(true); }}
                className="text-white/60 hover:text-white transition-colors p-1" aria-label="Close jingle">
                <X size={18} />
              </button>
            </div>
          </div>

          {/* ── Tap-to-start nudge (shows before first play) ── */}
          {autoPrompt && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="text-center px-8">
                <div className="text-7xl mb-4 animate-bounce-soft">🦷</div>
                <h2 className="font-fredoka text-white text-3xl sm:text-5xl mb-3">
                  Tap Anywhere to Play
                </h2>
                <p className="text-white/60 text-sm font-nunito">
                  Your official dental jingle is loading 🎵
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          MINI PLAYER — always visible at bottom of section
         ══════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-crimson-50 via-gold-50 to-cream py-14 overflow-hidden relative"
        id="jingle">
        {/* Background floating notes */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          {['🎵','🎶','✨','🦷','⭐','🎵','🎶','💫','🎵'].map((n, i) => (
            <span key={i} className="absolute text-2xl animate-float opacity-[0.07]"
              style={{ left:`${8+i*10}%`, top:`${5+(i%3)*28}%`, animationDelay:`${i*0.5}s`, animationDuration:`${4+i*0.6}s` }}>
              {n}
            </span>
          ))}
        </div>

        <div className="wrap relative z-10">
          <div className="max-w-2xl mx-auto">

            {/* Section heading */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-crimson-700 text-white text-xs font-black
                              px-4 py-2 rounded-full mb-4 uppercase tracking-widest">
                <Music size={13} /> Something Fun
              </div>
              <h2 className="font-fredoka text-4xl sm:text-5xl text-ink mb-2">
                The Official <span className="text-crimson-700">FDH Jingle</span> 🎵
              </h2>
              <p className="text-gray-500 text-sm font-nunito leading-relaxed">
                Yes, we wrote a song. It plays automatically on your first click.<br />
                Your teeth are already dancing. 🦷💃
              </p>
            </div>

            {/* ── Player card ── */}
            <div className="bg-white shadow-[6px_6px_0px_#c0111f] border-2 border-ink overflow-hidden">

              {/* Album header */}
              <div className="bg-gradient-to-r from-crimson-700 to-gold-500 p-5 flex items-center gap-4">
                <div className={`w-14 h-14 bg-white flex items-center justify-center text-3xl flex-shrink-0 ${playing ? 'animate-spin-slow' : ''}`}>
                  🦷
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-fredoka text-white text-lg leading-tight">Brush, Floss, Smile!</h3>
                  <p className="text-white/60 text-xs font-nunito">Family Dentistry of Huntsville · Dental Pop · Huntsville TX</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setMuted(m => !m)}
                    className="text-white/60 hover:text-white p-1 transition-colors" aria-label={muted ? 'Unmute' : 'Mute'}>
                    {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                  <button onClick={() => setKaraoke(true)}
                    className="text-white/60 hover:text-white p-1 transition-colors" aria-label="Full screen karaoke">
                    <Maximize2 size={15} />
                  </button>
                </div>
              </div>

              {/* Progress */}
              <div className="h-1.5 bg-gray-100">
                <div className="h-full bg-gradient-to-r from-crimson-700 to-gold-500 transition-all duration-100"
                  style={{ width: `${progress}%` }} />
              </div>

              {/* Controls row */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-fredoka text-ink text-base leading-tight">
                    {playing ? '♪ Now Playing...'
                             : progress === 100 ? '♪ That was fun! Play again? 😄'
                             : '♪ Click anywhere to play!'}
                  </p>
                  <p className="text-gray-400 text-xs font-nunito mt-0.5">
                    {playing ? 'Open karaoke mode ↑ for the full experience'
                             : "World's only dental pop banger 🏆"}
                  </p>
                </div>

                <button onClick={() => { if (playing) stopJingle(); else startJingle(); }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all
                              shadow-[3px_3px_0px_#1a1a1a] hover:shadow-[1px_1px_0px_#1a1a1a]
                              hover:translate-x-[2px] hover:translate-y-[2px]
                              ${playing ? 'bg-gold-500' : 'bg-crimson-700'}`}
                  aria-label={playing ? 'Pause' : 'Play'}>
                  {playing
                    ? <Pause size={18} className="text-white" />
                    : <Play  size={18} className="text-white ml-0.5" />}
                </button>
              </div>

              {/* Lyrics panel — always visible */}
              <div className="border-t-2 border-dashed border-gray-100 p-5">
                <p className="sans-label text-gray-400 mb-4 text-[10px]">🎤 Lyrics — Sing Along!</p>
                <div className="space-y-2">
                  {LINES.map((line, i) => (
                    <p key={i}
                      className={`font-nunito text-sm leading-relaxed transition-all duration-300 ${
                        currentLine === i
                          ? 'text-crimson-700 font-black text-base pl-3 border-l-4 border-crimson-700'
                          : currentLine > i
                          ? 'text-gray-300 line-through pl-3'
                          : 'text-gray-500'
                      }`}>
                      {line.text}
                    </p>
                  ))}
                </div>

                {/* Karaoke CTA */}
                <button onClick={() => setKaraoke(true)}
                  className="mt-5 w-full bg-ink text-white font-fredoka text-sm py-3 px-4
                             flex items-center justify-center gap-3
                             hover:bg-crimson-700 transition-colors">
                  <Maximize2 size={15} /> Open Full Karaoke Mode 🎤
                </button>

                {/* Fun note */}
                <div className="mt-4 p-3 bg-gold-50 border border-gold-200 text-xs text-gold-800 font-nunito">
                  🎤 <strong>Fun fact:</strong> This song is 100% performed by math. No musicians were harmed.
                  The dental advice, however, is completely real. Brush twice daily. We're watching. 😄
                </div>
              </div>
            </div>

            <p className="text-center text-gray-400 text-xs font-nunito mt-4">
              🎵 Dental advice in this song: 100% real · Music: 100% JavaScript
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
