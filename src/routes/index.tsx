import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Music2,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import birthdayCake from "@/assets/memory-birthday-cake.jpg";
import gardenRose from "@/assets/memory-garden-rose.jpg";
import loveLetter from "@/assets/memory-love-letter.jpg";
import twilightGarden from "@/assets/memory-twilight-garden.jpg";
import birthdayMusic from "@/assets/romantic-instrumental.mp3";

const memories = [
  {
    src: birthdayCake,
    alt: "A rose-pink birthday cake glowing in candlelight",
    caption: "A little celebration, made for you.",
  },
  {
    src: gardenRose,
    alt: "A soft pink garden rose beside a sunlit window",
    caption: "A soft reminder that you’re loved.",
  },
  {
    src: loveLetter,
    alt: "An ivory letter and rose petal in the afternoon light",
    caption: "Every word starts with you.",
  },
  {
    src: twilightGarden,
    alt: "A rose garden path twinkling softly at dusk",
    caption: "More beautiful moments, always.",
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

const letterParagraphs = [
  "On your special day, I just want you to know how incredibly special you are to me. Your smile makes my days brighter, your happiness means everything to me, and every moment with you becomes a beautiful memory.",
  "I may not always have the perfect words to express my feelings, but I hope you always know how much you mean to me.",
  "I wish you endless happiness, success, beautiful memories, and everything your heart desires.",
  "Keep smiling, keep shining, and never stop being the wonderful person you are.",
  "Happy Birthday, My Princess! ❤️",
];

const fullLetter = letterParagraphs.join("\n\n");
const particles = Array.from({ length: 30 }, (_, index) => index);

type Memory = (typeof memories)[number];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Suchi — A Little Love Story" },
      {
        name: "description",
        content:
          "A little birthday surprise for Suchi, filled with a love letter, favorite memories, and wishes for her happiest year yet.",
      },
      { property: "og:title", content: "Happy Birthday, Suchi — A Little Love Story" },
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

function BirthdayStory() {
  const reduceMotion = useReducedMotion() ?? false;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const revealTimeout = useRef<number | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [letterStarted, setLetterStarted] = useState(false);
  const [letterProgress, setLetterProgress] = useState(0);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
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
      try {
        await audio.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const openSurprise = () => {
    if (envelopeOpen) return;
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

  const makeWish = () => {
    setWishMade(true);
    setWishCount((current) => current + 1);
  };

  return (
    <div className="birthday-experience">
      <audio
        ref={audioRef}
        src={birthdayMusic}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <main className="love-story" aria-hidden={!hasEntered} inert={!hasEntered}>
        <div className="ambient-hearts" aria-hidden="true">
          <span className="ambient-heart ambient-heart-a"><Heart fill="currentColor" /></span>
          <span className="ambient-heart ambient-heart-b"><Heart fill="currentColor" /></span>
          <span className="ambient-heart ambient-heart-c"><Heart fill="currentColor" /></span>
          <span className="ambient-heart ambient-heart-d"><Heart fill="currentColor" /></span>
          <span className="ambient-heart ambient-heart-e"><Heart fill="currentColor" /></span>
        </div>

        <header className="site-header">
          <a className="brand-mark" href="#top" aria-label="Back to the birthday beginning">
            <span className="brand-heart"><Heart fill="currentColor" aria-hidden="true" /></span>
            <span className="brand-copy">a little love story</span>
          </a>
          <nav className="story-nav" aria-label="Birthday story sections">
            <a href="#letter">The letter</a>
            <a href="#memories">Our moments</a>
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
              <span className="tiny-star">✦</span> a day made for you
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
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.55 }}
            >
              <Button asChild size="lg" className="wish-cta">
                <a href="#wish">
                  Make a Wish <Sparkles aria-hidden="true" />
                </a>
              </Button>
              <a className="letter-link" href="#letter">
                There’s a little letter <ArrowDown aria-hidden="true" />
              </a>
            </motion.div>
            <div className="hero-signoff"><span /> with all my love, always</div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, delay: 0.2 }}
          >
            <motion.div
              className="hero-photo-wrap"
              animate={reduceMotion ? { y: 0, rotate: 0 } : { y: [0, -8, 0], rotate: [0, 0.7, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                className="hero-photo"
                src={birthdayCake}
                alt="A pink birthday cake glowing with three candle flames"
                fetchPriority="high"
              />
              <div className="hero-photo-wash" aria-hidden="true" />
              <div className="candle-shimmers" aria-hidden="true">
                <i /><i /><i />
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
            <p className="section-kicker">a few words from my heart</p>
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
              {fullLetter.slice(0, letterProgress)}
              {letterProgress < fullLetter.length && <span className="typing-cursor" />}
            </div>
            <span className="sr-only">{fullLetter}</span>
            <div className="letter-signature">always yours <Heart fill="currentColor" aria-hidden="true" /></div>
          </motion.div>
        </motion.section>

        <section className="memories-section story-section" id="memories">
          <div className="memories-heading section-heading-block">
            <div>
              <p className="section-kicker">little things I’ll always treasure</p>
              <h2 className="section-heading">Our Beautiful Memories</h2>
            </div>
            <span className="gallery-asterisk" aria-hidden="true">✳</span>
          </div>
          <div className="gallery-grid">
            {memories.map((memory, index) => (
              <motion.div
                key={memory.src}
                className="gallery-item"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 0.65, delay: index * 0.11 }}
              >
                <Button
                  type="button"
                  variant="ghost"
                  className="memory-card"
                  onClick={() => setSelectedMemory(memory)}
                  aria-label={`Open memory ${index + 1}: ${memory.caption}`}
                >
                  <span className="memory-image-frame">
                    <img className="memory-image" src={memory.src} alt={memory.alt} loading="lazy" />
                    <span className="memory-open-hint" aria-hidden="true"><Sparkles /></span>
                  </span>
                  <span className="memory-card-meta">
                    <span className="memory-index">0{index + 1}</span>
                    <span className="memory-caption">{memory.caption}</span>
                  </span>
                </Button>
              </motion.div>
            ))}
          </div>
          <p className="memory-footnote">a little collection of the things that feel like us</p>
        </section>

        <section className="reasons-section story-section" id="reasons">
          <div className="section-heading-block">
            <p className="section-kicker">if I had all day, I’d still need more</p>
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
            <p className="section-kicker">close your eyes for a second</p>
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
          <p className="section-kicker">one last thing...</p>
          <h2 className="section-heading">You are my favorite notification, my happiest thought, and one of my most beautiful reasons to smile.</h2>
          <p className="final-birthday">Happy Birthday Once Again, Suchi! <Heart fill="currentColor" aria-label="with love" /></p>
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
          <span>for Suchi</span>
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
            <div className="welcome-stars" aria-hidden="true">
              <span>✦</span><span>✧</span><span>✦</span><span>✳</span><span>✧</span><span>✦</span>
            </div>
            <div className="welcome-topline">
              <span className="welcome-brand"><Heart fill="currentColor" aria-hidden="true" /> just for you</span>
              <MusicControl isPlaying={isPlaying} onToggle={toggleMusic} />
            </div>
            <div className="welcome-inner">
              <motion.p
                className="welcome-kicker"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.2 }}
              >
                a little surprise, from me to you
              </motion.p>
              <motion.h1
                className="welcome-heading"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.35 }}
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
                initial={{ opacity: 0, scale: 0.9, y: 22 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.75, delay: 0.6 }}
                aria-hidden="true"
              >
                <span className="envelope-glow" />
                <div className="envelope-shell">
                  <div className="envelope-paper"><Heart fill="currentColor" /></div>
                  <div className="envelope-front" />
                  <div className="envelope-flap" />
                  <span className="envelope-seal"><Heart fill="currentColor" /></span>
                </div>
                <span className="envelope-spark envelope-spark-one">✦</span>
                <span className="envelope-spark envelope-spark-two">✧</span>
                <span className="envelope-spark envelope-spark-three">✳</span>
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
            <p className="welcome-footer">a little love, made just for Suchi</p>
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
