import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

// ─────────────────────────────────────────────────────────────
// 🎵 THE FAMILY DENTISTRY JINGLE
// Written in-house — a playful, rhyming singalong about
// keeping your teeth healthy. Uses the Web Audio API to
// synthesize simple piano-style tones — no external file needed.
// ─────────────────────────────────────────────────────────────

const LYRICS = [
  { line: '🎵 Brush in the morning, brush at night,',    beat: 0    },
  { line: "Keep those pearly whites shining bright!",    beat: 1800 },
  { line: "Floss between every tooth you've got,",      beat: 3600 },
  { line: "A healthy smile — believe it or not!",       beat: 5400 },
  { line: '🦷 Come on down to Huntsville, TX,',          beat: 7200 },
  { line: "Family Dentistry has all the tricks!",       beat: 9000 },
  { line: 'Implants, cleanings, whitening too —',       beat: 10800 },
  { line: 'We take care of the whole family crew! 🎉',   beat: 12600 },
  { line: '(We promise we\'re better than your floss.)', beat: 14400 },
];

// ── Melodic note sequence (frequency in Hz) ──
// A simple 8-bar happy tune in C major
const NOTES: { freq: number; duration: number; delay: number }[] = [
  // Bar 1: C D E F
  { freq: 523.25, duration: 0.4, delay: 0.0  },
  { freq: 587.33, duration: 0.4, delay: 0.45 },
  { freq: 659.25, duration: 0.4, delay: 0.9  },
  { freq: 698.46, duration: 0.4, delay: 1.35 },
  // Bar 2: G G A G
  { freq: 783.99, duration: 0.4, delay: 1.8  },
  { freq: 783.99, duration: 0.3, delay: 2.25 },
  { freq: 880.00, duration: 0.4, delay: 2.6  },
  { freq: 783.99, duration: 0.6, delay: 3.05 },
  // Bar 3: E E F E D C
  { freq: 659.25, duration: 0.3, delay: 3.75 },
  { freq: 659.25, duration: 0.3, delay: 4.1  },
  { freq: 698.46, duration: 0.3, delay: 4.45 },
  { freq: 659.25, duration: 0.3, delay: 4.8  },
  { freq: 587.33, duration: 0.3, delay: 5.15 },
  { freq: 523.25, duration: 0.6, delay: 5.5  },
  // Bar 4: D E F G A
  { freq: 587.33, duration: 0.3, delay: 6.2  },
  { freq: 659.25, duration: 0.3, delay: 6.55 },
  { freq: 698.46, duration: 0.3, delay: 6.9  },
  { freq: 783.99, duration: 0.3, delay: 7.25 },
  { freq: 880.00, duration: 0.6, delay: 7.6  },
  // Bar 5: G F E D
  { freq: 783.99, duration: 0.4, delay: 8.3  },
  { freq: 698.46, duration: 0.4, delay: 8.75 },
  { freq: 659.25, duration: 0.4, delay: 9.2  },
  { freq: 587.33, duration: 0.4, delay: 9.65 },
  // Bar 6: C D E G (high)
  { freq: 523.25, duration: 0.3, delay: 10.1 },
  { freq: 587.33, duration: 0.3, delay: 10.45},
  { freq: 659.25, duration: 0.3, delay: 10.8 },
  { freq: 783.99, duration: 0.6, delay: 11.15},
  // Bar 7: A G F E
  { freq: 880.00, duration: 0.4, delay: 11.85},
  { freq: 783.99, duration: 0.4, delay: 12.3 },
  { freq: 698.46, duration: 0.4, delay: 12.75},
  { freq: 659.25, duration: 0.4, delay: 13.2 },
  // Bar 8 final: C E G C (high) — tada!
  { freq: 523.25, duration: 0.3, delay: 13.65},
  { freq: 659.25, duration: 0.3, delay: 14.0 },
  { freq: 783.99, duration: 0.3, delay: 14.35},
  { freq: 1046.50,duration: 0.8, delay: 14.7 },
];

function playJingle(ctx: AudioContext, volume: number): () => void {
  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(volume, ctx.currentTime);
  gainNode.connect(ctx.destination);

  const oscillators: OscillatorNode[] = [];

  NOTES.forEach(({ freq, duration, delay }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Soft attack + decay envelope for piano-like sound
    gain.gain.setValueAtTime(0, ctx.currentTime + delay);
    gain.gain.linearRampToValueAtTime(0.6, ctx.currentTime + delay + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(gainNode);

    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.05);
    oscillators.push(osc);
  });

  // Return stop function
  return () => {
    oscillators.forEach(o => { try { o.stop(); } catch { /* already stopped */ } });
  };
}

export default function DentalJingle() {
  const [playing, setPlaying]       = useState(false);
  const [muted, setMuted]           = useState(false);
  const [currentLine, setCurrentLine] = useState(-1);
  const [progress, setProgress]     = useState(0);
  const [expanded, setExpanded]     = useState(false);
  const [hasPlayed, setHasPlayed]   = useState(false);

  const ctxRef    = useRef<AudioContext | null>(null);
  const stopRef   = useRef<(() => void) | null>(null);
  const timerRefs = useRef<number[]>([]);
  const startRef  = useRef<number>(0);
  const rafRef    = useRef<number>(0);

  const TOTAL_MS = 16000;

  const clearAllTimers = () => {
    timerRefs.current.forEach(clearTimeout);
    timerRefs.current = [];
    cancelAnimationFrame(rafRef.current);
  };

  const stop = () => {
    clearAllTimers();
    stopRef.current?.();
    setPlaying(false);
    setCurrentLine(-1);
    setProgress(0);
  };

  const play = () => {
    if (playing) { stop(); return; }

    if (!ctxRef.current || ctxRef.current.state === 'closed') {
      ctxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    setPlaying(true);
    setHasPlayed(true);
    setExpanded(true);
    startRef.current = performance.now();

    // Schedule lyric highlights
    LYRICS.forEach((lyric, i) => {
      const id = window.setTimeout(() => setCurrentLine(i), lyric.beat);
      timerRefs.current.push(id);
    });

    // End timer
    const endId = window.setTimeout(() => {
      setPlaying(false);
      setCurrentLine(-1);
      setProgress(0);
    }, TOTAL_MS);
    timerRefs.current.push(endId);

    // Progress animation
    const animate = () => {
      const elapsed = performance.now() - startRef.current;
      setProgress(Math.min((elapsed / TOTAL_MS) * 100, 100));
      if (elapsed < TOTAL_MS) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    // Play audio
    stopRef.current = playJingle(ctx, muted ? 0 : 0.4);
  };

  useEffect(() => () => { stop(); ctxRef.current?.close(); }, []);

  return (
    <section className="bg-gradient-to-br from-crimson-50 via-gold-50 to-cream py-16 overflow-hidden relative">
      {/* Floating notes decoration */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {['🎵','🎶','🎸','🦷','✨','🎵','🎶','⭐','🎵'].map((note, i) => (
          <span key={i} className="absolute text-2xl animate-float opacity-10"
            style={{ left: `${10 + i * 10}%`, top: `${10 + (i % 3) * 25}%`, animationDelay: `${i * 0.4}s`, animationDuration: `${4 + i * 0.5}s` }}>
            {note}
          </span>
        ))}
      </div>

      <div className="wrap relative z-10">
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-crimson-700 text-white text-xs font-black px-4 py-2 rounded-full mb-4 uppercase tracking-widest">
              <Music size={13} /> Something Fun
            </div>
            <h2 className="font-fredoka text-4xl sm:text-5xl text-ink mb-2">
              The Official{' '}
              <span className="text-crimson-700">FDH Jingle</span> 🎵
            </h2>
            <p className="text-gray-500 text-sm font-nunito leading-relaxed">
              Yes, we wrote a song. No, we're not sorry about it.<br />
              Hit play — your teeth will thank you. 😄
            </p>
          </div>

          {/* Player card */}
          <div className="bg-white shadow-[6px_6px_0px_#c0111f] border-2 border-ink overflow-hidden">

            {/* Album art header */}
            <div className="bg-gradient-to-r from-crimson-700 to-gold-500 p-6 flex items-center gap-5">
              <div className={`w-16 h-16 bg-white flex items-center justify-center text-3xl shadow-inner flex-shrink-0 ${playing ? 'animate-spin-slow' : ''}`}>
                🦷
              </div>
              <div>
                <h3 className="font-fredoka text-white text-xl leading-tight">Brush, Floss, Smile!</h3>
                <p className="text-white/70 text-xs font-nunito mt-0.5">Family Dentistry of Huntsville</p>
                <p className="text-white/50 text-[11px] font-nunito mt-0.5">Track 1 of 1 • Dental Pop • Huntsville, TX</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <button onClick={() => setMuted(!muted)}
                  className="text-white/60 hover:text-white transition-colors p-1" aria-label={muted ? 'Unmute' : 'Mute'}>
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 bg-gray-100">
              <div className="h-full bg-gradient-to-r from-crimson-700 to-gold-500 transition-all duration-100"
                style={{ width: `${progress}%` }} />
            </div>

            {/* Controls */}
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-fredoka text-ink text-base">
                  {playing ? '♪ Now Playing...' : hasPlayed ? '♪ Play Again' : '♪ Press Play!'}
                </p>
                <p className="text-gray-400 text-xs font-nunito mt-0.5">
                  {playing ? 'Your dental jam is loading...' : 'The world\'s only dental pop banger 🏆'}
                </p>
              </div>
              <button onClick={play}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 shadow-[3px_3px_0px_#1a1a1a] hover:shadow-[1px_1px_0px_#1a1a1a] hover:translate-x-[2px] hover:translate-y-[2px] ${
                  playing ? 'bg-gold-500' : 'bg-crimson-700'
                }`}
                aria-label={playing ? 'Pause jingle' : 'Play jingle'}>
                {playing ? <Pause size={22} className="text-white" /> : <Play size={22} className="text-white ml-1" />}
              </button>
            </div>

            {/* Lyrics display */}
            {expanded && (
              <div className="border-t-2 border-dashed border-gray-100 p-5">
                <p className="sans-label text-gray-400 mb-4">Lyrics</p>
                <div className="space-y-2">
                  {LYRICS.map((lyric, i) => (
                    <p key={i}
                      className={`font-nunito text-sm leading-relaxed transition-all duration-300 ${
                        currentLine === i
                          ? 'text-crimson-700 font-black text-base translate-x-2'
                          : currentLine > i
                          ? 'text-gray-400 line-through'
                          : 'text-gray-500'
                      }`}>
                      {lyric.line}
                    </p>
                  ))}
                </div>

                {/* Fun footnote */}
                <div className="mt-5 p-3 bg-gold-50 border border-gold-200 text-xs text-gold-800 font-nunito rounded-sm">
                  🎤 <strong>Fun fact:</strong> This song was written by our website and is 100% performed by math.
                  No actual musicians were harmed. The dental advice, however, is completely real.
                </div>
              </div>
            )}

            {/* Toggle lyrics */}
            {!expanded && hasPlayed && (
              <div className="border-t border-gray-100 p-3 text-center">
                <button onClick={() => setExpanded(true)}
                  className="text-xs text-gray-400 hover:text-crimson-700 transition-colors font-nunito">
                  Show lyrics ↓
                </button>
              </div>
            )}
          </div>

          <p className="text-center text-gray-400 text-xs font-nunito mt-4">
            🎵 All dental advice in this song is real. The music is just for fun.
            Please actually brush twice a day — we'll know if you don't. 😉
          </p>
        </div>
      </div>
    </section>
  );
}
