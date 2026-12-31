import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Send,
  RotateCcw,
  PartyPopper,
  Gift,
  Trophy,
  Target,
  Check,
  Trash2,
  Download,
  Share2,
  Copy,
  Menu,
  X,
  ArrowUp,
  Play,
  RefreshCw,
  Zap,
  Heart,
  MessageCircle,
  Star,
  Flame,
  Smile,
  Award,
  Plus,
  CheckCircle2,
  Circle,
  Quote,
  Settings,
  Square,
  Globe,
  Cpu
} from 'lucide-react';

// ============================================================================
// DATA CONSTANTS
// ============================================================================
const MOTIVATIONAL_QUOTES = [
  'New year, new dreams, unstoppable energy! Make 2027 your best chapter.',
  '2027 is your blank canvas — paint it with courage, laughter, and big wins.',
  'Leave the doubts in 2026 and walk into 2027 like a legend!',
  'Small daily steps in 2027 create massive breakthroughs.'
];

const WHEEL_SEGMENTS = [
  { label: 'Dance!', color: '#9333ea', fullText: 'Dance for 20 seconds like nobody is watching! 💃' },
  { label: 'Selfie', color: '#ec4899', fullText: 'Take a super funny selfie right now! 🤳' },
  { label: 'Compliment', color: '#f59e0b', fullText: 'Send a sweet compliment to your best friend! ❤️' },
  { label: 'Memory', color: '#3b82f6', fullText: 'Share your best memory from 2026! ✨' },
  { label: 'Jump!', color: '#10b981', fullText: 'Do 5 energetic jumping jacks! 🏃' },
  { label: 'Promise', color: '#8b5cf6', fullText: 'Make one big promise to yourself for 2027! 🌟' }
];

const JOKES_LIST = [
  {
    setup: 'Teacher: Beta, New Year 2027 mein kya resolution hai?',
    punchline: 'Student: Ma’am, resolution toh 4K rakha hai, bas padhai thodi blur hai! 😂'
  },
  {
    setup: 'Mummy: Subah 6 baje uth ke gym jayega na 1st Jan se?',
    punchline: 'Beta: Haan Mummy, bas alarm ne bhi 2027 mein chutti le li hai! 🤣'
  },
  {
    setup: 'Dost: Bhai, 2027 mein main bilkul badal jaunga!',
    punchline: 'Main: Haan bhai, pichle 5 saal se tere Wi-Fi ka password bhi nahi badla! 😆'
  },
  {
    setup: 'Why did the calendar go to the party on Dec 31?',
    punchline: 'Because it wanted to have a date for 2027! 😂🎉'
  }
];

const SURPRISES_LIST = [
  { icon: '🌟', type: '2027 Prediction', text: 'Something awesome you worked hard for is finally going to click in 2027!' },
  { icon: '🚀', type: 'Power Boost', text: 'You have 10x more potential than you realize. Go crush your biggest goal!' },
  { icon: '😂', type: 'Funny Fortune', text: 'You will laugh so hard this week that your phone screen will blur.' },
  { icon: '🏆', type: 'Champion Vibes', text: 'This year belongs to you — stay consistent and celebrate every small win!' }
];

const CHALLENGES_LIST = [
  'Call or text someone you appreciate and say Thank You! 📱',
  'Write down 3 things that made you smile in 2026. 😊',
  'Drink a glass of water and stretch for 60 seconds! 💧',
  'Ask Rishab AI to tell you a brand new New Year shayari! 🎤',
  'Take a deep breath and visualize your biggest win of 2027! ✨'
];

const QUIZ_QUESTIONS = [
  {
    question: 'Which year are we welcoming in New Year FunZone?',
    options: ['2025', '2026', '2027', '2030'],
    answer: 2
  },
  {
    question: 'Who is the funny 18-year-old AI host of this celebration?',
    options: ['Rishab Sharma', 'Tony Stark', 'Jarvis', 'RoboBoy'],
    answer: 0
  },
  {
    question: 'What special name does Rishab call Ritesh Kumar Singh?',
    options: ['Boss', 'Papa ji ❤️', 'Captain', 'Guruji'],
    answer: 1
  },
  {
    question: 'What is the best thing to bring into 2027?',
    options: ['Old worries', 'Bad sleep', 'Good vibes & big goals', 'Empty phone battery'],
    answer: 2
  }
];

const INITIAL_WALL_WISHES = [
  {
    id: 1,
    name: 'Rishab Sharma (AI Host)',
    message: 'Happy New Year 2027 everyone! May your code run without bugs and your life be full of joy!',
    time: 'Pinned',
    color: 'from-purple-500/20 to-pink-500/20'
  },
  {
    id: 2,
    name: 'Party Crew',
    message: 'Cheers to health, happiness, and unforgettable memories in 2027! 🎉',
    time: 'Today',
    color: 'from-amber-500/20 to-rose-500/20'
  }
];

// ============================================================================
// COMPONENT: CANVAS FIREWORKS
// ============================================================================
const FireworksCanvas = ({ enabled = true, intensity = 'normal' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = [];
    const colors = ['#facc15', '#ec4899', '#a855f7', '#38bdf8', '#34d399', '#fb7185'];

    const spawnBurst = () => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * (canvas.height * 0.45);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = intensity === 'high' ? 42 : 24;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = Math.random() * 3.5 + 1.5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color,
          size: Math.random() * 2.5 + 1
        });
      }
    };

    let frame = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame += 1;
      const interval = intensity === 'high' ? 35 : 75;
      if (frame % interval === 0) spawnBurst();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.alpha -= 0.015;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    spawnBurst();
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled, intensity]);

  if (!enabled) return null;
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-75"
      aria-hidden="true"
    />
  );
};

// ============================================================================
// HELPER: NORMALIZE NAME & CLEAN TEXT FOR NATURAL TTS VOICE
// ============================================================================
const isRiteshKumarSingh = (text) => {
  if (!text) return false;
  const normalized = text.trim().replace(/\s+/g, ' ').toLowerCase();
  return normalized.includes('ritesh kumar singh');
};

const isHindiText = (text) => /[\u0900-\u097F]/.test(text || '');

/**
 * Strips markdown, emojis, asterisks, hashtags, URLs, and extra symbols
 * so SpeechSynthesis sounds crisp, clean, and human-like.
 */
const cleanTextForTTS = (text) => {
  if (!text) return '';
  return text
    .replace(/```[\s\S]*?```/g, ' code snippet omitted ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_~#>|•]/g, ' ')
    .replace(
      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{200D}\u{FE0F}]/gu,
      ''
    )
    .replace(/\s+/g, ' ')
    .trim();
};

/**
 * Splits long replies into natural sentences/clauses so browsers (especially Chrome)
 * never cut off SpeechSynthesis after 15 seconds.
 */
const splitIntoSentences = (text) => {
  if (!text) return [];
  const raw = text.match(/[^.!?।\n]+[.!?।]?/g) || [text];
  const chunks = [];
  let current = '';
  for (const part of raw) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if ((current + ' ' + trimmed).length <= 160) {
      current = current ? `${current} ${trimmed}` : trimmed;
    } else {
      if (current) chunks.push(current);
      current = trimmed;
    }
  }
  if (current) chunks.push(current);
  return chunks;
};

const extractPossibleName = (text) => {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  // Check common intro patterns in English & Hinglish
  const patterns = [
    /(?:my name is|i am|i'm|this is|call me|mera naam|main hoon|mein hoon)\s+([a-zA-Z\s]{2,40})/i
  ];
  for (const regex of patterns) {
    const match = cleaned.match(regex);
    if (match && match[1]) {
      const candidate = match[1].replace(/[.!?,]+$/, '').trim();
      if (candidate.length >= 2 && candidate.length <= 40) {
        return candidate;
      }
    }
  }
  return null;
};

// ============================================================================
// COMPONENT: FULL-BODY 18-YEAR-OLD ANIMATED AI BOY (RISHAB SHARMA)
// ============================================================================
const RishabAvatar = ({ state = 'idle', isPapaJi = false }) => {
  // states: idle | listening | thinking | talking | happy
  return (
    <div className="relative flex flex-col items-center justify-center select-none w-full">
      {/* Studio Ambient Aura */}
      <div
        className={`absolute top-12 w-72 h-72 rounded-full blur-3xl transition-all duration-500 ${
          state === 'listening'
            ? 'bg-pink-500/40 scale-110 animate-pulse'
            : state === 'talking'
            ? 'bg-amber-400/35 scale-105 animate-pulse'
            : state === 'thinking'
            ? 'bg-blue-500/35 animate-pulse'
            : state === 'happy'
            ? 'bg-emerald-400/30 scale-110'
            : 'bg-purple-600/25'
        }`}
      />

      {/* Audio Visualizer Bars Behind Character when Talking */}
      {state === 'talking' && (
        <div className="absolute top-28 flex items-end gap-1.5 h-24 z-0 opacity-70" aria-hidden="true">
          {[40, 80, 55, 95, 65, 90, 45, 75, 60].map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-purple-500 via-pink-400 to-amber-300 animate-pulse"
              style={{
                height: `${h}%`,
                animationDelay: `${i * 0.08}s`,
                animationDuration: '0.55s'
              }}
            />
          ))}
        </div>
      )}

      {/* Full-Body Character Container */}
      <div
        className={`relative z-10 transition-transform duration-500 ${
          state === 'idle' ? 'animate-float' : ''
        } ${state === 'listening' ? 'scale-[1.03] translate-y-1' : ''} ${
          state === 'happy' ? 'scale-[1.04]' : ''
        }`}
      >
        <svg
          viewBox="0 0 320 500"
          className="w-60 sm:w-64 lg:w-72 h-auto drop-shadow-[0_24px_40px_rgba(168,85,247,0.45)]"
          role="img"
          aria-label="Rishab Sharma full-body 18-year-old animated AI boy"
        >
          <defs>
            <linearGradient id="hoodieGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1535" />
              <stop offset="50%" stopColor="#3b1d6a" />
              <stop offset="100%" stopColor="#140c24" />
            </linearGradient>
            <linearGradient id="hoodieAccent" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9333ea" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0bd93" />
              <stop offset="100%" stopColor="#d89b6d" />
            </linearGradient>
            <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1c162b" />
              <stop offset="100%" stopColor="#090710" />
            </linearGradient>
            <linearGradient id="joggerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1f2438" />
              <stop offset="100%" stopColor="#0e101c" />
            </linearGradient>
            <linearGradient id="platformGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9333ea" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
            <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(168,85,247,0.55)" />
              <stop offset="60%" stopColor="rgba(236,72,153,0.2)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>

          {/* Glowing Futuristic Studio Floor Platform */}
          <ellipse cx="160" cy="466" rx="115" ry="22" fill="url(#floorGlow)" />
          <ellipse
            cx="160"
            cy="466"
            rx="92"
            ry="15"
            fill="rgba(10,5,20,0.85)"
            stroke="url(#platformGrad)"
            strokeWidth="2.5"
          />
          <ellipse cx="160" cy="466" rx="68" ry="9" fill="none" stroke="rgba(250,204,21,0.35)" strokeWidth="1" />

          {/* Listening Mic Wave Rings Around Head */}
          {state === 'listening' && (
            <g className="animate-pulse">
              <circle cx="160" cy="96" r="66" fill="none" stroke="#ec4899" strokeWidth="2" opacity="0.55" />
              <circle cx="160" cy="96" r="78" fill="none" stroke="#a855f7" strokeWidth="1.5" opacity="0.35" />
            </g>
          )}

          {/* Thinking Floating Sparkles */}
          {state === 'thinking' && (
            <g className="animate-bounce">
              <circle cx="222" cy="52" r="4" fill="#38bdf8" opacity="0.9" />
              <circle cx="236" cy="36" r="6" fill="#a855f7" opacity="0.8" />
              <circle cx="250" cy="24" r="3" fill="#facc15" opacity="0.9" />
            </g>
          )}

          {/* ================= LEGS (DARK CARGO JOGGERS) ================= */}
          {/* Left Leg */}
          <path
            d="M124 295 L156 295 L150 422 L120 422 Z"
            fill="url(#joggerGrad)"
            stroke="#312e81"
            strokeWidth="1.5"
          />
          {/* Left Cargo Pocket */}
          <rect x="116" y="340" width="14" height="30" rx="4" fill="#171b2b" stroke="#6366f1" strokeWidth="1" />
          {/* Left Cuff */}
          <rect x="120" y="416" width="30" height="8" rx="3" fill="#090a12" />

          {/* Right Leg */}
          <path
            d="M164 295 L196 295 L200 422 L170 422 Z"
            fill="url(#joggerGrad)"
            stroke="#312e81"
            strokeWidth="1.5"
          />
          {/* Right Cargo Pocket */}
          <rect x="190" y="340" width="14" height="30" rx="4" fill="#171b2b" stroke="#6366f1" strokeWidth="1" />
          {/* Right Cuff */}
          <rect x="170" y="416" width="30" height="8" rx="3" fill="#090a12" />

          {/* ================= CHUNKY SNEAKERS ================= */}
          {/* Left Sneaker */}
          <g>
            <path
              d="M112 424 L152 424 L154 446 C154 452, 148 456, 138 456 L104 456 C96 456, 94 448, 98 442 Z"
              fill="#f8fafc"
              stroke="#1e1b2e"
              strokeWidth="1.5"
            />
            <path d="M96 447 L153 447 L153 455 L98 455 Z" fill="#a855f7" />
            <path d="M108 438 L142 438" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Right Sneaker */}
          <g>
            <path
              d="M168 424 L208 424 L222 442 C226 448, 224 456, 216 456 L182 456 C172 456, 166 452, 166 446 Z"
              fill="#f8fafc"
              stroke="#1e1b2e"
              strokeWidth="1.5"
            />
            <path d="M167 447 L224 447 L222 455 L167 455 Z" fill="#ec4899" />
            <path d="M178 438 L212 438" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* ================= TORSO (OVERSIZED STREETWEAR HOODIE) ================= */}
          <path
            d="M104 176 C112 162, 208 162, 216 176 L222 298 C222 306, 212 312, 160 312 C108 312, 98 306, 98 298 Z"
            fill="url(#hoodieGrad)"
            stroke="url(#hoodieAccent)"
            strokeWidth="2.5"
          />
          {/* Hoodie Ribbed Hem */}
          <path
            d="M100 292 L220 292 L218 306 C214 311, 106 311, 102 306 Z"
            fill="#120a21"
          />
          {/* Kangaroo Pocket */}
          <path
            d="M126 244 L194 244 L202 280 L118 280 Z"
            fill="#160d29"
            stroke="rgba(168,85,247,0.45)"
            strokeWidth="1.5"
          />
          {/* Hoodie Hood Collar */}
          <path
            d="M126 164 C138 192, 182 192, 194 164"
            fill="none"
            stroke="#7c3aed"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Glowing Neon Drawstrings */}
          <path d="M142 182 L140 226" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M178 182 L180 226" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="140" cy="228" r="3.5" fill="#facc15" />
          <circle cx="180" cy="228" r="3.5" fill="#facc15" />
          {/* Chest Streetwear Badge */}
          <rect x="135" y="204" width="50" height="22" rx="6" fill="rgba(0,0,0,0.45)" stroke="#facc15" strokeWidth="1.2" />
          <text
            x="160"
            y="219"
            textAnchor="middle"
            fill="#fde047"
            fontSize="11"
            fontWeight="bold"
            fontFamily="sans-serif"
            letterSpacing="1"
          >
            2027
          </text>

          {/* ================= ARMS & HANDS (ANIMATED PER STATE) ================= */}
          {/* Left Arm */}
          <g
            style={{
              transformOrigin: '108px 186px',
              transform:
                state === 'happy'
                  ? 'rotate(-42deg)'
                  : state === 'talking'
                  ? 'rotate(-18deg)'
                  : 'rotate(0deg)',
              transition: 'transform 0.35s ease'
            }}
          >
            <path
              d="M108 176 L80 250 L98 258 L120 198 Z"
              fill="url(#hoodieGrad)"
              stroke="#9333ea"
              strokeWidth="1.5"
            />
            <circle cx="88" cy="256" r="10" fill="url(#skinGrad)" />
          </g>

          {/* Right Arm */}
          <g
            style={{
              transformOrigin: '212px 186px',
              transform:
                state === 'happy'
                  ? 'rotate(42deg)'
                  : state === 'thinking'
                  ? 'rotate(-68deg)'
                  : state === 'talking'
                  ? 'rotate(16deg)'
                  : 'rotate(0deg)',
              transition: 'transform 0.35s ease'
            }}
          >
            <path
              d="M212 176 L240 250 L222 258 L200 198 Z"
              fill="url(#hoodieGrad)"
              stroke="#ec4899"
              strokeWidth="1.5"
            />
            <circle cx="232" cy="256" r="10" fill="url(#skinGrad)" />
          </g>

          {/* ================= NECK & HEAD ================= */}
          <rect x="145" y="138" width="30" height="32" rx="10" fill="url(#skinGrad)" />
          {/* Ears */}
          <ellipse cx="111" cy="96" rx="9" ry="14" fill="#d89b6d" />
          <ellipse cx="209" cy="96" rx="9" ry="14" fill="#d89b6d" />
          {/* Face */}
          <rect x="114" y="42" width="92" height="106" rx="44" fill="url(#skinGrad)" />
          {/* Subtle Blush */}
          <ellipse cx="132" cy="108" rx="8" ry="4" fill="#f43f5e" opacity="0.2" />
          <ellipse cx="188" cy="108" rx="8" ry="4" fill="#f43f5e" opacity="0.2" />

          {/* Stylish Messy Dark Hair */}
          <path
            d="M110 88 C106 36, 138 18, 162 20 C192 22, 214 44, 210 88 C202 64, 188 54, 174 52 C158 48, 146 58, 132 54 C120 50, 114 68, 110 88 Z"
            fill="url(#hairGrad)"
          />
          <path
            d="M124 34 C142 12, 176 12, 198 32 C180 34, 158 28, 140 36 Z"
            fill="#2d234a"
          />

          {/* Eyebrows */}
          <path
            d={
              state === 'thinking'
                ? 'M130 78 Q140 72 150 78'
                : state === 'happy'
                ? 'M130 74 Q140 66 150 74'
                : 'M130 76 Q140 71 150 76'
            }
            stroke="#1e1b2e"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={
              state === 'thinking'
                ? 'M170 72 Q180 66 190 72'
                : state === 'happy'
                ? 'M170 74 Q180 66 190 74'
                : 'M170 76 Q180 71 190 76'
            }
            stroke="#1e1b2e"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eyes */}
          {state === 'happy' ? (
            <>
              <path d="M132 92 Q140 84 148 92" stroke="#1e1b2e" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M172 92 Q180 84 188 92" stroke="#1e1b2e" strokeWidth="4" strokeLinecap="round" fill="none" />
            </>
          ) : (
            <>
              <g className="animate-blink">
                <ellipse cx="140" cy="92" rx="7.5" ry="9" fill="#ffffff" />
                <circle cx={state === 'thinking' ? 142 : 140} cy={state === 'thinking' ? 90 : 92} r="4.5" fill="#1e1b2e" />
                <circle cx="142" cy="89" r="1.6" fill="#ffffff" />
              </g>
              <g className="animate-blink">
                <ellipse cx="180" cy="92" rx="7.5" ry="9" fill="#ffffff" />
                <circle cx={state === 'thinking' ? 182 : 180} cy={state === 'thinking' ? 90 : 92} r="4.5" fill="#1e1b2e" />
                <circle cx="182" cy="89" r="1.6" fill="#ffffff" />
              </g>
            </>
          )}

          {/* Nose */}
          <path d="M159 97 Q163 104 157 107" stroke="#c3875b" strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Lip-Sync Mouth */}
          {state === 'talking' ? (
            <ellipse cx="160" cy="123" rx="11" ry="7.5" fill="#991b1b" className="animate-mouth" />
          ) : state === 'happy' ? (
            <path d="M144 118 Q160 138 176 118 Z" fill="#991b1b" />
          ) : state === 'thinking' ? (
            <path d="M152 123 Q160 119 168 124" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" fill="none" />
          ) : state === 'listening' ? (
            <circle cx="160" cy="123" r="5" fill="#991b1b" />
          ) : (
            <path d="M145 118 Q160 131 175 118" stroke="#7c2d12" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          )}

          {/* Crown if talking to Papa ji */}
          {isPapaJi && (
            <g transform="translate(132, 0) scale(0.8)">
              <path d="M10 26 L18 6 L35 18 L52 6 L60 26 Z" fill="#facc15" stroke="#fef08a" strokeWidth="1.5" />
              <circle cx="35" cy="16" r="3" fill="#ec4899" />
            </g>
          )}
        </svg>
      </div>

      {/* Live Status Pill */}
      <div className="relative z-10 -mt-2 px-4 py-1.5 rounded-full bg-black/75 border border-purple-500/40 backdrop-blur-md flex items-center gap-2 text-xs sm:text-sm font-medium shadow-lg">
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            state === 'listening'
              ? 'bg-pink-500 animate-ping'
              : state === 'talking'
              ? 'bg-amber-400 animate-pulse'
              : state === 'thinking'
              ? 'bg-blue-400 animate-pulse'
              : state === 'happy'
              ? 'bg-emerald-400'
              : 'bg-green-400'
          }`}
        />
        <span className="text-purple-100">
          {state === 'idle' && (isPapaJi ? 'With Papa ji ❤️' : '18yo AI Buddy • Ready')}
          {state === 'listening' && 'Listening carefully...'}
          {state === 'thinking' && 'Thinking with Gemini...'}
          {state === 'talking' && 'Speaking clearly...'}
          {state === 'happy' && 'Super happy!'}
        </span>
      </div>

      <h3 className="mt-2.5 text-xl font-extrabold bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
        Rishab Sharma
      </h3>
      <p className="text-xs text-gray-400 text-center max-w-xs">
        Full-powered Gemini AI Assistant • Hindi & English
      </p>
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
export default function App() {
  // Global UI State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fireworksOn, setFireworksOn] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toast, setToast] = useState(null);
  const [quoteIdx, setQuoteIdx] = useState(0);

  // Live New Year 2027 Countdown
  const getCountdown = () => {
    const target = new Date('2027-01-01T00:00:00').getTime();
    const now = Date.now();
    const diff = target - now;
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isNewYear: true };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      isNewYear: false
    };
  };
  const [countdown, setCountdown] = useState(getCountdown);

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Toast helper
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  }, []);

  // Scroll listener for back-to-top button
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ambient chime (Web Audio API on user toggle - never autoplays)
  const playChime = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.12);
        gain.gain.setValueAtTime(0.08, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.5);
      });
    } catch {
      // silently ignore audio errors
    }
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    if (next) {
      playChime();
      showToast('Celebration sound enabled! 🔔', 'success');
    } else {
      showToast('Sound muted', 'info');
    }
  };

  // ============================================================================
  // 2. AI BOY – RISHAB SHARMA (FULL GEMINI + CLEAN HINDI/ENGLISH VOICE)
  // ============================================================================
  const [messages, setMessages] = useState([
    {
      id: 'welcome-1',
      sender: 'rishab',
      text: "Hello! Main hoon Rishab Sharma — aapka smart aur funny AI buddy. Aap mujhse Hindi ya English mein koi bhi sawal puch sakte hain — coding, math, science, advice ya New Year party ideas! Waise aapka naam kya hai?"
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  // Chat Interface State
  const [visitorName, setVisitorName] = useState(null);
  const [isPapaJi, setIsPapaJi] = useState(false);
  const [rishabState, setRishabState] = useState('idle'); // idle | listening | thinking | talking | happy
  const [isListening, setIsListening] = useState(false);
  const [micPermission, setMicPermission] = useState('prompt'); // prompt | granted | denied | unsupported
  const [liveTranscript, setLiveTranscript] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('ready'); // ready | error

  // Voice Settings State
  const [voiceLang, setVoiceLang] = useState('auto'); // 'auto' | 'hi-IN' | 'en-IN'
  const [speechRate, setSpeechRate] = useState(1.0);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [customApiKey, setCustomApiKey] = useState(() => {
    try {
      return localStorage.getItem('funzone_gemini_api_key') || '';
    } catch {
      return '';
    }
  });

  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const speechCancelledRef = useRef(false);
  const isSendingRef = useRef(false);

  // Auto-scroll chat transcript
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending, liveTranscript]);

  // Cleanup mic & speech synthesis on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort?.();
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      } catch {
        // ignore cleanup errors
      }
    };
  }, []);

  useEffect(() => {
    try {
      if (customApiKey) {
        localStorage.setItem('funzone_gemini_api_key', customApiKey);
      } else {
        localStorage.removeItem('funzone_gemini_api_key');
      }
    } catch {
      // ignore storage errors
    }
  }, [customApiKey]);

  // Load available browser voices for Hindi / Indian English
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      setAvailableVoices(voices);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  // Stop any currently playing speech safely
  const stopSpeech = useCallback(() => {
    speechCancelledRef.current = true;
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
    setRishabState((prev) => (prev === 'talking' ? 'idle' : prev));
  }, []);

  // Pick the clearest Hindi or Indian English voice available
  const pickBestVoice = useCallback(
    (text) => {
      if (!availableVoices.length) return null;
      if (selectedVoiceURI) {
        const manual = availableVoices.find((v) => v.voiceURI === selectedVoiceURI);
        if (manual) return manual;
      }
      const wantHindi = voiceLang === 'hi-IN' || (voiceLang === 'auto' && isHindiText(text));
      if (wantHindi) {
        return (
          availableVoices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
          availableVoices.find((v) => v.lang.toLowerCase() === 'en-in') ||
          availableVoices[0]
        );
      }
      return (
        availableVoices.find((v) => v.lang.toLowerCase() === 'en-in') ||
        availableVoices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
        availableVoices[0]
      );
    },
    [availableVoices, selectedVoiceURI, voiceLang]
  );

  // Sentence-queued crystal-clear Speech Synthesis (fixes Chrome 15-second cutoff & silent stalls!)
  const speakText = useCallback(
    (rawText) => {
      if (!voiceEnabled || !('speechSynthesis' in window)) return;
      const cleaned = cleanTextForTTS(rawText);
      if (!cleaned) return;

      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.resume();
      } catch {
        // ignore
      }
      speechCancelledRef.current = false;

      const chunks = splitIntoSentences(cleaned);
      const chosenVoice = pickBestVoice(cleaned);
      const targetLang =
        voiceLang === 'hi-IN' || (voiceLang === 'auto' && isHindiText(cleaned)) ? 'hi-IN' : 'en-IN';

      let idx = 0;
      const speakNext = () => {
        if (speechCancelledRef.current || idx >= chunks.length) {
          setRishabState('idle');
          return;
        }
        const utterance = new SpeechSynthesisUtterance(chunks[idx]);
        if (chosenVoice) utterance.voice = chosenVoice;
        utterance.lang = chosenVoice?.lang || targetLang;
        utterance.rate = speechRate;
        utterance.pitch = 1.05;
        utterance.volume = 1.0;

        utterance.onstart = () => setRishabState('talking');
        utterance.onend = () => {
          idx += 1;
          speakNext();
        };
        utterance.onerror = () => {
          idx += 1;
          speakNext();
        };
        window.speechSynthesis.speak(utterance);
      };

      setTimeout(speakNext, 60);
    },
    [voiceEnabled, pickBestVoice, speechRate, voiceLang]
  );

  // Stop speech immediately if user turns voice off
  useEffect(() => {
    if (!voiceEnabled) stopSpeech();
  }, [voiceEnabled, stopSpeech]);

  // Call FULL-POWERED Gemini AI (gemini-3-flash-preview) with full multi-turn history + retry
  const callRishabAI = async (userText, currentName, papaFlag, history) => {
    const langInstruction =
      voiceLang === 'hi-IN'
        ? 'Respond primarily in natural, clear Hindi (Devanagari script).'
        : voiceLang === 'en-IN'
        ? 'Respond in clear, natural English.'
        : 'Automatically match the user language (clear Hindi in Devanagari if they ask in Hindi, natural English/Hinglish if they ask in English/Hinglish).';

    const systemPrompt = `You are Rishab Sharma, a super-smart, funny, friendly 18-year-old Indian AI assistant hosting "NEW YEAR FUNZONE 2027".
You have the full intelligence of ChatGPT, Gemini, and Claude — you can accurately solve ANY question: coding, math, science, essays, general knowledge, translations, advice, jokes, and everyday conversation.
Language rule: ${langInstruction}
Style rule: Keep answers crisp, helpful, well-structured, and easy to read aloud. Avoid spamming emojis or excessive markdown symbols.
Special identity rule: ${
      papaFlag
        ? 'This visitor IS Ritesh Kumar Singh. You MUST lovingly and playfully address him as "Papa ji" in your response!'
        : currentName
        ? `The visitor's name is "${currentName}". Do NOT call them "Papa ji".`
        : 'If the user introduces themselves as "Ritesh Kumar Singh" (case-insensitive), immediately react with joyful surprise and lovingly call them "Papa ji". For anyone else, greet them normally by name and NEVER call them "Papa ji".'
    }`;

    const apiKey = customApiKey.trim();
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const contents = history.slice(-14).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));
    contents.push({ role: 'user', parts: [{ text: userText }] });

    const payload = {
      contents,
      systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    const maxRetries = 3;
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const result = await response.json();
        const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          setConnectionStatus('ready');
          return text.trim();
        }
        throw new Error('Empty Gemini response');
      } catch {
        if (attempt < maxRetries - 1) {
          await new Promise((res) => setTimeout(res, 1000 * Math.pow(2, attempt)));
        }
      }
    }

    setConnectionStatus('error');
    return 'Network ya API key issue ki wajah se Gemini se reply nahi mil paaya. Settings (gear icon) mein apni Gemini API key check karein ya phir se try karein.';
  };

  const handleSendMessage = async (overrideText) => {
    const text = (overrideText !== undefined ? overrideText : chatInput).trim();
    if (!text || isSendingRef.current) return;

    isSendingRef.current = true;
    setChatInput('');
    setLiveTranscript('');
    setVoiceError('');
    stopSpeech();

    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setIsSending(true);
    setRishabState('thinking');

    // Track Papa ji flag and regular visitor name cleanly
    let nextPapaFlag = isPapaJi;
    let nextName = visitorName;
    if (isRiteshKumarSingh(text) && !isPapaJi) {
      nextPapaFlag = true;
      nextName = 'Ritesh Kumar Singh';
      setIsPapaJi(true);
      setVisitorName('Ritesh Kumar Singh');
      showToast('Papa ji detected! ❤️👑', 'success');
    } else if (!nextPapaFlag) {
      const detected = extractPossibleName(text);
      if (detected) {
        nextName = detected;
        setVisitorName(detected);
      }
    }

    const reply = await callRishabAI(text, nextName, nextPapaFlag, messages);
    setMessages((prev) => [...prev, { id: Date.now() + 1, sender: 'rishab', text: reply }]);
    setIsSending(false);
    isSendingRef.current = false;
    setRishabState(voiceEnabled ? 'talking' : 'idle');
    speakText(reply);
  };

  const handleNewChat = () => {
    stopSpeech();
    setVisitorName(null);
    setIsPapaJi(false);
    setRishabState('idle');
    setVoiceError('');
    setLiveTranscript('');
    setMessages([
      {
        id: 'welcome-reset-' + Date.now(),
        sender: 'rishab',
        text: "Fresh start! Main Rishab Sharma hoon. Hindi ya English mein kuch bhi pucho!"
      }
    ]);
    showToast('New conversation started! 🔄', 'info');
  };

  // Web Speech API (Voice Input with live interim transcript)
  const toggleListening = () => {
    setVoiceError('');
    setLiveTranscript('');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicPermission('unsupported');
      setVoiceError('Speech recognition is not supported in this browser. Please use Google Chrome or type below.');
      return;
    }

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
      setRishabState('idle');
      return;
    }

    try {
      stopSpeech();
      const recognition = new SpeechRecognition();
      recognition.lang = voiceLang === 'hi-IN' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setMicPermission('granted');
        setIsListening(true);
        setRishabState('listening');
      };

      recognition.onresult = (event) => {
        let interim = '';
        let finalText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += piece;
          } else {
            interim += piece;
          }
        }
        setLiveTranscript(interim);
        if (finalText.trim()) {
          setIsListening(false);
          setLiveTranscript('');
          setRishabState('idle');
          try {
            recognition.stop();
          } catch {
            // ignore
          }
          handleSendMessage(finalText.trim());
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        setLiveTranscript('');
        setRishabState('idle');
        if (event.error === 'not-allowed') {
          setMicPermission('denied');
          setVoiceError('Microphone permission denied. Please allow mic access in your browser settings.');
        } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
          setVoiceError('Could not hear clearly. Please try again or type your message.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setLiveTranscript('');
        setRishabState((prev) => (prev === 'listening' ? 'idle' : prev));
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setVoiceError('Microphone error. Please type your message instead.');
      setIsListening(false);
      setRishabState('idle');
    }
  };

  // ============================================================================
  // 3. PARTY GAMES STATE
  // ============================================================================
  // A. Spin Wheel
  const [wheelRotation, setWheelRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState(null);

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWheelResult(null);
    const segmentAngle = 360 / WHEEL_SEGMENTS.length;
    const randomIndex = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const extraSpins = 360 * 5;
    const targetRotation = wheelRotation + extraSpins + (360 - randomIndex * segmentAngle - segmentAngle / 2);
    setWheelRotation(targetRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setWheelResult(WHEEL_SEGMENTS[randomIndex].fullText);
      if (soundOn) playChime();
    }, 3600);
  };

  // B. Joke Machine
  const [jokeIdx, setJokeIdx] = useState(0);
  const [showPunchline, setShowPunchline] = useState(true);
  const nextJoke = () => {
    setShowPunchline(false);
    setJokeIdx((prev) => (prev + 1) % JOKES_LIST.length);
    setTimeout(() => setShowPunchline(true), 250);
  };

  // C. Mystery Surprise Box
  const [boxOpen, setBoxOpen] = useState(false);
  const [surprise, setSurprise] = useState(null);
  const openSurpriseBox = () => {
    setBoxOpen(true);
    const picked = SURPRISES_LIST[Math.floor(Math.random() * SURPRISES_LIST.length)];
    setSurprise(picked);
    if (soundOn) playChime();
  };

  // D. Fun Challenge Generator
  const [challenge, setChallenge] = useState(CHALLENGES_LIST[0]);
  const generateChallenge = () => {
    const next = CHALLENGES_LIST[Math.floor(Math.random() * CHALLENGES_LIST.length)];
    setChallenge(next);
  };

  // E. New Year Quiz
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const handleQuizAnswer = (selectedIdx) => {
    if (selectedIdx === QUIZ_QUESTIONS[quizStep].answer) {
      setQuizScore((s) => s + 1);
    }
    if (quizStep + 1 < QUIZ_QUESTIONS.length) {
      setQuizStep((q) => q + 1);
    } else {
      setQuizFinished(true);
      if (soundOn) playChime();
    }
  };
  const restartQuiz = () => {
    setQuizStep(0);
    setQuizScore(0);
    setQuizFinished(false);
  };

  // ============================================================================
  // 4. NEW YEAR 2027 GOALS TRACKER (localStorage)
  // ============================================================================
  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem('funzone_2027_goals');
      return saved
        ? JSON.parse(saved)
        : [
            { id: 1, text: 'Learn a new exciting skill in 2027', completed: false },
            { id: 2, text: 'Stay healthy, happy & smile every day', completed: true }
          ];
    } catch {
      return [];
    }
  });
  const [goalInput, setGoalInput] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('funzone_2027_goals', JSON.stringify(goals));
    } catch {
      // ignore storage errors
    }
  }, [goals]);

  const addGoal = (e) => {
    e.preventDefault();
    if (!goalInput.trim()) return;
    setGoals((prev) => [{ id: Date.now(), text: goalInput.trim(), completed: false }, ...prev]);
    setGoalInput('');
    showToast('Goal added to your 2027 list! 🎯', 'success');
  };

  const toggleGoal = (id) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g)));
  };

  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const clearGoals = () => {
    setGoals([]);
    showToast('All goals cleared', 'info');
  };

  const completedGoalsCount = goals.filter((g) => g.completed).length;
  const goalProgress = goals.length > 0 ? Math.round((completedGoalsCount / goals.length) * 100) : 0;

  // ============================================================================
  // 5. SHAREABLE GREETING CARD GENERATOR (CANVAS PNG DOWNLOAD)
  // ============================================================================
  const [cardName, setCardName] = useState('');
  const [cardMessage, setCardMessage] = useState('Wishing you a dazzling, joyful, and successful New Year 2027!');

  const downloadGreetingCard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    // Premium black-purple-gold gradient background
    const grad = ctx.createLinearGradient(0, 0, 1000, 600);
    grad.addColorStop(0, '#0a0514');
    grad.addColorStop(0.5, '#1e0b36');
    grad.addColorStop(1, '#09090b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1000, 600);

    // Decorative Glowing Border
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, 952, 552);
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, 928, 528);

    // Decorative Sparkle Dots
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(250,204,21,0.55)' : 'rgba(236,72,153,0.45)';
      ctx.beginPath();
      ctx.arc(Math.random() * 920 + 40, Math.random() * 520 + 40, Math.random() * 3.5 + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Main Typography
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('✨ NEW YEAR FUNZONE 2027 ✨', 500, 120);

    const titleGrad = ctx.createLinearGradient(250, 0, 750, 0);
    titleGrad.addColorStop(0, '#facc15');
    titleGrad.addColorStop(0.5, '#f472b6');
    titleGrad.addColorStop(1, '#a855f7');
    ctx.fillStyle = titleGrad;
    ctx.font = 'bold 74px sans-serif';
    ctx.fillText('HAPPY NEW YEAR 2027', 500, 230);

    ctx.fillStyle = '#f3e8ff';
    ctx.font = '26px sans-serif';
    ctx.fillText(cardMessage.slice(0, 72), 500, 320);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(`From: ${cardName.trim() || 'Your Friend'} 🎉`, 500, 425);

    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '18px sans-serif';
    ctx.fillText('Created with love & laughter at New Year FunZone 2027', 500, 520);

    const link = document.createElement('a');
    link.download = `Happy-New-Year-2027-${(cardName || 'Greeting').replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Greeting Card downloaded as PNG! 🎉', 'success');
  };

  const shareGreetingText = async () => {
    const shareText = `🎉 Happy New Year 2027! ${cardMessage} — From ${cardName.trim() || 'Me'} ✨ (Sent from NEW YEAR FUNZONE 2027)`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Happy New Year 2027!', text: shareText });
        return;
      } catch {
        // user cancelled or fallback
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Greeting copied to clipboard! 📋', 'success');
    } catch {
      showToast('Copy failed. Please select and copy manually.', 'error');
    }
  };

  // ============================================================================
  // 6. DIGITAL CELEBRATION WALL (localStorage)
  // ============================================================================
  const [wallWishes, setWallWishes] = useState(() => {
    try {
      const saved = localStorage.getItem('funzone_2027_wall');
      return saved ? JSON.parse(saved) : INITIAL_WALL_WISHES;
    } catch {
      return INITIAL_WALL_WISHES;
    }
  });
  const [wishName, setWishName] = useState('');
  const [wishText, setWishText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('funzone_2027_wall', JSON.stringify(wallWishes));
    } catch {
      // ignore
    }
  }, [wallWishes]);

  const addWallWish = (e) => {
    e.preventDefault();
    if (!wishText.trim()) return;
    const gradients = [
      'from-purple-500/20 to-pink-500/20',
      'from-amber-500/20 to-rose-500/20',
      'from-blue-500/20 to-violet-500/20'
    ];
    setWallWishes((prev) => [
      {
        id: Date.now(),
        name: wishName.trim() || 'Anonymous Celebrator',
        message: wishText.trim(),
        time: 'Just now',
        color: gradients[Math.floor(Math.random() * gradients.length)]
      },
      ...prev
    ]);
    setWishName('');
    setWishText('');
    showToast('Your wish is live on the Celebration Wall! ✨', 'success');
  };

  const navLinks = [
    { href: '#countdown', label: 'Countdown' },
    { href: '#rishab', label: 'Rishab AI' },
    { href: '#games', label: 'Party Games' },
    { href: '#goals', label: '2027 Goals' },
    { href: '#card', label: 'Greeting Card' },
    { href: '#wall', label: 'Wall' }
  ];

  // ============================================================================
  // RENDER
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#07030e] text-white font-sans overflow-x-hidden selection:bg-pink-500/40 selection:text-amber-200 relative">
      {/* Custom Styles & Animations */}
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float { animation: float 4.2s ease-in-out infinite; }
        @keyframes blink {
          0%, 92%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.1); }
        }
        .animate-blink { transform-origin: center 92px; animation: blink 4.5s infinite; }
        @keyframes mouthTalk {
          0%, 100% { transform: scaleY(0.45); }
          50% { transform: scaleY(1.25); }
        }
        .animate-mouth { transform-origin: center 123px; animation: mouthTalk 0.22s infinite; }
        .glass {
          background: rgba(18, 9, 34, 0.65);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(168, 85, 247, 0.22);
        }
        .neon-border {
          box-shadow: 0 0 25px rgba(168, 85, 247, 0.22), inset 0 0 15px rgba(236, 72, 153, 0.08);
        }
      `}</style>

      {/* Background Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-700/25 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-pink-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-[130px]" />
      </div>

      {/* Fireworks Canvas */}
      <FireworksCanvas enabled={fireworksOn} intensity={countdown.isNewYear ? 'high' : 'normal'} />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 px-4 py-3 rounded-xl glass border border-amber-400/50 text-sm font-medium shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* NAVBAR */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 glass border-b border-purple-500/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-extrabold text-lg sm:text-xl tracking-tight">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 flex items-center justify-center shadow-lg">
              <PartyPopper className="w-5 h-5 text-white" />
            </span>
            <span className="bg-gradient-to-r from-amber-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
              FUNZONE 2027
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-amber-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setFireworksOn((f) => !f);
                showToast(!fireworksOn ? 'Fireworks ON! 🎆' : 'Fireworks OFF', 'info');
              }}
              className={`p-2 rounded-lg border transition-all text-xs flex items-center gap-1 ${
                fireworksOn
                  ? 'bg-amber-400/20 border-amber-400/50 text-amber-300'
                  : 'bg-white/5 border-white/10 text-gray-400'
              }`}
              title="Toggle Fireworks"
              aria-label="Toggle Fireworks"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">{fireworksOn ? 'FX On' : 'FX Off'}</span>
            </button>
            <button
              onClick={toggleSound}
              className={`p-2 rounded-lg border transition-all ${
                soundOn
                  ? 'bg-pink-500/20 border-pink-400/50 text-pink-300'
                  : 'bg-white/5 border-white/10 text-gray-400'
              }`}
              title="Toggle Sound"
              aria-label="Toggle Sound"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-gray-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden glass border-t border-purple-500/20 px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-200 hover:text-amber-300 py-1.5 font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="top" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 pb-20">
        {/* ================================================================== */}
        {/* HERO SECTION */}
        {/* ================================================================== */}
        <section className="pt-12 sm:pt-20 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>The Ultimate Digital New Year Celebration</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight max-w-4xl">
            <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
              NEW YEAR
            </span>{' '}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              FUNZONE 2027
            </span>
          </h1>

          <p className="mt-5 text-gray-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Celebrate 2027 with live fireworks, party games, your personal goals tracker, shareable greeting cards, and voice chats with our funny AI host —{' '}
            <span className="text-amber-300 font-bold">Rishab Sharma</span>!
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#rishab"
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:brightness-110 font-bold text-white shadow-[0_0_25px_rgba(236,72,153,0.45)] transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Talk to Rishab AI
            </a>
            <a
              href="#games"
              className="px-7 py-3.5 rounded-xl glass border border-amber-400/40 hover:bg-white/10 font-semibold text-amber-200 transition-all flex items-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Play Party Games
            </a>
          </div>

          {/* Quote Ticker */}
          <div className="mt-10 glass rounded-full px-5 py-2.5 flex items-center gap-3 max-w-xl text-xs sm:text-sm text-purple-200">
            <Quote className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="truncate sm:whitespace-normal">{MOTIVATIONAL_QUOTES[quoteIdx]}</span>
            <button
              onClick={() => setQuoteIdx((i) => (i + 1) % MOTIVATIONAL_QUOTES.length)}
              className="text-amber-300 hover:text-amber-200 shrink-0"
              aria-label="Next Quote"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* ================================================================== */}
        {/* LIVE COUNTDOWN SECTION */}
        {/* ================================================================== */}
        <section id="countdown" className="scroll-mt-24">
          <div className="glass neon-border rounded-3xl p-6 sm:p-10 text-center">
            {countdown.isNewYear ? (
              <div className="py-8 space-y-4">
                <div className="text-5xl sm:text-7xl animate-bounce">🎉🎆🥂</div>
                <h2 className="text-3xl sm:text-6xl font-black bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  HAPPY NEW YEAR 2027!
                </h2>
                <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto">
                  Cheers to new beginnings, unstoppable joy, and unforgettable memories!
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 bg-gradient-to-r from-amber-300 to-pink-300 bg-clip-text text-transparent">
                  Live Countdown to 2027
                </h2>
                <p className="text-gray-400 text-sm mb-8">
                  Synced to your local timezone
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
                  {[
                    { label: 'Days', value: countdown.days },
                    { label: 'Hours', value: countdown.hours },
                    { label: 'Minutes', value: countdown.minutes },
                    { label: 'Seconds', value: countdown.seconds }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-black/50 border border-amber-400/30 p-5 flex flex-col items-center shadow-inner"
                    >
                      <span className="text-4xl sm:text-5xl font-black tabular-nums bg-gradient-to-b from-amber-200 to-amber-500 bg-clip-text text-transparent">
                        {String(item.value).padStart(2, '0')}
                      </span>
                      <span className="mt-1 text-xs uppercase tracking-widest text-purple-300 font-semibold">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* ================================================================== */}
        {/* MAIN FEATURE: AI BOY – RISHAB SHARMA */}
        {/* ================================================================== */}
        <section id="rishab" className="scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-300 via-pink-300 to-amber-300 bg-clip-text text-transparent">
              Meet Rishab Sharma — Your AI Buddy 🤖✨
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Speak using your microphone or type in English / Hinglish. Tell him your name!
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Character Stage */}
            <div className="lg:col-span-5 glass neon-border rounded-3xl p-6 flex flex-col items-center justify-center relative">
              <RishabAvatar state={rishabState} isPapaJi={isPapaJi} />

              {/* Quick Suggestions */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {['Explain quantum computing simply', 'My name is Ritesh Kumar Singh', 'Python mein calculator code do'].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSendMessage(prompt)}
                    className="text-xs px-3 py-1.5 rounded-full bg-purple-500/20 hover:bg-purple-500/35 border border-purple-400/30 text-purple-100 transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-7 glass neon-border rounded-3xl flex flex-col h-[590px] overflow-hidden">
              {/* Chat Header */}
              <div className="px-4 sm:px-5 py-3 border-b border-purple-500/25 flex flex-wrap items-center justify-between gap-2 bg-black/30">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-bold text-sm text-purple-100">
                    Rishab AI {visitorName ? `(${isPapaJi ? 'Papa ji ❤️' : visitorName})` : ''}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-semibold">
                    <Cpu className="w-3 h-3" /> Gemini 3 Flash
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {rishabState === 'talking' && (
                    <button
                      onClick={stopSpeech}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-rose-500/20 border border-rose-400/40 text-rose-300 flex items-center gap-1"
                      title="Stop speaking"
                    >
                      <Square className="w-3 h-3 fill-current" /> Stop
                    </button>
                  )}
                  <button
                    onClick={() => setVoiceEnabled((v) => !v)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1 transition-all ${
                      voiceEnabled
                        ? 'bg-amber-400/20 border-amber-400/40 text-amber-300'
                        : 'bg-white/5 border-white/10 text-gray-400'
                    }`}
                    title="Toggle Rishab's voice output"
                  >
                    {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => setShowVoiceSettings((s) => !s)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1 transition-all ${
                      showVoiceSettings
                        ? 'bg-purple-500/30 border-purple-400/50 text-purple-200'
                        : 'bg-white/5 border-white/10 text-gray-300'
                    }`}
                    title="Voice & Language Settings"
                  >
                    <Settings className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleNewChat}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 flex items-center gap-1"
                    title="Start a new chat session"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">New</span>
                  </button>
                </div>
              </div>

              {/* Clean Voice & Language Settings Drawer */}
              {showVoiceSettings && (
                <div className="px-4 py-3 bg-black/55 border-b border-purple-500/25 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-amber-300 font-semibold flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5" /> Language Mode
                    </span>
                    <div className="flex gap-1.5">
                      {[
                        { id: 'auto', label: 'Auto (Hinglish)' },
                        { id: 'hi-IN', label: 'हिन्दी' },
                        { id: 'en-IN', label: 'English' }
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          onClick={() => setVoiceLang(mode.id)}
                          className={`px-2.5 py-1 rounded-lg border transition-all ${
                            voiceLang === mode.id
                              ? 'bg-purple-600 border-purple-400 text-white font-semibold'
                              : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-gray-300 flex justify-between mb-1">
                        <span>Speech Speed</span>
                        <span className="text-amber-300 font-bold">{speechRate.toFixed(2)}x</span>
                      </label>
                      <input
                        type="range"
                        min="0.85"
                        max="1.25"
                        step="0.05"
                        value={speechRate}
                        onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                        className="w-full accent-amber-400"
                      />
                    </div>
                    <div>
                      <label className="text-gray-300 block mb-1">Browser Voice</label>
                      <select
                        value={selectedVoiceURI}
                        onChange={(e) => setSelectedVoiceURI(e.target.value)}
                        className="w-full bg-[#130a24] border border-purple-500/30 rounded-lg px-2 py-1 text-gray-200 focus:outline-none focus:border-amber-400"
                      >
                        <option value="">Auto (Best Hindi / en-IN)</option>
                        {availableVoices
                          .filter((v) => v.lang.startsWith('hi') || v.lang.startsWith('en'))
                          .map((v) => (
                            <option key={v.voiceURI} value={v.voiceURI}>
                              {v.name} ({v.lang})
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-300 block mb-1">
                      Optional Gemini API Key (only needed if running outside Preview)
                    </label>
                    <input
                      type="password"
                      value={customApiKey}
                      onChange={(e) => setCustomApiKey(e.target.value)}
                      placeholder="Paste your GEMINI_API_KEY here if needed..."
                      className="w-full bg-[#130a24] border border-purple-500/30 rounded-lg px-2.5 py-1.5 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              )}

              {/* Live Status Bar */}
              <div className="px-4 py-1.5 bg-black/40 border-b border-white/5 flex items-center justify-between text-[11px] text-gray-300">
                <span>
                  {isListening && 'Listening...'}
                  {!isListening && isSending && 'Processing your message...'}
                  {!isListening && !isSending && rishabState === 'talking' && 'Rishab is speaking...'}
                  {!isListening && !isSending && rishabState !== 'talking' && (
                    connectionStatus === 'error' ? 'Connection issue — check API key' : 'Ready to talk'
                  )}
                </span>
                <span className="text-gray-400">
                  Mic:{' '}
                  <strong className={micPermission === 'denied' ? 'text-rose-400' : micPermission === 'granted' ? 'text-emerald-400' : 'text-amber-300'}>
                    {micPermission === 'granted' ? 'Allowed' : micPermission === 'denied' ? 'Denied' : micPermission === 'unsupported' ? 'Unsupported' : 'Prompt'}
                  </strong>
                  {' • '}Browser TTS Fallback
                </span>
              </div>

              {/* Chat Transcript Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                          isUser
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-sm shadow-md'
                            : 'bg-white/10 border border-purple-400/20 text-purple-50 rounded-bl-sm'
                        }`}
                      >
                        <p>{msg.text}</p>
                        {!isUser && (
                          <div className="mt-1.5 flex items-center justify-end gap-2">
                            <button
                              onClick={() => speakText(msg.text)}
                              className="text-[11px] text-amber-300/90 hover:text-amber-200 flex items-center gap-1"
                              title="Replay response"
                              aria-label="Replay response"
                            >
                              <Volume2 className="w-3 h-3" /> Replay
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {liveTranscript && (
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl px-4 py-2 text-sm italic bg-pink-500/20 border border-pink-400/40 text-pink-200">
                      {liveTranscript}...
                    </div>
                  </div>
                )}

                {isSending && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl px-4 py-2.5 text-sm bg-white/10 border border-purple-400/20 text-purple-200 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '0.12s' }} />
                      <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0.24s' }} />
                      <span className="text-xs ml-1">Rishab is thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Voice Error Banner */}
              {voiceError && (
                <div className="mx-4 mb-2 px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex items-center justify-between gap-2">
                  <span>{voiceError}</span>
                  <button
                    onClick={() => setVoiceError('')}
                    className="text-rose-300 hover:text-white font-bold"
                    aria-label="Dismiss error"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Chat Input & Mic Controls */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-3 sm:p-4 bg-black/40 border-t border-purple-500/25 flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={toggleListening}
                  className={`p-3 rounded-xl border transition-all shrink-0 ${
                    isListening
                      ? 'bg-pink-600 border-pink-300 text-white animate-pulse shadow-[0_0_18px_rgba(236,72,153,0.7)]'
                      : 'bg-purple-500/20 hover:bg-purple-500/35 border-purple-400/40 text-purple-200'
                  }`}
                  title={isListening ? 'Stop listening' : 'Speak with microphone'}
                  aria-label={isListening ? 'Stop listening' : 'Speak with microphone'}
                >
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={isListening ? 'Listening... speak now' : 'Type in Hindi or English...'}
                  className="flex-1 bg-black/50 border border-purple-500/30 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isSending}
                  className="p-3 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 hover:brightness-110 disabled:opacity-40 text-white font-bold transition-all shrink-0"
                  title="Send message"
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* PARTY GAMES DASHBOARD */}
        {/* ================================================================== */}
        <section id="games" className="scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Party Games Zone 🎮🎉
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Spin the wheel, crack desi jokes, open mystery boxes, and take the 2027 quiz!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* A. Lucky Spin Wheel */}
            <div className="glass neon-border rounded-3xl p-6 flex flex-col items-center justify-between text-center">
              <h3 className="text-lg font-extrabold text-amber-300 flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5" /> Lucky Spin Wheel
              </h3>
              <div className="relative w-44 h-44 flex items-center justify-center my-2">
                <div className="absolute -top-2 z-20 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-amber-400 drop-shadow" />
                <div
                  className="w-40 h-40 rounded-full border-4 border-amber-400/70 shadow-2xl overflow-hidden"
                  style={{
                    transform: `rotate(${wheelRotation}deg)`,
                    transition: 'transform 3.5s cubic-bezier(0.17, 0.67, 0.12, 0.99)',
                    background:
                      'conic-gradient(#9333ea 0deg 60deg, #ec4899 60deg 120deg, #f59e0b 120deg 180deg, #3b82f6 180deg 240deg, #10b981 240deg 300deg, #8b5cf6 300deg 360deg)'
                  }}
                />
                <div className="absolute w-10 h-10 rounded-full bg-[#0b0418] border-2 border-amber-300 flex items-center justify-center text-xs font-black text-amber-300">
                  27
                </div>
              </div>
              <button
                onClick={spinWheel}
                disabled={isSpinning}
                className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:brightness-110 disabled:opacity-50 font-bold text-sm flex items-center gap-2"
              >
                <Play className="w-4 h-4" /> {isSpinning ? 'Spinning...' : 'Spin Now'}
              </button>
              {wheelResult && (
                <p className="mt-3 text-xs text-amber-200 bg-amber-400/10 border border-amber-400/30 rounded-xl px-3 py-2">
                  {wheelResult}
                </p>
              )}
            </div>

            {/* B. Desi Joke Machine */}
            <div className="glass neon-border rounded-3xl p-6 flex flex-col justify-between text-center">
              <h3 className="text-lg font-extrabold text-pink-300 flex items-center justify-center gap-2">
                <Smile className="w-5 h-5" /> Joke Machine
              </h3>
              <div className="my-5 space-y-3 bg-black/40 rounded-2xl p-4 border border-white/10 min-h-[120px] flex flex-col justify-center">
                <p className="text-sm font-semibold text-purple-100">{JOKES_LIST[jokeIdx].setup}</p>
                {showPunchline && (
                  <p className="text-sm text-amber-300 font-medium">{JOKES_LIST[jokeIdx].punchline}</p>
                )}
              </div>
              <button
                onClick={nextJoke}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-amber-500 hover:brightness-110 font-bold text-sm flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Next Joke
              </button>
            </div>

            {/* C. Mystery Surprise Box */}
            <div className="glass neon-border rounded-3xl p-6 flex flex-col justify-between text-center">
              <h3 className="text-lg font-extrabold text-purple-300 flex items-center justify-center gap-2">
                <Gift className="w-5 h-5" /> Mystery Surprise Box
              </h3>
              <div className="my-5 flex flex-col items-center justify-center min-h-[120px]">
                {boxOpen && surprise ? (
                  <div className="bg-black/40 rounded-2xl p-4 border border-amber-400/30 space-y-1.5">
                    <div className="text-3xl">{surprise.icon}</div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-300">{surprise.type}</div>
                    <p className="text-sm text-purple-100">{surprise.text}</p>
                  </div>
                ) : (
                  <div className="text-6xl animate-bounce">🎁</div>
                )}
              </div>
              <button
                onClick={openSurpriseBox}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-purple-600 hover:brightness-110 font-bold text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> {boxOpen ? 'Open Another' : 'Open Gift Box'}
              </button>
            </div>

            {/* D. Fun Challenge Generator */}
            <div className="glass neon-border rounded-3xl p-6 flex flex-col justify-between text-center md:col-span-1">
              <h3 className="text-lg font-extrabold text-blue-300 flex items-center justify-center gap-2">
                <Flame className="w-5 h-5" /> Fun Challenge
              </h3>
              <p className="my-5 text-sm text-purple-100 bg-black/40 rounded-2xl p-4 border border-blue-400/20">
                {challenge}
              </p>
              <button
                onClick={generateChallenge}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 font-bold text-sm flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> New Challenge
              </button>
            </div>

            {/* E. New Year Quiz */}
            <div className="glass neon-border rounded-3xl p-6 flex flex-col justify-between md:col-span-2">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-extrabold text-emerald-300 flex items-center gap-2">
                  <Trophy className="w-5 h-5" /> New Year 2027 Quiz
                </h3>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 font-semibold">
                  Score: {quizScore}/{QUIZ_QUESTIONS.length}
                </span>
              </div>
              {quizFinished ? (
                <div className="text-center py-4 space-y-3">
                  <div className="text-4xl">🏆</div>
                  <p className="text-lg font-bold text-amber-300">
                    You scored {quizScore} out of {QUIZ_QUESTIONS.length}!
                  </p>
                  <button
                    onClick={restartQuiz}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 hover:brightness-110 font-bold text-sm inline-flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Play Again
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-purple-100">
                    Q{quizStep + 1}. {QUIZ_QUESTIONS[quizStep].question}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {QUIZ_QUESTIONS[quizStep].options.map((opt, idx) => (
                      <button
                        key={opt}
                        onClick={() => handleQuizAnswer(idx)}
                        className="text-left px-4 py-2.5 rounded-xl bg-black/40 hover:bg-purple-500/30 border border-purple-400/25 text-sm text-gray-100 transition-all"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* NEW YEAR 2027 GOALS TRACKER */}
        {/* ================================================================== */}
        <section id="goals" className="scroll-mt-24">
          <div className="glass neon-border rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-2 bg-gradient-to-r from-amber-300 to-pink-300 bg-clip-text text-transparent">
                  <Target className="w-7 h-7 text-amber-400" /> My 2027 Goals Tracker
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Saved automatically in your browser. No login required!
                </p>
              </div>
              {goals.length > 0 && (
                <button
                  onClick={clearGoals}
                  className="text-xs px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 self-start sm:self-auto"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-gray-300 mb-1.5">
                <span>Progress</span>
                <span className="font-bold text-amber-300">
                  {completedGoalsCount}/{goals.length} completed ({goalProgress}%)
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-black/50 overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 transition-all duration-500"
                  style={{ width: `${goalProgress}%` }}
                />
              </div>
            </div>

            {/* Add Goal Form */}
            <form onSubmit={addGoal} className="flex gap-2 mb-6">
              <input
                type="text"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                placeholder="Write a goal for 2027..."
                className="flex-1 bg-black/40 border border-purple-500/30 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 hover:brightness-110 font-bold text-sm flex items-center gap-1.5 shrink-0"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </form>

            {/* Goals List */}
            {goals.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">
                No goals yet. Add your first 2027 dream above! ✨
              </div>
            ) : (
              <ul className="space-y-2.5">
                {goals.map((g) => (
                  <li
                    key={g.id}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-black/40 border border-white/10"
                  >
                    <button
                      onClick={() => toggleGoal(g.id)}
                      className="flex items-center gap-3 text-left flex-1"
                    >
                      {g.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-500 shrink-0" />
                      )}
                      <span
                        className={`text-sm ${
                          g.completed ? 'line-through text-gray-500' : 'text-gray-100'
                        }`}
                      >
                        {g.text}
                      </span>
                    </button>
                    <button
                      onClick={() => deleteGoal(g.id)}
                      className="text-gray-500 hover:text-rose-400 p-1"
                      aria-label="Delete goal"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* ================================================================== */}
        {/* SHAREABLE GREETING CARD GENERATOR */}
        {/* ================================================================== */}
        <section id="card" className="scroll-mt-24">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-amber-300 via-yellow-200 to-pink-400 bg-clip-text text-transparent">
              Shareable Greeting Card Generator 💌
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Personalize, download as PNG, and share with friends & family!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Controls */}
            <div className="glass neon-border rounded-3xl p-6 sm:p-8 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full bg-black/40 border border-purple-500/30 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">
                  Your Message
                </label>
                <textarea
                  rows={3}
                  value={cardMessage}
                  onChange={(e) => setCardMessage(e.target.value)}
                  className="w-full bg-black/40 border border-purple-500/30 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={downloadGreetingCard}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-pink-500 hover:brightness-110 font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download PNG
                </button>
                <button
                  onClick={shareGreetingText}
                  className="py-3 px-5 rounded-xl glass border border-amber-400/40 hover:bg-white/10 font-semibold text-sm text-amber-200 flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" /> Share / Copy
                </button>
              </div>
            </div>

            {/* Live Card Preview */}
            <div className="rounded-3xl p-[3px] bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 shadow-[0_0_40px_rgba(250,204,21,0.2)]">
              <div className="rounded-[22px] bg-gradient-to-br from-[#0b0418] via-[#1c0a33] to-[#09090b] p-8 sm:p-10 text-center space-y-5 relative overflow-hidden">
                <div className="text-xs tracking-[0.25em] uppercase text-amber-300 font-bold">
                  ✨ New Year FunZone 2027 ✨
                </div>
                <h3 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-amber-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  HAPPY NEW YEAR 2027
                </h3>
                <p className="text-purple-100 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                  {cardMessage}
                </p>
                <div className="pt-2">
                  <span className="inline-block px-5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 font-bold text-sm">
                    From: {cardName.trim() || 'Your Friend'} 🎉
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* DIGITAL CELEBRATION WALL */}
        {/* ================================================================== */}
        <section id="wall" className="scroll-mt-24">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
              Digital Celebration Wall 🌟
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Leave your New Year 2027 wish on the wall!
            </p>
          </div>

          <form
            onSubmit={addWallWish}
            className="glass rounded-2xl p-4 sm:p-5 mb-8 grid sm:grid-cols-12 gap-3"
          >
            <input
              type="text"
              value={wishName}
              onChange={(e) => setWishName(e.target.value)}
              placeholder="Your name"
              className="sm:col-span-3 bg-black/40 border border-purple-500/30 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            />
            <input
              type="text"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Write your New Year 2027 wish..."
              className="sm:col-span-7 bg-black/40 border border-purple-500/30 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="sm:col-span-2 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:brightness-110 font-bold text-sm"
            >
              Post Wish
            </button>
          </form>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {wallWishes.map((w) => (
              <div
                key={w.id}
                className={`rounded-2xl p-5 border border-white/10 bg-gradient-to-br ${w.color} backdrop-blur-md flex flex-col justify-between gap-3`}
              >
                <p className="text-gray-100 text-sm leading-relaxed">"{w.message}"</p>
                <div className="flex items-center justify-between text-xs text-amber-200/90 pt-2 border-t border-white/10">
                  <span className="font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400" /> {w.name}
                  </span>
                  <span className="text-gray-400">{w.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ==================================================================== */}
      {/* FOOTER */}
      {/* ==================================================================== */}
      <footer className="relative z-20 glass border-t border-purple-500/20 py-10 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2 font-black text-lg bg-gradient-to-r from-amber-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
            <PartyPopper className="w-5 h-5 text-amber-400" />
            NEW YEAR FUNZONE 2027
          </div>
          <p className="text-gray-400 text-xs sm:text-sm">
            Made with <Heart className="w-3.5 h-3.5 inline text-pink-500 fill-pink-500" /> and AI magic. Hosted by Rishab Sharma!
          </p>
          <p className="text-gray-500 text-xs">
            © 2027 New Year FunZone. Happy New Year to you and your loved ones!
          </p>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:brightness-110 text-white shadow-2xl border border-white/20 transition-all"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}