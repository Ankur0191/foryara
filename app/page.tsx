"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const reasons = [
  {
    icon: "☾",
    title: "Your presence",
    copy: "Even from far away, you have a way of making a moment feel softer.",
  },
  {
    icon: "✧",
    title: "Our conversations",
    copy: "Those little exchanges that turn an ordinary day into one worth remembering.",
  },
  {
    icon: "♡",
    title: "Your own world",
    copy: "Your thoughts, your stories, and all the little things that make you uniquely you.",
  },
];

type FloatingHeart = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rotate: number;
  size: number;
  delay: number;
  glyph: string;
};

const ambientHearts = [
  { left: "8%", top: "17%", delay: "0s", duration: "19s", size: 13 },
  { left: "18%", top: "67%", delay: "-7s", duration: "23s", size: 10 },
  { left: "79%", top: "21%", delay: "-11s", duration: "21s", size: 15 },
  { left: "91%", top: "58%", delay: "-4s", duration: "25s", size: 11 },
  { left: "61%", top: "83%", delay: "-15s", duration: "22s", size: 9 },
  { left: "37%", top: "8%", delay: "-9s", duration: "24s", size: 12 },
];

export default function Home() {
  const [openReason, setOpenReason] = useState<number | null>(null);
  const [finalOpen, setFinalOpen] = useState(false);
  const [musicState, setMusicState] = useState<"off" | "on" | "unavailable">("off");
  const [petalBurst, setPetalBurst] = useState(0);
  const [clickHearts, setClickHearts] = useState<FloatingHeart[]>([]);
  const musicRef = useRef<HTMLAudioElement>(null);
  const particleId = useRef(0);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-no-heart-burst]")) return;

      const count = 7;
      const burst: FloatingHeart[] = Array.from({ length: count }, (_, index) => {
        const angle = (Math.PI * 2 * index) / count + Math.random() * 0.45;
        const distance = 34 + Math.random() * 78;
        const id = ++particleId.current;
        return {
          id,
          x: event.clientX,
          y: event.clientY,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance - 24,
          rotate: Math.round(Math.random() * 65 - 32),
          size: 12 + Math.random() * 13,
          delay: Math.random() * 90,
          glyph: Math.random() > 0.24 ? "♥" : "♡",
        };
      });

      setClickHearts((current) => [...current.slice(-55), ...burst]);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    if (!petalBurst) return;
    const timeout = window.setTimeout(() => setPetalBurst(0), 1200);
    return () => window.clearTimeout(timeout);
  }, [petalBurst]);

  async function toggleMusic() {
    const audio = musicRef.current;
    if (!audio) return;
    if (musicState === "on") {
      audio.pause();
      setMusicState("off");
      return;
    }
    try {
      await audio.play();
      setMusicState("on");
    } catch {
      setMusicState("unavailable");
    }
  }

  function revealFinalNote() {
    setFinalOpen((current) => !current);
    setPetalBurst((current) => current + 1);
  }

  return (
    <>
      <div className="ambient" aria-hidden="true">
        <div className="orb orbOne" />
        <div className="orb orbTwo" />
        {ambientHearts.map((heart, index) => (
          <span
            className="ambientHeart"
            key={index}
            style={{
              left: heart.left,
              top: heart.top,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
              fontSize: heart.size,
            }}
          >
            {index % 2 === 0 ? "♡" : "♥"}
          </span>
        ))}
      </div>

      <div className="clickHeartLayer" aria-hidden="true">
        {clickHearts.map((heart) => (
          <span
            className="clickHeart"
            key={heart.id}
            onAnimationEnd={() =>
              setClickHearts((current) => current.filter((item) => item.id !== heart.id))
            }
            style={
              {
                left: heart.x,
                top: heart.y,
                "--heart-dx": `${heart.dx}px`,
                "--heart-dy": `${heart.dy}px`,
                "--heart-rotate": `${heart.rotate}deg`,
                "--heart-delay": `${heart.delay}ms`,
                fontSize: heart.size,
              } as CSSProperties
            }
          >
            {heart.glyph}
          </span>
        ))}
      </div>

      <header className="topbar">
        <a className="brand" href="#home" aria-label="For Yara, with love">for Yara, with love</a>
        <button
          className="sound"
          type="button"
          onClick={toggleMusic}
          aria-label={musicState === "on" ? "Pause background music" : "Play background music"}
        >
          <span className="dot" />
          <span>
            {musicState === "on"
              ? "A little music · on"
              : musicState === "unavailable"
                ? "Add your music track"
                : "A little music · off"}
          </span>
        </button>
      </header>

      {/* Add a licensed MP3 at public/arabic-oud.mp3 to activate the background music control. */}
      <audio ref={musicRef} loop preload="none">
        <source src="/arabic-oud.mp3" type="audio/mpeg" />
      </audio>

      <main>
        <section className="hero" id="home">
          <div className="heroInner">
            <p className="eyebrow">A little story, made just for you</p>
            <h1>Dear <em>Yara.</em></h1>
            <p className="heroSub">
              Some meetings feel like a quiet answer
              <br />
              to a question the heart never knew how to ask.
            </p>
            <button
              className="begin"
              type="button"
              onClick={() => document.getElementById("chapter-one")?.scrollIntoView({ behavior: "smooth" })}
            >
              Come a little closer <span className="arrow">↗</span>
            </button>
          </div>
          <div className="scrollHint">there&apos;s something I want you to know</div>
        </section>

        <section className="story" id="chapter-one">
          <div className="reveal">
            <div className="chapter">01 — A curious little beginning</div>
            <h2>Of all the people in this world,<br /><em>our paths crossed.</em></h2>
            <div className="copy">
              <p>Isn&apos;t that a beautiful thought?</p>
              <p>
                Somewhere among all the ordinary days, all the places, all the conversations
                that could have happened… there was this one moment when you and I found each other.
              </p>
              <p>I don&apos;t know what the universe calls that. I only know I&apos;m glad it happened.</p>
            </div>
            <div className="ornament">✧</div>
          </div>
        </section>

        <section className="story">
          <div className="reveal">
            <div className="chapter">02 — Little things, big feelings</div>
            <h2>You made an ordinary day<br />feel a little more <em>golden.</em></h2>
            <div className="copy">
              <p>It&apos;s strange how a person can become a bright thought in the middle of a busy day.</p>
              <p>
                A message can make you smile. A conversation can make time disappear. And suddenly,
                somewhere in your day, there&apos;s a little space that belongs to them.
              </p>
              <p>That&apos;s what knowing you has felt like to me.</p>
            </div>
          </div>

          <div className="reasons reveal">
            {reasons.map((reason, index) => (
              <button
                className={`reason ${openReason === index ? "open" : ""}`}
                type="button"
                key={reason.title}
                onClick={() => setOpenReason(openReason === index ? null : index)}
                aria-expanded={openReason === index}
              >
                <span className="symbol">{reason.icon}</span>
                <span className="reasonTitle">{reason.title}</span>
                <span className="reasonCopy">{reason.copy}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="story">
          <div className="reveal">
            <div className="chapter">03 — A note from my heart</div>
            <h2>Something I wanted to say<br /><em>properly.</em></h2>
            <article className="letterWrap">
              <div className="letterTop">A letter for Yara · written with care</div>
              <div className="letter">
                <p>Dear Yara,</p>
                <p>
                  I don&apos;t think I say this enough, but I&apos;m genuinely so happy that you came into my life.
                </p>
                <p>
                  Out of all the unexpected things that can happen, meeting you is one I feel grateful for.
                  You brought a new kind of warmth into my days — something gentle, something I find myself smiling about.
                </p>
                <p>
                  I hope you know that I appreciate you. Not just the conversations we have, but the person you are,
                  the world you carry inside you, and the little pieces of yourself you share with me.
                </p>
                <p>
                  I don&apos;t need this message to be grand or perfect. I just wanted you to know that your presence
                  has made me happy, and that I&apos;m really, truly glad we met.
                </p>
                <p>Thank you for being you, Yara.</p>
                <div className="signature">With a very happy heart, ♥</div>
              </div>
            </article>
          </div>
        </section>

        <section className="story">
          <div className="reveal moment">
            <div className="chapter">04 — A little poetry</div>
            <div className="arabic" lang="ar" dir="rtl">
              ما أجملَ أن نلتقيَ صدفةً،<br />فتُصبحَ الصدفةُ أجملَ أقداري.
            </div>
            <p className="translation">
              “How beautiful it is to meet by chance,
              <br />and find that chance becoming one of life&apos;s loveliest gifts.”
            </p>
            <div className="smallNote">A thought, just for you</div>
          </div>
        </section>

        <section className="final">
          <div className="finalInner reveal">
            <div className="chapter">05 — And one last thing</div>
            <h2>I&apos;m glad the world<br />led me to <em>you.</em></h2>
            <p>
              Whatever tomorrow looks like, I hope this little corner of the internet reminds you
              that somewhere, someone is smiling because your paths crossed.
            </p>
            <button
              className={`heartButton ${finalOpen ? "loved" : ""}`}
              type="button"
              onClick={revealFinalNote}
              aria-expanded={finalOpen}
              aria-label="Open the final note"
            >
              {finalOpen ? "♥" : "♡"}
            </button>
            <div className={`after ${finalOpen ? "show" : ""}`} aria-live="polite">
              Thank you for meeting me, Yara.
              <br />
              It means more than these little words can say. ♥
            </div>
          </div>
          {petalBurst > 0 && (
            <div className="petalLayer" aria-hidden="true">
              {Array.from({ length: 28 }, (_, index) => (
                <span
                  className="petal"
                  key={`${petalBurst}-${index}`}
                  style={{
                    left: `${(index * 37 + 11) % 100}%`,
                    animationDelay: `${(index % 7) * 0.08}s`,
                    animationDuration: `${5 + (index % 5)}s`,
                  }}
                >
                  {index % 2 === 0 ? "♥" : "♡"}
                </span>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>made with a little tenderness · just for yara</footer>
      <div className="musicHint">Best enjoyed with the music on ♡</div>
    </>
  );
}
