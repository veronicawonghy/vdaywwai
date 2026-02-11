import React, { useEffect, useRef, useState } from "react";
import { PasswordGate } from "./components/PasswordGate";
import { HeroSection } from "./components/HeroSection";
import { Timeline } from "./components/Timeline";
import { TimelineEntry } from "./components/TimelineItem";
import { ValentineModal } from "./components/ValentineModal";
import { SuccessPage } from "./components/SuccessPage";

// Password gate: change this to your secret (e.g. a date, inside joke, or pet name).
const PASSWORD = "9856";

/**
 * Images note (Vite):
 * - URLs like `/images/...` are served from the `public/` folder.
 * - Since your photos are in `src/images/timeline`, we load them via `import.meta.glob` and reference by filename.
 */
const TIMELINE_IMAGE_URLS = import.meta.glob("./images/timeline/*.{png,jpg,jpeg,webp,gif}", {
  eager: true,
  import: "default"
}) as Record<string, string>;

function timelineImg(filename: string) {
  return TIMELINE_IMAGE_URLS[`./images/timeline/${filename}`] ?? "";
}

// Timeline data:
// To edit or add your own memories, change this array.
// Each item: { date, title, description, images? }.
// For images (recommended): use `timelineImg("your-file.jpg")`.
const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    date: "May 2025",
    title: "All the first meals together",
    description:
      "It was complicated and confusing at first sight, but somehow I felt this weird strong pull towards you.\nNot a big fan of the pizza project honestly, but I guess it was you that made me enjoy the meal.\nThen I cooked a meal for you (no idea why I volunteered for that haha). I was a bit nervous in the kitchen, but seeing you enjoy it made it totally worth it.",
    images: [
      timelineImg("may-2025-my-bday-meal.jpg"),
      timelineImg("may-2025-first-meal-i-cooked.jpg")
    ]
  },
  {
    date: "Jun 2025",
    title: "Your cooking & our first hike",
    description:
      "Then you cooked for me and I was so impressed – it was so yummy.\nWe did our first hike, saw our first rainbow, and had our first homakase – little moments that felt like the universe is low‑key cheering us on.",
    images: [
      timelineImg("jun-2025-your-cooking-2.jpg"),
      timelineImg("jun-2025-your-cooking-1.jpg"),
      timelineImg("jun-2025-first-hike.jpg"),
      timelineImg("jun-2025-first-rainbow.jpg"),
      timelineImg("jun-2025-first-homakase.jpg")
    ]
  },
  {
    date: "Jul 2025",
    title: "T10 hotpot night",
    description:
      "Our first T10 together – hotpot, chaos outside, but somehow still this calm happy feeling being with you.",
    images: [timelineImg("jul-2025-t10-hotpot.jpg")]
  },
  {
    date: "Jul 2025",
    title: "HYROX cheer squad",
    description:
      "I got to cheer for you at your first race. Next time, let’s suffer together in the same team… with matching race outfits.",
    images: [timelineImg("jul-2025-hyrox-support.jpg")]
  },
  {
    date: "Aug 2025",
    title: "Homemade Italian & SZ day trip",
    description:
      "Our homemade Italian (still miss it so much) and our first Shenzhen day trip – messy logistics, but perfect vibes, and our first sunset together.",
    images: [
      timelineImg("aug-2025-homemade-italian.jpg"),
      timelineImg("aug-2025-sz-day-trip.jpg"),
      timelineImg("aug-2025-first-sunset.jpg")
    ]
  },
  {
    date: "Sep 2025",
    title: "Shenzhen 3D2N",
    description:
      "Our first 3D2N in Shenzhen turned into our own little bubble – just us, new streets, way too much food.\nAlso my first time playing golf with you. Please, I want a redo with a healthier me.",
    images: [
      timelineImg("sep-2025-sz-3d2n.jpg"),
      timelineImg("sep-2025-sz-3d2n-2.jpg"),
      timelineImg("sep-2025-sz-3d2n-3.jpg")
    ]
  },
  {
    date: "Oct 2025",
    title: "First Mid‑Autumn together",
    description:
      "Good food, the fire dragon show, and a cozy movie night – first Mid‑Autumn together felt extra warm with you.",
    images: [timelineImg("oct-2025-mid-autumn.jpg")]
  },
  {
    date: "Nov 2025",
    title: "Shenzhen again & first mainland trip",
    description:
      "Another Shenzhen day trip and our first mainland adventure in Qingyuan – new places, same us, and so many fun memories (including that rollercoaster…).",
    images: [
      timelineImg("nov-2025-sz-again.jpg"),
      timelineImg("nov-2025-qingyuan-trip.jpg"),
      timelineImg("nov-2025-qingyuan-rollercoaster.jpg")
    ]
  },
  {
    date: "Nov 2025",
    title: "A year older, a year wiser boy",
    description:
      "Another birthday for you, but I think I’m the one who got the real gift this year.",
    images: [timelineImg("nov-2025-your-birthday.jpg")]
  },
  {
    date: "Dec 2025",
    title: "10km, 20km, and Christmas",
    description:
      "Our first 10km and 20km runs together and a wonderful Christmas – tired legs, full hearts, and the nicest holiday atmosphere.",
    images: [
      timelineImg("dec-2025-first-runs.jpg"),
      timelineImg("dec-2025-christmas-1.jpg"),
      timelineImg("dec-2025-christmas-2.jpg")
    ]
  },
  {
    date: "Dec 2025",
    title: "First cat we took care of",
    description:
      "Our first cat‑sitting experience– tiny paws, fluffy chaos, and a small preview of how cute we are as a little household.",
    images: [
      timelineImg("dec-2025-cat-sitting-1.jpg"),
      timelineImg("dec-2025-cat-sitting-2.jpg")
    ]
  },
  {
    date: "Jan 2026",
    title: "My first half marathon",
    description:
      "You showed up for my first half marathon, and every time I saw you on the course, everything hurt a little less.\n(I literally couldn’t have done it without you… as you could see me walking in CWB :p)",
    images: [timelineImg("jan-2026-my-half-marathon.jpg")]
  },
  {
    date: "Jan 2026",
    title: "First ski trip",
    description:
      "Our first ski trip: cold noses, sore legs, noisy crowds, but the warmest feeling every time we ended up side by side.",
    images: [timelineImg("jan-2026-ski-trip.jpg")]
  },
  {
    date: "Someday soon",
    title: "The next adventure",
    description:
      "Wherever we go next – another race, another trip, or just another chill cozy weekend – I like the picture better with you in it."
  }
];

const App: React.FC = () => {
  const [unlocked, setUnlocked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [hasAnsweredYes, setHasAnsweredYes] = useState(false);

  const timelineRef = useRef<HTMLDivElement | null>(null);

  // Lock background scroll while modal is open.
  useEffect(() => {
    if (modalOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [modalOpen]);

  const handleReachEnd = () => {
    if (!hasAnsweredYes) {
      setModalOpen(true);
    }
  };

  const handleYes = () => {
    setModalOpen(false);
    setHasAnsweredYes(true);
  };

  const scrollToTimeline = () => {
    if (timelineRef.current) {
      timelineRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!unlocked) {
    return (
      <PasswordGate
        password={PASSWORD}
        onUnlock={() => setUnlocked(true)}
        hint="Think of something special between us"
      />
    );
  }

  if (hasAnsweredYes) {
    return <SuccessPage />;
  }

  return (
    <div className="min-h-screen">
      <HeroSection onScrollHintClick={scrollToTimeline} />

      <main>
        <div ref={timelineRef}>
          <Timeline items={TIMELINE_ITEMS} onReachEnd={handleReachEnd} />
        </div>
      </main>

      <ValentineModal open={modalOpen} onYes={handleYes} />
    </div>
  );
};

export default App;
