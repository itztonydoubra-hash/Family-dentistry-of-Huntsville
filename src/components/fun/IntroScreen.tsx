import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Volume2, VolumeX, ChevronRight, SkipForward } from 'lucide-react';

// ══════════════════════════════════════════════════════════════
//  🎵  FDH INTRO SCREEN
//  Shown INSTEAD of the site on first load.
//  Plays the dental jingle with floating words + karaoke captions.
//  When the song ends → "View Site" button pulses in.
//  User clicks it → site fades in underneath.
// ══════════════════════════════════════════════════════════════

// ── Word-by-word karaoke data ──────────────────────────────────
const WORDS: { word: string; at: number; color: string; size: string; pos: string }[] = [
  { word: '🎵',              at: 200,   color: '#fbbf24', size: '3.5rem',  pos: '50% 15%'  },
  { word: 'Brush',           at: 500,   color: '#ffffff', size: '7rem',    pos: '25% 30%'  },
  { word: 'in the',          at: 950,   color: '#fcd34d', size: '3.2rem',  pos: '65% 22%'  },
  { word: 'morning,',        at: 1300,  color: '#ffffff', size: '5.5rem',  pos: '55% 42%'  },
  { word: 'brush',           at: 1900,  color: '#fca5a5', size: '7rem',    pos: '20% 55%'  },
  { word: 'at night!',       at: 2500,  color: '#fbbf24', size: '6rem',    pos: '60% 60%'  },
  { word: '✨',              at: 3200,  color: '#fcd34d', size: '4rem',    pos: '82% 20%'  },
  { word: 'Keep those',      at: 3500,  color: '#ffffff', size: '4.5rem',  pos: '15% 35%'  },
  { word: 'pearly',          at: 4000,  color: '#fbbf24', size: '6.5rem',  pos: '50% 55%'  },
  { word: 'whites',          at: 4600,  color: '#ffffff', size: '7rem',    pos: '70% 38%'  },
  { word: 'shining',         at: 5100,  color: '#fcd34d', size: '5.5rem',  pos: '30% 65%'  },
  { word: 'bright! ✨',      at: 5700,  color: '#fca5a5', size: '7.5rem',  pos: '55% 72%'  },
  { word: '🦷',              at: 6400,  color: '#ffffff', size: '5rem',    pos: '12% 20%'  },
  { word: 'Floss!',          at: 6700,  color: '#fbbf24', size: '8rem',    pos: '45% 28%'  },
  { word: 'Every',           at: 7200,  color: '#ffffff', size: '4.5rem',  pos: '75% 55%'  },
  { word: 'tooth.',          at: 7650,  color: '#fca5a5', size: '7rem',    pos: '25% 70%'  },
  { word: "Every.",          at: 8100,  color: '#fbbf24', size: '7rem',    pos: '65% 68%'  },
  { word: 'Single.',         at: 8550,  color: '#ffffff', size: '7.5rem',  pos: '50% 50%'  },
  { word: '😂',              at: 9000,  color: '#fcd34d', size: '5rem',    pos: '80% 30%'  },
  { word: 'A healthy',       at: 9300,  color: '#ffffff', size: '4.5rem',  pos: '20% 45%'  },
  { word: 'smile!',          at: 9800,  color: '#fbbf24', size: '8rem',    pos: '55% 38%'  },
  { word: 'Believe',         at: 10400, color: '#fca5a5', size: '5.5rem',  pos: '30% 62%'  },
  { word: 'it.',             at: 10900, color: '#ffffff', size: '7rem',    pos: '70% 65%'  },
  { word: '🎉',              at: 11500, color: '#fbbf24', size: '5rem',    pos: '45% 20%'  },
  { word: 'Come to',         at: 11900, color: '#ffffff', size: '4.5rem',  pos: '20% 30%'  },
  { word: 'HUNTSVILLE,',     at: 12400, color: '#fca5a5', size: '5.5rem',  pos: '50% 48%'  },
  { word: 'TX! 🤠',          at: 13000, color: '#fbbf24', size: '7.5rem',  pos: '55% 68%'  },
  { word: 'Family',          at: 13700, color: '#ffffff', size: '6.5rem',  pos: '25% 55%'  },
  { word: 'Dentistry',       at: 14200, color: '#fbbf24', size: '5.5rem',  pos: '65% 40%'  },
  { word: 'has ALL',         at: 14700, color: '#fca5a5', size: '5.5rem',  pos: '40% 30%'  },
  { word: 'the tricks!',     at: 15200, color: '#ffffff', size: '6rem',    pos: '60% 60%'  },
  { word: '🏆',              at: 15800, color: '#fbbf24', size: '5rem',    pos: '50% 42%'  },
  { word: 'See you',         at: 16200, color: '#ffffff', size: '4.5rem',  pos: '30% 35%'  },
  { word: 'soon! 👋',        at: 16600, color: '#fbbf24', size: '6rem',    pos: '60% 55%'  },
];

// ── Lyric caption lines ────────────────────────────────────────
const LINES = [
  { text: '🎵 Brush in the morning, brush at night,',   at: 400   },
  { text: 'Keep those pearly whites shining bright! ✨', at: 3400  },
  { text: "Floss between every tooth you've got,",       at: 6500  },
  { text: 'A healthy smile — believe it or not! 😄',     at: 9200  },
  { text: '🦷 Come on down to Huntsville, TX!',          at: 11800 },
  { text: 'Family Dentistry has all the tricks!',         at: 13600 },
  { text: 'Implants, cleanings, whitening too —',         at: 15000 },
  { text: 'We care for the whole family crew! 🎉',        at: 16100 },
];

// ── Synthesizer notes ──────────────────────────────────────────
const NOTES: { f: number; d: number; t: number; type?: OscillatorType }[] = [
  // ♪ Intro riff — C E G C
  { f:523, d:0.35, t:0.0 }, { f:659, d:0.35, t:0.4 },
  { f:784, d:0.35, t:0.8 }, { f:1047,d:0.5,  t:1.2 },
  { f:784, d:0.25, t:1.75}, { f:698, d:0.25, t:2.05},
  { f:659, d:0.5,  t:2.35},
  // ♪ Verse 1 — Brush in the morning
  { f:523, d:0.3,  t:3.0 }, { f:587, d:0.3,  t:3.35},
  { f:659, d:0.3,  t:3.7 }, { f:784, d:0.5,  t:4.05},
  { f:698, d:0.3,  t:4.65}, { f:659, d:0.3,  t:5.0 },
  { f:523, d:0.6,  t:5.35},
  // ♪ Verse 2 — Keep those pearly whites
  { f:659, d:0.3,  t:6.2 }, { f:698, d:0.3,  t:6.55},
  { f:784, d:0.3,  t:6.9 }, { f:880, d:0.5,  t:7.25},
  { f:784, d:0.3,  t:7.85}, { f:698, d:0.3,  t:8.2 },
  { f:659, d:0.6,  t:8.55},
  // ♪ Chorus — big!
  { f:1047,d:0.4,  t:9.4 }, { f:988, d:0.3,  t:9.85},
  { f:880, d:0.3,  t:10.2}, { f:784, d:0.5,  t:10.55},
  { f:880, d:0.3,  t:11.1}, { f:988, d:0.3,  t:11.45},
  { f:1047,d:0.6,  t:11.8},
  // ♪ Bridge — Huntsville!
  { f:523, d:0.25, t:12.5}, { f:659, d:0.25, t:12.8},
  { f:784, d:0.25, t:13.1}, { f:1047,d:0.25, t:13.4},
  { f:1175,d:0.5,  t:13.7}, { f:1047,d:0.3,  t:14.25},
  { f:880, d:0.3,  t:14.6}, { f:784, d:0.6,  t:14.95},
  // ♪ Outro fill
  { f:659, d:0.25, t:15.75}, { f:784, d:0.25, t:16.1},
  { f:880, d:0.25, t:16.45}, { f:1047,d:0.25, t:16.8},
  // ♪ Final chord — TADA
  { f:523, d:0.8, t:17.1 }, { f:659, d:0.8, t:17.1 },
  { f:784, d:0.8, t:17.1 }, { f:1047,d:0.8, t:17.1 },
  // ♪ Percussion (triangle — high crisp taps)
  { f:2093,d:0.08, t:0.0,  type:'triangle'},
  { f:2093,d:0.08, t:0.8,  type:'triangle'},
  { f:2093,d:0.08, t:1.6,  type:'triangle'},
  { f:2637,d:0.08, t:3.0,  type:'triangle'},
  { f:2637,d:0.08, t:3.8,  type:'triangle'},
  { f:2637,d:0.08, t:4.6,  type:'triangle'},
  { f:2093,d:0.08, t:6.2,  type:'triangle'},
  { f:2637,d:0.1,  t:9.4,  type:'triangle'},
  { f:3136,d:0.15, t:11.8, type:'triangle'},
  { f:3136,d:0.1,  t:13.4, type:'triangle'},
  { f:4186,d:0.3,  t:17.1, type:'triangle'},
];

const TOTAL_MS = 18200; // song duration

function synthesize(ctx: AudioContext, vol: number): () => void {
  const master = ctx.createGain();
  master.gain.value = vol;
  master.connect(ctx.destination);
  const oscs: OscillatorNode[] = [];
  NOTES.forEach(({ f, d, t, type = 'sine' }) => {
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = f;
    gain.gain.setValueAtTime(0, ctx.currentTime + t);
    gain.gain.linearRampToValueAtTime(type === 'triangle' ? 0.25 : 0.5, ctx.currentTime + t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + d);
    osc.connect(gain);
    gain.connect(master);
    osc.start(ctx.currentTime + t);
    osc.stop(ctx.currentTime + t + d + 0.05);
    oscs.push(osc);
  });
  return () => oscs.forEach(o => { try { o.stop(0); } catch { /* ended */ } });
}

// ── Floating word component ────────────────────────────────────
interface FloatingWordProps {
  word: string;
  color: string;
  size:  string;
  pos:   string; // "left% top%"
}
function FloatingWord({ word, color, size, pos }: FloatingWordProps) {
  const [x, y] = pos.split(' ');
  return (
    <span
      className="absolute font-fredoka font-bold pointer-events-none select-none leading-none
                 animate-word-pop"
      style={{
        left:       x,
        top:        y,
        color,
        fontSize:   size,
        textShadow: `0 0 24px ${color}88, 0 0 48px ${color}44, 2px 2px 0 #000`,
        transform:  'translate(-50%, -50%)',
      }}>
      {word}
    </span>
  );
}

// ── Main component ─────────────────────────────────────────────
interface IntroScreenProps {
  onEnter: () => void;
}

type Stage = 'waiting' | 'playing' | 'done';

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  const [stage,       setStage]       = useState<Stage>('waiting');
  const [muted,       setMuted]       = useState(false);
  const [progress,    setProgress]    = useState(0);
  const [currentLine, setCurrentLine] = useState(-1);
  const [activeWords, setActiveWords] = useState<number[]>([]);
  const [exiting,     setExiting]     = useState(false);

  const ctxRef    = useRef<AudioContext | null>(null);
  const stopRef   = useRef<(() => void) | null>(null);
  const timersRef = useRef<number[]>([]);
  const rafRef    = useRef<number>(0);
  const startRef  = useRef<number>(0);

  const clearAll = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    cancelAnimationFrame(rafRef.current);
  };

  const startSong = useCallback(() => {
    if (stage === 'playing') return;
    setStage('playing');

    // Boot AudioContext
    if (!ctxRef.current || ctxRef.current.state === 'closed') {
      ctxRef.current = new (
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      )();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    startRef.current = performance.now();

    // ── Schedule floating words ──────────────────────────────
    WORDS.forEach((w, i) => {
      const showId = window.setTimeout(() => {
        setActiveWords(prev => [...prev, i]);
        const hideId = window.setTimeout(
          () => setActiveWords(prev => prev.filter(x => x !== i)),
          2000
        );
        timersRef.current.push(hideId);
      }, w.at);
      timersRef.current.push(showId);
    });

    // ── Schedule lyric captions ──────────────────────────────
    LINES.forEach((l, i) => {
      const id = window.setTimeout(() => setCurrentLine(i), l.at);
      timersRef.current.push(id);
    });

    // ── Progress bar rAF ─────────────────────────────────────
    const tick = () => {
      const elapsed = performance.now() - startRef.current;
      setProgress(Math.min((elapsed / TOTAL_MS) * 100, 100));
      if (elapsed < TOTAL_MS) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    // ── Song end → show "View Site" ──────────────────────────
    const endId = window.setTimeout(() => {
      setStage('done');
      setActiveWords([]);
      setCurrentLine(-1);
      setProgress(100);
    }, TOTAL_MS);
    timersRef.current.push(endId);

    // ── Synthesize audio ─────────────────────────────────────
    stopRef.current = synthesize(ctx, muted ? 0 : 0.45);
  }, [stage, muted]);

  // Skip
  const skip = () => {
    clearAll();
    stopRef.current?.();
    setStage('done');
    setActiveWords([]);
    setCurrentLine(-1);
    setProgress(100);
  };

  // Enter site
  const enter = () => {
    setExiting(true);
    setTimeout(() => {
      stopRef.current?.();
      ctxRef.current?.close();
      onEnter();
    }, 700);
  };

  useEffect(() => () => { clearAll(); stopRef.current?.(); ctxRef.current?.close(); }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden
                  transition-opacity duration-700 ${exiting ? 'opacity-0' : 'opacity-100'}`}
      style={{ background: 'radial-gradient(ellipse at 60% 40%, #3d0010 0%, #1a0000 35%, #0a0005 70%, #000000 100%)' }}
      aria-label="Welcome intro">

      {/* ── Animated background grain ── */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
                   backgroundSize: '200px 200px' }} />

      {/* ── Pulsing glow rings ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[600px] h-[600px] rounded-full border border-crimson-700/10
                        animate-ping" style={{ animationDuration: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[400px] h-[400px] rounded-full border border-gold-500/8
                        animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[800px] h-[800px] rounded-full border border-crimson-900/5
                        animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }} />
      </div>

      {/* ── Floating background emojis ── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {['🦷','✨','🎵','⭐','💫','🎶','🦷','✨','🎵','⭐'].map((e, i) => (
          <span key={i} className="absolute text-3xl"
            style={{
              left:            `${(i * 11 + 3) % 95}%`,
              top:             `${(i * 17 + 5) % 90}%`,
              opacity:         0.04 + (i % 3) * 0.015,
              animation:       `float ${5 + i}s ease-in-out infinite`,
              animationDelay:  `${i * 0.7}s`,
            }}>
            {e}
          </span>
        ))}
      </div>

      {/* ── Progress bar (top) ── */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
        <div className="h-full transition-none"
          style={{
            width:      `${progress}%`,
            background: 'linear-gradient(90deg, #c0111f, #f59e0b)',
          }} />
      </div>

      {/* ── Skip button ── */}
      {stage === 'playing' && (
        <button onClick={skip}
          className="absolute top-5 right-5 flex items-center gap-1.5
                     text-white/40 hover:text-white/80 text-xs font-nunito
                     transition-colors bg-white/5 hover:bg-white/10 px-3 py-2 rounded-full"
          aria-label="Skip intro">
          Skip <SkipForward size={13} />
        </button>
      )}

      {/* ── Mute button ── */}
      {stage !== 'waiting' && (
        <button onClick={() => setMuted(m => !m)}
          className="absolute top-5 left-5 text-white/40 hover:text-white/80 transition-colors
                     bg-white/5 hover:bg-white/10 p-2 rounded-full"
          aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      )}

      {/* ══════════════════════════════════════════════════════
          STAGE: WAITING — tap to start
         ══════════════════════════════════════════════════════ */}
      {stage === 'waiting' && (
        <div className="text-center px-6 z-10">
          {/* Spinning tooth */}
          <div className="text-8xl mb-6 select-none animate-bounce-soft">🦷</div>

          <h1 className="font-fredoka text-white leading-tight mb-3"
              style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}>
            Welcome to<br />
            <span style={{ color: '#fbbf24' }}>Family Dentistry</span><br />
            of Huntsville
          </h1>
          <p className="text-white/40 font-nunito text-sm mb-10">
            Huntsville, TX · Quality Care for the Whole Family
          </p>

          {/* BIG play button */}
          <button onClick={startSong}
            className="group relative mx-auto flex items-center justify-center
                       w-28 h-28 rounded-full mb-6
                       transition-all duration-300 hover:scale-110 active:scale-95"
            style={{
              background:   'linear-gradient(135deg, #c0111f, #e53e3e)',
              boxShadow:    '0 0 0 0 rgba(192,17,31,0.5)',
              animation:    'pulse-ring 2s ease-out infinite',
            }}
            aria-label="Play intro jingle">
            <Play size={40} className="text-white ml-2" />

            {/* Outer ring */}
            <span className="absolute inset-0 rounded-full border-2 border-crimson-500/40
                             animate-ping" style={{ animationDuration: '1.5s' }} />
          </button>

          <p className="text-white/30 text-xs font-nunito">
            🎵 Press play to hear our official jingle before entering
          </p>

          {/* Skip straight in */}
          <button onClick={enter}
            className="mt-6 text-white/25 hover:text-white/50 text-xs font-nunito
                       underline underline-offset-2 transition-colors">
            Skip intro →
          </button>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          STAGE: PLAYING — karaoke experience
         ══════════════════════════════════════════════════════ */}
      {stage === 'playing' && (
        <>
          {/* Floating words */}
          {activeWords.map(idx => {
            const w = WORDS[idx];
            return <FloatingWord key={`${idx}-${w.at}`} word={w.word} color={w.color} size={w.size} pos={w.pos} />;
          })}

          {/* Center spinning tooth (always visible during song) */}
          <div className="relative z-10 text-center pointer-events-none select-none">
            <div className="text-7xl animate-spin-slow" style={{ filter: 'drop-shadow(0 0 20px #fbbf24)' }}>
              🦷
            </div>
            <p className="font-fredoka text-white/30 text-sm mt-2 tracking-widest uppercase">
              Now Playing
            </p>
          </div>

          {/* Bottom lyric caption */}
          <div className="absolute bottom-16 left-4 right-4 text-center pointer-events-none z-20">
            {currentLine >= 0 && (
              <div className="inline-block max-w-2xl">
                <p className="font-fredoka text-white leading-tight animate-word-pop"
                  style={{
                    fontSize:   'clamp(1.4rem, 4vw, 2.8rem)',
                    textShadow: '2px 2px 0 #000, 0 0 30px rgba(251,191,36,0.3)',
                  }}>
                  {LINES[currentLine]?.text}
                </p>
              </div>
            )}
          </div>

          {/* Mini progress info */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-none"
                style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#c0111f,#f59e0b)' }} />
            </div>
            <span className="text-white/30 text-xs font-nunito">
              {Math.round((progress / 100) * (TOTAL_MS / 1000))}s / {Math.round(TOTAL_MS / 1000)}s
            </span>
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════════════════
          STAGE: DONE — VIEW SITE button
         ══════════════════════════════════════════════════════ */}
      {stage === 'done' && (
        <div className="text-center px-6 z-10 animate-fade-up">
          {/* Celebration */}
          <div className="text-6xl mb-5 select-none">🎉</div>

          <h2 className="font-fredoka text-white mb-2"
              style={{ fontSize: 'clamp(1.8rem, 5vw, 3.5rem)' }}>
            Thanks for listening!
          </h2>
          <p className="text-white/40 font-nunito text-sm mb-10 max-w-sm mx-auto">
            Now let's get that smile shining. ✨<br />
            Your dental team is ready for you.
          </p>

          {/* THE VIEW SITE BUTTON */}
          <button onClick={enter}
            className="group relative inline-flex items-center gap-4 font-fredoka font-bold
                       text-white text-xl sm:text-2xl px-12 py-5
                       transition-all duration-300 hover:scale-105 active:scale-95
                       animate-pulse-btn"
            style={{
              background:  'linear-gradient(135deg, #c0111f 0%, #e53e3e 50%, #c0111f 100%)',
              backgroundSize: '200% auto',
              boxShadow:   '0 0 40px rgba(192,17,31,0.5), 6px 6px 0px #fbbf24',
              animation:   'gradient-shift 2s linear infinite, pulse-glow 1.5s ease-in-out infinite',
            }}
            aria-label="Enter website">
            <span>View Our Site</span>
            <ChevronRight size={28} className="group-hover:translate-x-2 transition-transform duration-300" />

            {/* Shimmer overlay */}
            <span className="absolute inset-0 overflow-hidden">
              <span className="absolute inset-0 opacity-20"
                style={{
                  background:     'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                  backgroundSize: '200% 100%',
                  animation:      'shimmer 1.8s linear infinite',
                }} />
            </span>
          </button>

          <p className="mt-5 text-white/20 text-xs font-nunito">
            Family Dentistry of Huntsville · Huntsville, TX
          </p>
        </div>
      )}

      {/* ── Keyframe styles injected ── */}
      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-18px); }
        }
        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(192,17,31,0.5); }
          70%  { box-shadow: 0 0 0 20px rgba(192,17,31,0); }
          100% { box-shadow: 0 0 0 0 rgba(192,17,31,0); }
        }
        @keyframes gradient-shift {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse-glow {
          0%,100% { box-shadow: 0 0 40px rgba(192,17,31,0.5), 6px 6px 0px #fbbf24; }
          50%     { box-shadow: 0 0 70px rgba(192,17,31,0.8), 6px 6px 0px #f59e0b; }
        }
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
        @keyframes word-pop {
          0%   { opacity:0; transform: translate(-50%,-50%) scale(0.5) rotate(-5deg); }
          40%  { opacity:1; transform: translate(-50%,-50%) scale(1.1) rotate(2deg); }
          100% { opacity:1; transform: translate(-50%,-50%) scale(1) rotate(0deg); }
        }
        .animate-word-pop {
          animation: word-pop 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards;
        }
        @keyframes bounceSoft {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-12px); }
        }
        .animate-bounce-soft { animation: bounceSoft 1.6s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
