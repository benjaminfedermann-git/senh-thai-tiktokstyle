"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bookmark,
  CalendarDays,
  Heart,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Volume2,
} from "lucide-react";

const TOTAL_DURATION = 15;

const contact = {
  address: "Schönfelder Str. 12 - 34121 Kassel",
  phone: "0159 0122 6525",
  websiteLabel: "www.senh-thai-massage.com",
  websiteUrl: "https://senh-thai-massage.com/",
};

type Scene = {
  end: number;
  kicker: string;
  lines: string[];
  accent: string;
  detail: string;
  image: string;
  position: string;
  size: string;
  mood: "pain" | "release" | "brand";
};

const noTextAsset = (name: string) => `/senh/no-text/${name}.png`;

const scenes: Scene[] = [
  {
    end: 2,
    kicker: "0-2s",
    lines: ["Verspannt?", "Kopf voll?", "Energie weg?"],
    accent: "Dein Alltag zieht.",
    detail: "Alltag auf Anschlag",
    image: noTextAsset("stress-desk"),
    position: "62% 50%",
    size: "cover",
    mood: "pain",
  },
  {
    end: 4,
    kicker: "2-4s",
    lines: ["Dein Körper", "schreit nach", "einer Pause."],
    accent: "Zeit, loszulassen.",
    detail: "Traditionelle Thai-Kunst",
    image: noTextAsset("neck-pain"),
    position: "57% 50%",
    size: "cover",
    mood: "pain",
  },
  {
    end: 6,
    kicker: "4-6s",
    lines: ["Wirkliche", "Entspannung."],
    accent: "Tiefe Griffe. Ruhiger Kopf.",
    detail: "Aktive Unterstützung",
    image: noTextAsset("massage-face"),
    position: "52% 50%",
    size: "cover",
    mood: "release",
  },
  {
    end: 8,
    kicker: "6-8s",
    lines: ["Tiefe Wirkung.", "Echte Thai-Kunst."],
    accent: "Spürbar anders.",
    detail: "Mehr Beweglichkeit",
    image: noTextAsset("deep-hands"),
    position: "50% 50%",
    size: "cover",
    mood: "release",
  },
  {
    end: 10,
    kicker: "8-10s",
    lines: ["Loslassen.", "Auftanken.", "Stärker zurück."],
    accent: "15 Sekunden für deinen Unterschied.",
    detail: "Weniger Stress. Mehr du.",
    image: noTextAsset("rest-close"),
    position: "51% 50%",
    size: "cover",
    mood: "release",
  },
  {
    end: 11,
    kicker: "10-11s",
    lines: ["Mehr Energie.", "Mehr du."],
    accent: "Resilienz beginnt hier.",
    detail: "Deine Auszeit. Deine Stärke.",
    image: noTextAsset("no-text-board"),
    position: "100% 35%",
    size: "300% 400%",
    mood: "release",
  },
  {
    end: 12,
    kicker: "11-12s",
    lines: ["SENH"],
    accent: "Thai Massage",
    detail: contact.address,
    image: noTextAsset("towels-detail"),
    position: "42% 50%",
    size: "cover",
    mood: "brand",
  },
  {
    end: 13,
    kicker: "12-13s",
    lines: ["60 Min. 60 €", "90 Min. 90 €", "120 Min. 120 €"],
    accent: "Klar. Fair. Standard.",
    detail: "Auch Aroma / Öl Massage",
    image: noTextAsset("spa-table"),
    position: "54% 50%",
    size: "cover",
    mood: "brand",
  },
  {
    end: 14,
    kicker: "13-14s",
    lines: ["Jetzt Termin", "buchen!"],
    accent: "Dein Körper wird es dir danken.",
    detail: "Sichere dir deine Auszeit",
    image: noTextAsset("room-booking"),
    position: "43% 50%",
    size: "cover",
    mood: "brand",
  },
  {
    end: 15,
    kicker: "14-15s",
    lines: ["Deine Auszeit.", "Deine Energie.", "Dein Leben."],
    accent: contact.websiteLabel,
    detail: contact.address,
    image: noTextAsset("room-wide"),
    position: "54% 50%",
    size: "cover",
    mood: "brand",
  },
];

function formatTime(value: number) {
  return `00:${Math.floor(value).toString().padStart(2, "0")}`;
}

export function SenhMassagePlayer() {
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const frameRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  const activeSceneIndex = useMemo(() => {
    return scenes.findIndex((scene) => time < scene.end) === -1
      ? scenes.length - 1
      : scenes.findIndex((scene) => time < scene.end);
  }, [time]);

  const activeScene = scenes[activeSceneIndex];
  const progress = Math.min(time / TOTAL_DURATION, 1) * 100;

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastRef.current === null) {
        lastRef.current = now;
      }

      const delta = (now - lastRef.current) / 1000;
      lastRef.current = now;

      setTime((current) => {
        const next = current + delta;

        if (next >= TOTAL_DURATION) {
          setIsPlaying(false);
          return TOTAL_DURATION;
        }

        return next;
      });

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [isPlaying]);

  const togglePlayback = () => {
    if (time >= TOTAL_DURATION) {
      setTime(0);
      setIsPlaying(true);
      return;
    }

    setIsPlaying((current) => !current);
  };

  const replay = () => {
    setTime(0);
    setIsPlaying(true);
  };

  const seek = (value: string) => {
    setTime(Number(value));
    setIsPlaying(false);
  };

  return (
    <main className="senh-page">
      <section className="senh-stage-shell" aria-label="SENH Thai Massage Spot">
        <div className="senh-copy-panel">
          <div className="senh-logo-mark">
            <Image
              alt="SENH Thai Massage Logo"
              height={181}
              loading="eager"
              src="/senh/senh-logo-white.png"
              width={150}
            />
          </div>
          <p className="senh-kicker">SENH Thai Massage</p>
          <h1>15 Sekunden für deinen Unterschied.</h1>
          <p>
            Aktiv unterstützt. Bewusst losgelassen. Traditionelle Thai-Kunst
            für mehr Beweglichkeit, weniger Stress und mehr du.
          </p>
          <div className="senh-meta-grid" aria-label="Spot-Daten">
            <span>10 Szenen</span>
            <span>15 Sekunden</span>
            <span>Jetzt buchen</span>
          </div>
          <address className="senh-contact-card">
            <span>{contact.address}</span>
            <span>Tel: {contact.phone}</span>
            <a href={contact.websiteUrl}>{contact.websiteLabel}</a>
          </address>
        </div>

        <div className="senh-player-wrap">
          <div className="senh-phone">
            <div
              key={activeSceneIndex}
              className={`senh-scene senh-scene-${activeScene.mood}`}
              style={
                {
                  "--scene-image": `url(${activeScene.image})`,
                  "--scene-position": activeScene.position,
                  "--scene-size": activeScene.size,
                  "--scene-progress": `${progress}%`,
                } as React.CSSProperties
              }
            >
              <div className="senh-scene-bg" />
              <div className="senh-vignette" />
              <div className="senh-heat" />

              <Image
              alt=""
              className="senh-scene-logo"
              height={181}
              loading="eager"
              src="/senh/senh-logo-white.png"
              width={150}
            />

              <div className="senh-scene-copy">
                <span>{activeScene.detail}</span>
                <h2>
                  {activeScene.lines.map((line) => (
                    <b key={line}>{line}</b>
                  ))}
                </h2>
                <p>{activeScene.accent}</p>
              </div>

              <div className="senh-action-stack" aria-label="Social Actions">
                <button type="button" title="Gefällt mir">
                  <Heart size={28} fill="currentColor" />
                  <span>1287</span>
                </button>
                <button type="button" title="Kommentare">
                  <MessageCircle size={27} fill="currentColor" />
                  <span>36</span>
                </button>
                <button type="button" title="Speichern">
                  <Bookmark size={27} fill="currentColor" />
                  <span>156</span>
                </button>
                <button type="button" title="Teilen">
                  <Share2 size={29} fill="currentColor" />
                  <span>73</span>
                </button>
              </div>

              <div className="senh-cta-band">
                <CalendarDays size={31} />
                <div>
                  <strong>Jetzt Termin buchen!</strong>
                  <span>Deine Auszeit. Deine Stärke.</span>
                </div>
              </div>

              <div className="senh-address" aria-label="Kontakt">
                <span>{contact.address}</span>
                <span>Tel: {contact.phone}</span>
                <a href={contact.websiteUrl}>{contact.websiteLabel}</a>
              </div>
            </div>
          </div>

          <div className="senh-controls" aria-label="Videosteuerung">
            <button type="button" onClick={togglePlayback} title={isPlaying ? "Pause" : "Abspielen"}>
              {isPlaying ? <Pause size={22} /> : <Play size={22} fill="currentColor" />}
            </button>
            <span>
              {formatTime(time)} / {formatTime(TOTAL_DURATION)}
            </span>
            <input
              aria-label="Fortschritt"
              min="0"
              max={TOTAL_DURATION}
              step="0.01"
              type="range"
              value={time}
              onChange={(event) => seek(event.target.value)}
            />
            <button type="button" onClick={replay} title="Neu starten">
              <RotateCcw size={20} />
            </button>
            <button type="button" title="Ton">
              <Volume2 size={20} />
            </button>
          </div>
        </div>

        <aside className="senh-scene-rail" aria-label="Szenen">
          {scenes.map((scene, index) => (
            <button
              className={index === activeSceneIndex ? "active" : ""}
              key={`${scene.kicker}-${scene.accent}`}
              onClick={() => {
                const previousEnd = index === 0 ? 0 : scenes[index - 1].end;
                setTime(previousEnd);
                setIsPlaying(false);
              }}
              type="button"
            >
              <span>{scene.kicker}</span>
              <strong>{scene.lines[0]}</strong>
            </button>
          ))}
        </aside>
      </section>
    </main>
  );
}
