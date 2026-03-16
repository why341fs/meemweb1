import { useEffect, useState } from "react";

/* Public domain equirectangular Earth (NASA Blue Marble style). 2:1 aspect for seamless rotate. */
const EARTH_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/2/23/Blue_Marble_2002.png";

const SIGN_LANGUAGES = [
  { id: "asl", label: "ASL", angle: 0 },
  { id: "bsl", label: "BSL", angle: 51 },
  { id: "lsf", label: "LSF", angle: 103 },
  { id: "dgs", label: "DGS", angle: 154 },
  { id: "auslan", label: "Auslan", angle: 206 },
  { id: "nzsl", label: "NZSL", angle: 257 },
  { id: "lsq", label: "LSQ", angle: 309 },
];

const INNER_RING = ["ISL", "LSE", "LSC"];

export default function LanguagesGlobe() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const size = 220;
  const innerWidth = size * 2;

  return (
    <section className="relative overflow-hidden border-b border-stone-200/80 bg-stone-100/90 py-20 md:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-semibold text-stone-900 mb-1 text-[1.35rem] tracking-tight animate-special-fade-in">
          One world, many sign languages
        </h2>
        <p
          className="text-stone-600 max-w-md mx-auto mb-14 text-[0.9375rem] leading-relaxed animate-special-fade-in"
          style={{ animationDelay: "0.08s", opacity: 0 }}
        >
          From ASL to BSL, LSF, DGS, Auslan, and more — across the globe.
        </p>

        <div
          className="relative flex justify-center items-center mx-auto"
          style={{ minHeight: 320 }}
        >
          {/* Orbiting labels — outer ring */}
          <div
            className="absolute flex justify-center items-center animate-orbit-slow"
            style={{ width: 320, height: 320 }}
          >
            {SIGN_LANGUAGES.map((lang) => (
              <div
                key={lang.id}
                className="absolute flex items-center justify-center rounded-md bg-stone-800 text-stone-100 text-[11px] font-medium tracking-wide px-2.5 py-1.5 shadow-md border border-stone-600/50"
                style={{
                  transform: `rotate(${lang.angle}deg) translate(160px) rotate(-${lang.angle}deg)`,
                }}
              >
                {lang.label}
              </div>
            ))}
          </div>

          {/* Inner ring — opposite direction */}
          <div
            className="absolute flex justify-center items-center animate-orbit-reverse"
            style={{ width: 200, height: 200 }}
          >
            {INNER_RING.map((label, i) => (
              <div
                key={label}
                className="absolute flex items-center justify-center rounded bg-stone-700 text-stone-100 text-[10px] font-medium px-2 py-1 shadow border border-stone-600/40"
                style={{
                  transform: `rotate(${i * 120}deg) translate(100px) rotate(-${i * 120}deg)`,
                }}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Earth globe — real texture, rotating */}
          <div
            className="absolute flex justify-center items-center animate-globe-float-subtle"
            style={{ perspective: "500px" }}
          >
            <div
              className="relative rounded-full overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.15),0_25px_50px_-12px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]"
              style={{ width: size, height: size, flexShrink: 0 }}
            >
              <div
                className="h-full bg-stone-700"
                style={{
                  width: innerWidth,
                  backgroundImage: `url(${EARTH_IMAGE})`,
                  backgroundSize: `${innerWidth}px ${size}px`,
                  backgroundRepeat: "repeat-x",
                  backgroundPosition: "0 0",
                  ...(mounted && {
                    animation: "earth-scroll 40s linear infinite",
                  }),
                }}
              />
              {/* Sphere shading overlay */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 50% at 35% 25%, rgba(255,255,255,0.25) 0%, transparent 50%), radial-gradient(ellipse 70% 40% at 75% 60%, rgba(0,0,0,0.12) 0%, transparent 50%)",
                }}
              />
            </div>
          </div>
        </div>

        <p
          className="text-stone-500 text-[0.8125rem] mt-8 tracking-wide animate-special-fade-in"
          style={{ animationDelay: "0.15s", opacity: 0 }}
        >
          ASL · BSL · LSF · DGS · Auslan · NZSL · LSQ · ISL · LSE · LSC · and more
        </p>
      </div>
    </section>
  );
}
