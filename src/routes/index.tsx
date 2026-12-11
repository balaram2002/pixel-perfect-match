import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Mic,
  Music2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import suchi1 from "@/assets/suchi-1.jpg";
import suchi2 from "@/assets/suchi-2.jpg";
import suchi3 from "@/assets/suchi-3.jpg";
import suchi4 from "@/assets/suchi-4.jpg";
import suchi5 from "@/assets/suchi-5.jpg";
import suchi6 from "@/assets/suchi-6.jpg";
import suchi7 from "@/assets/suchi-7.png";
import suchi8 from "@/assets/suchi-8.jpg";
import birthdayMusic from "@/assets/romantic-instrumental.mp3";
import voiceNote from "@/assets/voice-note.mp3";

const memories = [
  {
    src: suchi1,
    alt: "Suchi in a deep maroon traditional outfit beside blooming trees",
    label: "Your Grace",
    caption: "Graceful in every step, effortless in every smile.",
  },
  {
    src: suchi2,
    alt: "Suchi shyly smiling with your hand over your face",
    label: "Your Shyness",
    caption: "Even your shyest moments steal my heart.",
  },
  {
    src: suchi3,
    alt: "Suchi smiling with a pink flower tucked behind your ear",
    label: "Your Smile",
    caption: "A little flower in your hair, and sunshine in your smile.",
  },
  {
    src: suchi4,
    alt: "Suchi looking down with a gentle smile in maroon",
    label: "Your Kindness",
    caption: "Soft, radiant, and endlessly unforgettable.",
  },
  {
    src: suchi5,
    alt: "Suchi in bright pink leaning on a sunlit balcony",
    label: "Your Radiance",
    caption: "Glowing like the prettiest golden afternoon.",
  },
  {
    src: suchi6,
    alt: "Suchi in bright pink under warm evening lights",
    label: "Your Magic",
    caption: "A little shyness, a lot of magic.",
  },
  {
    src: suchi7,
    alt: "Suchi in a classic black and silver saree outdoors",
    label: "Your Presence",
    caption: "Timeless beauty that makes the whole world pause.",
  },
  {
    src: suchi8,
    alt: "Suchi in a red saree smiling beneath palm trees",
    label: "Your Soul",
    caption: "My favorite smile, today and always.",
  },
];

const reasons = [
  "Your Smile Makes Everything Better.",
  "You Make Ordinary Moments Special.",
  "Your Happiness Matters to Me.",
  "You Are Truly One of a Kind.",
  "You Make My World More Beautiful.",
  "You Deserve All the Happiness.",
];

const timelineMoments = [
  {
    title: "As Friends",
    description:
      "It all began with friendship. We talked about everything, and slowly we started sharing every part of our lives with each other.",
  },
  {
    title: "You Were My Type",
    description:
      "Somewhere along the way, I realized you were exactly the kind of girl I had been looking for. Quietly, slowly, my feelings started to grow.",
  },
  {
    title: "The First Meeting",
    description:
      "When we met for the first time, I noticed everything about you. Your first touch, your smile, your look. It left an amazing impression that stayed with me.",
  },
  {
    title: "Falling in Love",
    description:
      "After that day, I kept thinking about you again and again, and slowly I found myself falling in love with you.",
  },
  {
    title: "Today, Your Birthday",
    description: "Celebrating the most wonderful person in my world, and all the beautiful days ahead.",
  },
];

const letterParagraphs = [
  "Dear Princess 👑",
  "On your special day, I want you to know how special you are to me.",
  "Your smile makes my days brighter, and every moment with you becomes a beautiful memory.",
  "I may not always find the perfect words, but I hope you always know how much you mean to me.",
  "I wish you happiness, success, and everything your heart desires. Keep smiling and shining.",
  "Happy Birthday, My Princess ❤️",
];

const fullLetter = letterParagraphs.join("\n\n");
const particles = Array.from({ length: 30 }, (_, index) => index);

type Memory = (typeof memories)[number];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Suchi: A Little Love Story" },
      {
        name: "description",
        content:
          "A little birthday surprise for Suchi, filled with a love letter, favorite memories, and wishes for your happiest year yet.",
      },
      { property: "og:title", content: "Happy Birthday, Suchi: A Little Love Story" },
      {
        property: "og:description",
        content: "A little birthday surprise for Suchi, made with love.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BirthdayStory,
});

function MusicControl({
  isPlaying,
  onToggle,
}: {
  isPlaying: boolean;
  onToggle: () => void;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="music-control"
      onClick={onToggle}
      aria-label={isPlaying ? "Pause the birthday music" : "Play the birthday music"}
      aria-pressed={isPlaying}
    >
      {isPlaying ? <Volume2 aria-hidden="true" /> : <Music2 aria-hidden="true" />}
      <span>{isPlaying ? "Music on" : "Play music"}</span>
    </Button>
  );
}

function FireworksCanvas({
  reduceMotion,
  burstSignal,
}: {
  reduceMotion: boolean;
  burstSignal: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const triggerBurstRef = useRef<((count?: number) => void) | null>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type Rocket = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      targetY: number;
      color: string;
      trail: Array<{ x: number; y: number }>;
    };

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      decay: number;
      size: number;
      color: string;
      twinkle: boolean;
    };

    const palette = ["#e11d74", "#f43f5e", "#d97706", "#9333ea", "#ec4899", "#fb7185"];
    const rockets: Rocket[] = [];
    const particles: Particle[] = [];
    let animationId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const explode = (cx: number, cy: number, color: string) => {
      const secondary = palette[Math.floor(Math.random() * palette.length)];
      const isHeartBurst = Math.random() < 0.35;
      const count = isHeartBurst ? 36 : 32 + Math.floor(Math.random() * 18);

      for (let i = 0; i < count; i++) {
        let vx: number;
        let vy: number;

        if (isHeartBurst) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const scale = 0.16 + Math.random() * 0.03;
          vx = hx * scale;
          vy = hy * scale;
        } else {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
          const speed = 1.4 + Math.random() * 3.1;
          vx = Math.cos(angle) * speed;
          vy = Math.sin(angle) * speed;
        }

        particles.push({
          x: cx,
          y: cy,
          vx,
          vy,
          alpha: 0.98,
          decay: 0.01 + Math.random() * 0.008,
          size: 1.6 + Math.random() * 2,
          color: i % 3 === 0 ? secondary : color,
          twinkle: Math.random() > 0.35,
        });
      }
    };

    const launchRocket = (x?: number, targetY?: number) => {
      const startX = x ?? window.innerWidth * (0.12 + Math.random() * 0.76);
      const peakY = targetY ?? window.innerHeight * (0.14 + Math.random() * 0.34);
      const color = palette[Math.floor(Math.random() * palette.length)];

      rockets.push({
        x: startX,
        y: window.innerHeight + 10,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -(8.5 + Math.random() * 3.2),
        targetY: peakY,
        color,
        trail: [],
      });
    };

    triggerBurstRef.current = (count = 3) => {
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => launchRocket(), i * 240);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    // Initial bottom-to-top launches
    launchRocket(window.innerWidth * 0.24, window.innerHeight * 0.24);
    window.setTimeout(() => launchRocket(window.innerWidth * 0.76, window.innerHeight * 0.2), 450);

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible" && rockets.length < 4 && particles.length < 220) {
        launchRocket();
      }
    }, 1900);

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.985;

        // Draw glowing ascending rocket trail
        for (let t = 0; t < r.trail.length; t++) {
          const point = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.save();
          ctx.globalAlpha = ratio * 0.75;
          ctx.fillStyle = r.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = r.color;
          ctx.beginPath();
          ctx.arc(point.x, point.y, 1.3 + ratio * 1.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (r.y <= r.targetY || r.vy > -1.8) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + 0.032;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.65 + Math.random() * 0.35 : 1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.clearInterval(intervalId);
      window.removeEventListener("resize", resize);
      triggerBurstRef.current = null;
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (burstSignal > 0) {
      triggerBurstRef.current?.(3);
    }
  }, [burstSignal]);

  if (reduceMotion) return null;
  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
}

function BirthdayStory() {
  const reduceMotion = useReducedMotion() ?? false;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const voiceRef = useRef<HTMLAudioElement | null>(null);
  const userPausedMusicRef = useRef(false);
  const revealTimeout = useRef<number | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const [voiceCurrentTime, setVoiceCurrentTime] = useState(0);
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [letterStarted, setLetterStarted] = useState(false);
  const [letterProgress, setLetterProgress] = useState(0);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [revealedMemories, setRevealedMemories] = useState<Record<number, boolean>>({});
  const [wishMade, setWishMade] = useState(false);
  const [wishCount, setWishCount] = useState(0);

  useEffect(() => {
    if (!hasEntered || !letterStarted || letterProgress >= fullLetter.length) return;

    const timeout = window.setTimeout(
      () => {
        setLetterProgress((current) => Math.min(current + (reduceMotion ? 3 : 2), fullLetter.length));
      },
      reduceMotion ? 1 : 18,
    );

    return () => window.clearTimeout(timeout);
  }, [hasEntered, letterStarted, letterProgress, reduceMotion]);

  useEffect(() => {
    if (!selectedMemory) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMemory(null);
      if (event.key === "ArrowRight") changeMemory(1);
      if (event.key === "ArrowLeft") changeMemory(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMemory]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const tryAutoPlay = async () => {
      if (userPausedMusicRef.current) return;
      if (voiceRef.current && !voiceRef.current.paused) return;
      if (!audio.paused) return;
      try {
        await audio.play();
      } catch {
        // Browser blocked autoplay until first user gesture
      }
    };

    void tryAutoPlay();

    const handleFirstInteraction = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(".voice-play-button") || target?.closest(".music-control")) {
        return;
      }
      void tryAutoPlay();
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    window.addEventListener("keydown", handleFirstInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  useEffect(
    () => () => {
      if (revealTimeout.current !== null) window.clearTimeout(revealTimeout.current);
    },
    [],
  );

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedMusicRef.current = false;
      if (voiceRef.current && !voiceRef.current.paused) {
        voiceRef.current.pause();
        setIsVoicePlaying(false);
      }
      try {
        await audio.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      userPausedMusicRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  };

  const openSurprise = () => {
    if (envelopeOpen) return;
    if (!userPausedMusicRef.current && audioRef.current && audioRef.current.paused) {
      void audioRef.current.play().catch(() => {});
    }
    setEnvelopeOpen(true);
    revealTimeout.current = window.setTimeout(() => {
      setHasEntered(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, reduceMotion ? 150 : 950);
  };

  const changeMemory = (direction: number) => {
    setSelectedMemory((current) => {
      if (!current) return null;
      const currentIndex = memories.findIndex((memory) => memory.src === current.src);
      const nextIndex = (currentIndex + direction + memories.length) % memories.length;
      return memories[nextIndex] ?? current;
    });
  };

  const replayStory = () => {
    if (revealTimeout.current !== null) window.clearTimeout(revealTimeout.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setSelectedMemory(null);
    setWishMade(false);
    setWishCount(0);
    setLetterStarted(false);
    setLetterProgress(0);
    setEnvelopeOpen(false);
    setHasEntered(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleVoiceNote = async () => {
    const voice = voiceRef.current;
    if (!voice) return;

    if (voice.paused) {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      try {
        await voice.play();
      } catch {
        setIsVoicePlaying(false);
      }
      return;
    }

    voice.pause();
  };

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const makeWish = () => {
    setWishMade(true);
    setWishCount((current) => current + 1);
  };

  return (
    <div className="birthday-experience">
      <FireworksCanvas reduceMotion={reduceMotion} burstSignal={wishCount + (hasEntered ? 1 : 0)} />
      <audio
        ref={audioRef}
        src={birthdayMusic}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <main className="love-story" aria-hidden={!hasEntered} inert={!hasEntered}>
        <div className="ambient-hearts" aria-hidden="true">
          <span className="ambient-heart ambient-heart-a">❤️</span>
          <span className="ambient-heart ambient-heart-b">✨</span>
          <span className="ambient-heart ambient-heart-c">💖</span>
          <span className="ambient-heart ambient-heart-d">🌸</span>
          <span className="ambient-heart ambient-heart-e">💕</span>
          <span className="ambient-heart ambient-heart-f">✦</span>
          <span className="ambient-heart ambient-heart-g">❤️</span>
          <span className="ambient-heart ambient-heart-h">✨</span>
          <span className="ambient-heart ambient-heart-i">💗</span>
          <span className="ambient-heart ambient-heart-j">🎂</span>
        </div>

        <header className="site-header">
          <a className="brand-mark" href="#top" aria-label="Back to the birthday beginning">
            <span className="brand-heart"><Heart fill="currentColor" aria-hidden="true" /></span>
            <span className="brand-copy">a little love story</span>
          </a>
          <nav className="story-nav" aria-label="Birthday story sections">
            <a href="#letter">The letter</a>
            <a href="#voice">Voice note</a>
            <a href="#memories">Our moments</a>
            <a href="#timeline">How it started</a>
            <a href="#wish">Your wish</a>
          </nav>
          <MusicControl isPlaying={isPlaying} onToggle={toggleMusic} />
        </header>

        <section className="story-hero" id="top">
          <div className="hero-copy">
            <motion.p
              className="hero-kicker"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.15 }}
            >
              <span className="tiny-star">✦</span> a day made for you 🌸
            </motion.p>
            <motion.h1
              className="hero-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.75, delay: 0.25 }}
            >
              Happy Birthday,
              <span>Suchi <Heart className="heading-heart" fill="currentColor" aria-label="with love" /></span>
            </motion.h1>
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.4 }}
            >
              Today is all about you, the most beautiful part of my world.
            </motion.p>
            <div className="hero-signoff"><span /> with all my love, always</div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, delay: 0.2 }}
          >
            <motion.div
              className="hero-heart-stage"
              animate={reduceMotion ? { y: 0, rotate: 0 } : { y: [0, -8, 0], rotate: [0, 0.7, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg className="sr-only" width="0" height="0" aria-hidden="true">
                <defs>
                  <clipPath id="hero-heart-clip" clipPathUnits="objectBoundingBox">
                    <path d="M0.5,0.94 C0.46,0.9 0.04,0.64 0.04,0.33 C0.04,0.14 0.2,0.04 0.36,0.08 C0.43,0.1 0.48,0.16 0.5,0.22 C0.52,0.16 0.57,0.1 0.64,0.08 C0.8,0.04 0.96,0.14 0.96,0.33 C0.96,0.64 0.54,0.9 0.5,0.94 Z" />
                  </clipPath>
                </defs>
              </svg>
              <div className="hero-heart-frame">
                <div className="hero-photo-wrap">
                  <img
                    className="hero-photo"
                    src={suchi5}
                    alt="Suchi smiling in bright pink on a sunlit afternoon"
                    fetchPriority="high"
                  />
                  <div className="hero-photo-wash" aria-hidden="true" />
                </div>
                <svg
                  className="hero-heart-outline"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M50,94 C46,90 4,64 4,33 C4,14 20,4 36,8 C43,10 48,16 50,22 C52,16 57,10 64,8 C80,4 96,14 96,33 C96,64 54,90 50,94 Z" />
                </svg>
              </div>
              <div className="hero-image-caption">
                <span>for your brightest year yet</span>
                <Heart fill="currentColor" aria-hidden="true" />
              </div>
            </motion.div>
            <span className="hero-orbit hero-orbit-one" aria-hidden="true" />
            <span className="hero-orbit hero-orbit-two" aria-hidden="true" />
            <span className="hero-balloon hero-balloon-one" aria-hidden="true" />
            <span className="hero-balloon hero-balloon-two" aria-hidden="true" />
            <span className="hero-petal" aria-hidden="true">✿</span>
            <span className="hero-spark hero-spark-one" aria-hidden="true">✦</span>
            <span className="hero-spark hero-spark-two" aria-hidden="true">✧</span>
          </motion.div>
          <a className="scroll-cue" href="#letter" aria-label="Continue to the love letter">
            <span>the story continues</span><ArrowDown aria-hidden="true" />
          </a>
        </section>

        <motion.section
          className="letter-section story-section"
          id="letter"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.28 }}
          onViewportEnter={() => setLetterStarted(true)}
          variants={{ hidden: {}, visible: {} }}
        >
          <div className="section-heading-block">
            <p className="section-kicker">a few words from my heart 💌</p>
            <h2 className="section-heading">A Little Letter From My Heart</h2>
          </div>
          <motion.div
            className="letter-paper"
            initial={{ opacity: 0, y: 25, rotate: -1.2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.28 }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
          >
            <span className="letter-flower letter-flower-one" aria-hidden="true">✿</span>
            <span className="letter-flower letter-flower-two" aria-hidden="true">✦</span>
            <div className="letter-text" aria-hidden="true">
              <span className="letter-greeting">{fullLetter.slice(0, letterProgress).slice(0, letterParagraphs[0].length)}</span>{fullLetter.slice(0, letterProgress).slice(letterParagraphs[0].length)}
              {letterProgress < fullLetter.length && <span className="typing-cursor" />}
            </div>
            <span className="sr-only">{fullLetter}</span>
            <div className="letter-signature">always yours <Heart fill="currentColor" aria-hidden="true" /></div>
          </motion.div>
        </motion.section>

        <section className="voice-section story-section" id="voice">
          <div className="section-heading-block">
            <p className="section-kicker">close your eyes &amp; press play 🎧</p>
            <h2 className="section-heading">A Little Voice Note For You</h2>
          </div>
          <motion.div
            className="voice-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
          >
            <p className="voice-intro">
              Some feelings are better heard than read. Put on your headphones, close your eyes, and let
              this shayari say what my heart feels for you.
            </p>
            <audio
              ref={voiceRef}
              src={voiceNote}
              preload="metadata"
              onPlay={() => setIsVoicePlaying(true)}
              onPause={() => setIsVoicePlaying(false)}
              onEnded={() => {
                setIsVoicePlaying(false);
                setVoiceCurrentTime(0);
              }}
              onTimeUpdate={(event) => setVoiceCurrentTime(event.currentTarget.currentTime)}
              onLoadedMetadata={(event) => setVoiceDuration(event.currentTarget.duration)}
            />
            <div className="voice-player">
              <button
                type="button"
                className={`voice-play-button${isVoicePlaying ? " is-playing" : ""}`}
                onClick={toggleVoiceNote}
                aria-label={isVoicePlaying ? "Pause voice note" : "Play voice note"}
              >
                {isVoicePlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              </button>
              <div className="voice-track">
                <div className="voice-track-top">
                  <span className="voice-label">
                    <Mic aria-hidden="true" /> For Suchi, from my heart
                  </span>
                  <span className="voice-time">
                    {formatTime(voiceCurrentTime)} / {formatTime(voiceDuration)}
                  </span>
                </div>
                <div className={`voice-bars${isVoicePlaying ? " is-playing" : ""}`} aria-hidden="true">
                  {Array.from({ length: 24 }, (_, index) => {
                    const progress = voiceDuration > 0 ? voiceCurrentTime / voiceDuration : 0;
                    const isActive = index / 24 <= progress;
                    return (
                      <span
                        key={index}
                        className={`voice-bar${isActive ? " is-active" : ""}`}
                        style={{ animationDelay: `${(index % 6) * 0.12}s` }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
            <p className="voice-hint">
              {isVoicePlaying ? "Listening… background music paused for you" : "Tap play whenever you’re ready"}
            </p>
          </motion.div>
        </section>

        <section className="memories-section story-section" id="memories">
          <div className="memories-heading section-heading-block">
            <div>
              <p className="section-kicker">every photo is a story I love to revisit 📸</p>
              <h2 className="section-heading memories-title">Every Picture Tells Me Why I Love You</h2>
            </div>
            <span className="gallery-asterisk" aria-hidden="true">✳</span>
          </div>
          <div className="gallery-grid">
            {memories.map((memory, index) => {
              const isRevealed = Boolean(revealedMemories[index]);
              return (
                <motion.div
                  key={memory.src}
                  className="gallery-item"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: reduceMotion ? 0 : 0.65, delay: index * 0.08 }}
                >
                  <button
                    type="button"
                    className={`memory-flip-card${isRevealed ? " is-flipped" : ""}`}
                    onClick={() =>
                      setRevealedMemories((current) => ({
                        ...current,
                        [index]: !current[index],
                      }))
                    }
                    aria-pressed={isRevealed}
                    aria-label={
                      isRevealed
                        ? `Hide memory ${index + 1}`
                        : `Reveal memory ${index + 1}: ${memory.caption}`
                    }
                  >
                    <span className="memory-flip-inner">
                      <span className="memory-face memory-face-back">
                        <span className="memory-back-emblem" aria-hidden="true">
                          {index % 2 === 0 ? <Heart fill="currentColor" /> : <Sparkles />}
                        </span>
                        <span className="memory-back-title">{memory.label}</span>
                      </span>
                      <span className="memory-face memory-face-front">
                        <span className="memory-image-frame">
                          <img className="memory-image" src={memory.src} alt={memory.alt} loading="lazy" />
                        </span>
                        <span className="memory-card-meta">
                          <span className="memory-index">0{index + 1}</span>
                          <span className="memory-caption">{memory.caption}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
          <p className="memory-footnote">a little collection of the things that feel like us</p>
        </section>

        <section className="timeline-section story-section" id="timeline">
          <div className="section-heading-block">
            <p className="section-kicker">our journey together 💞</p>
            <h2 className="section-heading">How it All Started</h2>
          </div>
          <div className="timeline-track">
            {timelineMoments.map((moment, index) => {
              const side = index % 2 === 0 ? "left" : "right";
              return (
                <motion.div
                  key={moment.title}
                  className={`timeline-row timeline-row-${side}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: reduceMotion ? 0 : 0.6, delay: index * 0.08 }}
                >
                  <div className="timeline-card">
                    <h3>{moment.title}</h3>
                    <p>{moment.description}</p>
                  </div>
                  <span className="timeline-node" aria-hidden="true">
                    <Heart fill="currentColor" />
                  </span>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="special-section story-section" id="special">
          <motion.div
            className="special-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduceMotion ? 0 : 0.75 }}
          >
            <h2 className="section-heading">Why My Feelings Increase Day by Day 💗</h2>
            <p className="special-text">
              Every day I discover something new that makes me fall for you a little more. Your{" "}
              <em>smile</em> brightens my hardest days, your <em>kindness</em> makes my heart feel safe, and your{" "}
              <em>childlike heart</em> reminds me what real happiness looks like. The more time I spend with you,
              the more I notice how special you are, and my feelings for you grow deeper every day.
            </p>
            <span className="special-heart" aria-hidden="true">
              <Heart fill="currentColor" />
            </span>
          </motion.div>
        </section>

        <section className="reasons-section story-section" id="reasons">
          <div className="section-heading-block">
            <p className="section-kicker">if I had all day, I’d still need more ✨</p>
            <h2 className="section-heading">Reasons Why You Are Special</h2>
          </div>
          <div className="reasons-grid">
            {reasons.map((reason, index) => (
              <motion.article
                className="reason-item"
                key={reason}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 0.5, delay: index * 0.08 }}
              >
                <span className="reason-number">0{index + 1}</span>
                <p>{reason}</p>
                <Heart className="reason-heart" fill="currentColor" aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </section>

        <section className="wish-section story-section" id="wish">
          <div className="wish-glow wish-glow-left" aria-hidden="true" />
          <div className="wish-glow wish-glow-right" aria-hidden="true" />
          <div className="wish-content">
            <p className="section-kicker">close your eyes for a second 🌠</p>
            <h2 className="section-heading">Make a Wish, My Love</h2>
            <p className="wish-invitation">One little wish, sent into the stars just for you.</p>
            <div className="wish-heart-wrap">
              <span className="wish-heart-halo" aria-hidden="true" />
              <motion.div
                animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.06, 1] }}
                transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="wish-heart-button"
                  onClick={makeWish}
                  aria-label="Make your birthday wish"
                  aria-pressed={wishMade}
                >
                  <Heart fill="currentColor" aria-hidden="true" />
                </Button>
              </motion.div>
              <AnimatePresence mode="wait">
                {wishCount > 0 && (
                  <motion.div
                    className="wish-particles"
                    key={wishCount}
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {particles.map((particle) => {
                      const xTravel = Math.sin(particle * 1.7) * 120;
                      const yTravel = -70 - (particle % 6) * 25;
                      const sparkleClass =
                        particle % 3 === 0
                          ? "wish-sparkle-gold"
                          : particle % 3 === 1
                            ? "wish-sparkle-rose"
                            : "wish-sparkle-lavender";
                      return (
                        <motion.span
                          className={`wish-sparkle ${sparkleClass}`}
                          key={`${wishCount}-${particle}`}
                          initial={{ opacity: 0, scale: 0.2, x: 0, y: 0, rotate: 0 }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0.3, 1, 0.5],
                            x: xTravel,
                            y: yTravel,
                            rotate: particle * 16,
                          }}
                          transition={{ duration: reduceMotion ? 0.2 : 1.9, delay: particle * 0.012 }}
                        >
                          {particle % 4 === 0 ? "♡" : "✦"}
                        </motion.span>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <AnimatePresence>
              {wishMade && (
                <motion.p
                  className="wish-message"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: reduceMotion ? 0 : 0.55 }}
                >
                  May every dream in your heart come true. May life always give you reasons to smile.
                  You deserve all the beautiful things in this world.
                </motion.p>
              )}
            </AnimatePresence>
            <p className="wish-footnote"><Sparkles aria-hidden="true" /> wish sent with all my heart</p>
          </div>
        </section>

        <section className="final-section story-section" id="last">
          <span className="final-ornament final-ornament-left" aria-hidden="true">✦</span>
          <span className="final-ornament final-ornament-right" aria-hidden="true">✧</span>
          <p className="section-kicker">one last thing... 🎀</p>
          <h2 className="section-heading">You are my favorite notification, my happiest thought, and one of my most beautiful reasons to smile.</h2>
                  <p className="final-birthday">Happy Birthday Once Again, Suchi 🎂 <Heart fill="currentColor" aria-label="with love" /></p>
          <motion.div
            className="final-heart"
            animate={reduceMotion ? { scale: 1, rotate: 0 } : { scale: [1, 1.09, 1], rotate: [0, -3, 3, 0] }}
            transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <Heart fill="currentColor" />
          </motion.div>
          <Button type="button" variant="outline" size="lg" className="replay-button" onClick={replayStory}>
            Replay Our Little Love Story <RotateCcw aria-hidden="true" />
          </Button>
        </section>

        <footer className="story-footer">
          <span>made with all my love</span>
          <Heart fill="currentColor" aria-hidden="true" />
          <span>for Suchi 🌹</span>
        </footer>
      </main>

      <AnimatePresence>
        {!hasEntered && (
          <motion.section
            className="welcome-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.025 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.7 }}
            aria-label="Birthday surprise welcome"
          >
            <div className="welcome-orbit welcome-orbit-a" aria-hidden="true" />
            <div className="welcome-orbit welcome-orbit-b" aria-hidden="true" />
            <div className="welcome-roses" aria-hidden="true">
              <span className="welcome-rose welcome-rose-1">🌹</span>
              <span className="welcome-rose welcome-rose-2">🌸</span>
              <span className="welcome-rose welcome-rose-3">🌹</span>
              <span className="welcome-rose welcome-rose-4">🌺</span>
              <span className="welcome-rose welcome-rose-5">🌸</span>
              <span className="welcome-rose welcome-rose-6">🌹</span>
              <span className="welcome-rose welcome-rose-7">✨</span>
              <span className="welcome-rose welcome-rose-8">💖</span>
            </div>
            <div className="welcome-stars" aria-hidden="true">
              <span>✦</span><span>✧</span><span>✦</span><span>✳</span><span>✧</span><span>✦</span>
            </div>
            <div className="welcome-topline">
              <span className="welcome-brand"><Heart fill="currentColor" aria-hidden="true" /> just for you</span>
              <MusicControl isPlaying={isPlaying} onToggle={toggleMusic} />
            </div>
            <div className="welcome-inner">
              <motion.div
                className="welcome-rose-crest"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.1 }}
                aria-hidden="true"
              >
                🌹
              </motion.div>
              <motion.p
                className="welcome-kicker"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.2 }}
              >
                a little surprise, from me to you 🎁
              </motion.p>
              <motion.h1
                className="welcome-heading"
                initial={{ opacity: 0, y: 22, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.85, delay: 0.32 }}
              >
                Hey Beautiful,
                <span>Suchi <Heart fill="currentColor" aria-label="with love" /></span>
              </motion.h1>
              <motion.p
                className="welcome-subtitle"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.48 }}
              >
                I have created something special for you...
              </motion.p>

              <motion.div
                className={`envelope-scene${envelopeOpen ? " envelope-is-open" : ""}`}
                initial={{ opacity: 0, scale: 0.88, y: 24 }}
                animate={
                  reduceMotion
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 1, scale: 1, y: [0, -7, 0] }
                }
                transition={{
                  opacity: { duration: 0.75, delay: 0.58 },
                  scale: { duration: 0.75, delay: 0.58 },
                  y: { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
                }}
                aria-hidden="true"
              >
                <span className="envelope-glow" />
                <div className="envelope-shell">
                  <div className="envelope-paper"><Heart fill="currentColor" /></div>
                  <div className="envelope-front" />
                  <div className="envelope-flap" />
                  <span className="envelope-seal"><Heart fill="currentColor" /></span>
                </div>
                <span className="envelope-spark envelope-spark-one">🌹</span>
                <span className="envelope-spark envelope-spark-two">✧</span>
                <span className="envelope-spark envelope-spark-three">🌸</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.65, delay: 0.8 }}
              >
                <Button
                  type="button"
                  size="lg"
                  className="open-surprise-button"
                  onClick={openSurprise}
                  disabled={envelopeOpen}
                >
                  {envelopeOpen ? "Opening your surprise…" : "Open Your Surprise"}
                  <Heart fill="currentColor" aria-hidden="true" />
                </Button>
              </motion.div>
            </div>
            <p className="welcome-footer">a little love, made just for Suchi 💝</p>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Memory photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedMemory(null);
            }}
          >
            <motion.div
              className="lightbox-shell"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="lightbox-close"
                onClick={() => setSelectedMemory(null)}
                aria-label="Close photo"
                title="Close photo"
              >
                <X aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="lightbox-step lightbox-previous"
                onClick={() => changeMemory(-1)}
                aria-label="Previous photo"
                title="Previous photo"
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
              <img className="lightbox-image" src={selectedMemory.src} alt={selectedMemory.alt} />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="lightbox-step lightbox-next"
                onClick={() => changeMemory(1)}
                aria-label="Next photo"
                title="Next photo"
              >
                <ChevronRight aria-hidden="true" />
              </Button>
              <p className="lightbox-caption">{selectedMemory.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
