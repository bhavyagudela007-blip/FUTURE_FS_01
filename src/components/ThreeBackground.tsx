import { useEffect, useMemo, useRef } from "react";

/**
 * CSE-themed animated background:
 *  - Falling code-keyword rain (Python, Java, C, HTML, SQL, JS keywords)
 *  - Floating language badges
 *  - Soft circuit grid + neon mesh glow
 */

const KEYWORDS = [
  "def", "class", "import", "return", "for", "while", "if", "else",
  "print()", "void", "int", "public", "static", "SELECT", "FROM",
  "WHERE", "<div>", "</html>", "const", "let", "async", "await",
  "null", "true", "false", "git push", "npm run", "0", "1", "{ }",
  "=>", "==", "!=", "Array", "Object", "main()", "#include",
];

const LANGS = [
  { name: "Python",  color: "#4ade80" },
  { name: "Java",    color: "#f59e0b" },
  { name: "C++",     color: "#60a5fa" },
  { name: "HTML",    color: "#fb923c" },
  { name: "CSS",     color: "#22d3ee" },
  { name: "SQL",     color: "#a78bfa" },
  { name: "JS",      color: "#facc15" },
  { name: "React",   color: "#38bdf8" },
  { name: "Node",    color: "#84cc16" },
  { name: "Git",     color: "#f472b6" },
];

function CodeRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(dpr, dpr);
    };
    setSize();
    window.addEventListener("resize", setSize);

    const fontSize = 14;
    const cols = Math.floor(window.innerWidth / 22);
    const drops: { y: number; speed: number; word: string; hue: number }[] = Array.from({ length: cols }, () => ({
      y: Math.random() * -window.innerHeight,
      speed: 0.4 + Math.random() * 1.2,
      word: KEYWORDS[Math.floor(Math.random() * KEYWORDS.length)],
      hue: 180 + Math.random() * 120,
    }));

    const draw = () => {
      ctx.fillStyle = "rgba(8, 10, 22, 0.18)";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`;

      drops.forEach((d, i) => {
        const x = i * 22 + 6;
        ctx.fillStyle = `hsla(${d.hue}, 90%, 70%, 0.85)`;
        ctx.shadowColor = `hsla(${d.hue}, 100%, 60%, 0.7)`;
        ctx.shadowBlur = 8;
        ctx.fillText(d.word, x, d.y);
        ctx.shadowBlur = 0;

        d.y += d.speed * 1.6;
        if (d.y > window.innerHeight + 20) {
          d.y = -20;
          d.speed = 0.4 + Math.random() * 1.4;
          d.word = KEYWORDS[Math.floor(Math.random() * KEYWORDS.length)];
          d.hue = 180 + Math.random() * 120;
        }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", setSize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full opacity-50" />;
}

function FloatingLangs() {
  const items = useMemo(
    () =>
      LANGS.map((l, i) => ({
        ...l,
        left: (i * 9 + 7) % 92,
        top: (i * 17 + 12) % 80,
        delay: (i * 0.7) % 6,
        dur: 9 + (i % 5) * 2,
      })),
    []
  );
  return (
    <div className="absolute inset-0">
      {items.map((it) => (
        <span
          key={it.name}
          className="absolute font-mono text-[11px] tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md animate-float-lang"
          style={{
            left: `${it.left}%`,
            top: `${it.top}%`,
            color: it.color,
            borderColor: `${it.color}55`,
            background: `${it.color}10`,
            boxShadow: `0 0 24px ${it.color}33`,
            animationDelay: `${it.delay}s`,
            animationDuration: `${it.dur}s`,
          }}
        >
          {`<${it.name}/>`}
        </span>
      ))}
    </div>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {/* Base dark gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 800px at 20% 10%, rgba(56,189,248,0.10), transparent 60%)," +
            "radial-gradient(900px 700px at 85% 20%, rgba(167,139,250,0.12), transparent 60%)," +
            "radial-gradient(800px 600px at 60% 95%, rgba(236,72,153,0.10), transparent 60%)," +
            "linear-gradient(180deg, #07091a 0%, #0a0d23 100%)",
        }}
      />
      {/* Circuit grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(125,211,252,0.18) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(125,211,252,0.18) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 85%)",
        }}
      />
      {/* Circuit dots */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(125,211,252,0.5) 1px, transparent 0)",
          backgroundSize: "48px 48px",
        }}
      />

      <CodeRain />
      <FloatingLangs />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/85" />

      <style>{`
        @keyframes float-lang {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.7; }
          50%      { transform: translateY(-18px) translateX(6px); opacity: 1; }
        }
        .animate-float-lang { animation: float-lang ease-in-out infinite; }
      `}</style>
    </div>
  );
}
