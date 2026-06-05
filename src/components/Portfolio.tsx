import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Mail, Linkedin, Sparkles, Code2, Cpu,
  Wrench, GraduationCap, Award, Zap, MapPin, Send, ExternalLink,
} from "lucide-react";
import bhavyaImg from "@/assets/bhavya.jpeg";
import driveRideImg from "@/assets/project-driveride.jpg";
import complaintsImg from "@/assets/project-complaints.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

const Section = ({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) => (
  <section id={id} className={`relative w-full max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 ${className}`}>
    {children}
  </section>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={fadeUp}
    className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.3em] text-neon-cyan uppercase mb-6"
  >
    <span className="h-px w-8 bg-gradient-to-r from-neon-cyan to-transparent" />
    {children}
  </motion.div>
);

function Nav() {
  return (
    <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4">
      <nav className="glass-strong rounded-full px-3 py-2 flex items-center gap-1 text-sm">
        <a href="#home" className="px-4 py-1.5 rounded-full font-mono text-xs tracking-wider text-foreground/90 hover:text-neon-cyan transition-colors">BHAVYA</a>
        <span className="w-px h-4 bg-border" />
        {[
          ["About", "#about"], ["Work", "#projects"], ["Skills", "#skills"],
          ["Education", "#education"], ["Contact", "#contact"],
        ].map(([l, h]) => (
          <a key={h} href={h} className="hidden md:inline-block px-3 py-1.5 rounded-full text-xs text-muted-foreground hover:text-foreground transition-colors">{l}</a>
        ))}
        <a href="#contact" className="ml-1 px-4 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-neon-blue to-neon-purple text-white glow">Hire me</a>
      </nav>
    </header>
  );
}

function Hero() {
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <Section id="home" className="!pt-40 md:!pt-48 min-h-screen flex items-center">
      <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-center w-full">
        <div>
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="font-mono text-xs tracking-[0.4em] text-neon-cyan mb-6 flex items-center gap-3">
            <Sparkles className="w-3.5 h-3.5" /> A COMPUTER SCIENCE STUDENT
          </motion.div>

          <motion.h1
            initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight"
          >
            Hi, I'm <span className="text-gradient">Bhavya.</span>
            <br />
            <span className="text-foreground/90">Curious mind</span>
            <br />
            <span className="text-foreground/60">learning to build with code.</span>
          </motion.h1>

          <motion.p initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.25 }} className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed">
            A B.Tech Computer Science student exploring technology, innovation and learning — turning ideas into real-world projects that sharpen my technical skills.
          </motion.p>

          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.4 }} className="mt-8 flex flex-wrap gap-3">
            {["C", "Python", "Java", "HTML/CSS", "SQL"].map((s) => (
              <span key={s} className="glass px-3.5 py-1.5 rounded-full font-mono text-xs text-foreground/80">
                <span className="text-neon-cyan">&lt;/&gt;</span> {s}
              </span>
            ))}
          </motion.div>

          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.55 }} className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-blue via-primary to-neon-purple text-white px-6 py-3.5 text-sm font-medium glow transition-transform hover:scale-[1.03]">
              View Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium hover:bg-white/10 transition-colors">
              Contact Me
            </a>
          </motion.div>

          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.7 }} className="mt-10 flex flex-wrap items-center gap-6 font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
              AVAILABLE FOR WORK
            </span>
            <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> VIJAYAWADA — INDIA</span>
          </motion.div>
        </div>

        <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} className="relative aspect-[4/5] max-w-md mx-auto md:mx-0">
          <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-neon-blue/30 via-neon-purple/30 to-neon-pink/20 blur-3xl animate-pulse-glow" />
          <div className="relative h-full w-full rounded-3xl overflow-hidden glass-strong neon-border">
            <img src={bhavyaImg} alt="Gudela Bhavya" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <div className="font-display text-2xl font-semibold">Gudela Bhavya</div>
              </div>
              <div className="glass rounded-xl px-3 py-2 text-right">
                <div className="font-display text-2xl font-bold text-gradient">9.55</div>
                <div className="font-mono text-[9px] tracking-widest text-muted-foreground">CGPA</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-y border-border/40 glass">
        <div className="flex animate-marquee whitespace-nowrap py-4 font-display text-2xl md:text-3xl">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-8 px-4">
              {["Quick Learner","Teamwork","Problem Solver","Communication","Positive Attitude","Curious","Always Learning"].map((w, i) => (
                <span key={`${k}-${i}`} className="flex items-center gap-8">
                  <span className="text-foreground/70">{w}</span>
                  <span className="text-neon-cyan">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about">
      <SectionLabel>— About Me</SectionLabel>
      <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-start">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Built on curiosity,<br />
            <span className="text-gradient">driven by learning.</span>
          </h2>
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            I'm a B.Tech Computer Science & Engineering student at DVR & Dr. H. S. MIC College of Technology. I love exploring new technologies, building hands-on projects, and improving my craft one commit at a time.
          </p>
          <a href="#projects" className="mt-8 inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-neon-pink transition-colors group">
            Explore Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="grid grid-cols-2 gap-4">
          {[
            { v: "9.55", l: "CGPA" },
            { v: "3rd Year", l: "B.Tech" },
            { v: "Vijayawada", l: "IN" },
            { v: "CSE", l: "B.Tech" },
          ].map((s, i) => (
            <div key={i} className="glass rounded-2xl p-6 neon-border">
              <div className="font-display text-3xl font-bold text-gradient">{s.v}</div>
              <div className="mt-2 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

const projects = [
  {
    tag: "WEB PLATFORM · 2025", title: "Drive & Ride",
    desc: "A vehicle comparison platform letting users explore and compare cars and bikes side-by-side with smart search and filters. Inspired by CarDekho × BikeDekho.",
    role: "Full Stack", stack: "HTML / CSS / SQL",
    tags: ["Frontend", "Search", "Filters", "Responsive"],
    gradient: "from-neon-blue/40 via-neon-purple/30 to-transparent",
    image: driveRideImg,
  },
  {
    tag: "COLLEGE SYSTEM · 2024", title: "Student Complaint System",
    desc: "A registration platform for students to submit complaints and feedback — including anonymous submissions — with a staff login for resolution and better student-management communication.",
    role: "Developer", stack: "Python / SQL",
    tags: ["Forms", "Auth", "Anonymous", "Dashboard"],
    gradient: "from-neon-pink/40 via-neon-purple/30 to-transparent",
    image: complaintsImg,
  },
];

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const r = cardRef.current?.getBoundingClientRect(); if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}
      transition={{ delay: i * 0.1 }}
      className="group relative glass rounded-3xl overflow-hidden neon-border"
    >
      <div className={`absolute -top-32 -right-32 w-80 h-80 rounded-full bg-gradient-to-br ${p.gradient} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity`} />

      <div className="relative aspect-[16/10] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent z-10" />
        <img
          src={p.image} alt={p.title} loading="lazy" width={1280} height={800}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 z-20 font-mono text-[10px] tracking-[0.3em] text-neon-cyan glass px-3 py-1.5 rounded-full">
          {p.tag}
        </div>
        <div className="absolute top-4 right-4 z-20 w-9 h-9 grid place-items-center rounded-full glass-strong opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
          <ExternalLink className="w-4 h-4 text-neon-cyan" />
        </div>
      </div>

      <div className="relative p-8 pt-6">
        <h3 className="font-display text-3xl font-bold transition-all group-hover:text-gradient">{p.title}</h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">{p.desc}</p>

        <div className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-border/60">
          <div>
            <div className="font-mono text-[10px] tracking-widest text-muted-foreground">ROLE</div>
            <div className="mt-1 font-medium">{p.role}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-widest text-muted-foreground">STACK</div>
            <div className="mt-1 font-medium">{p.stack}</div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-foreground/80 hover:border-neon-cyan/50 hover:text-neon-cyan transition-colors">{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <Section id="projects">
      <SectionLabel>— Selected Work</SectionLabel>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
        <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="font-display text-4xl md:text-6xl font-bold tracking-tight">
          Selected <span className="text-gradient">Projects</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-muted-foreground max-w-md">
          Hands-on builds where I sharpened my skills — from concept and design to working code.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
      </div>
    </Section>
  );
}

const skillGroups = [
  { icon: Code2, title: "Languages", items: [["C", 85], ["Python", 90], ["Java", 80], ["HTML & CSS", 88], ["SQL", 82]] as const },
  { icon: Cpu, title: "Core Concepts", items: [["Problem Solving", 88], ["DBMS", 85], ["Frontend Development", 80], ["Data Structures", 82]] as const },
  { icon: Wrench, title: "Tools", items: [["VS Code", 92], ["GitHub", 85], ["MS Excel", 88], ["PowerPoint", 90], ["Canva", 86]] as const },
];

function Spotlight({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -200, y: -200, opacity: 0 });
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect(); if (!r) return;
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, opacity: 1 });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, opacity: 0 }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px transition-opacity duration-500 rounded-[inherit]"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, oklch(0.85 0.2 230 / 0.18), transparent 55%)`,
        }}
      />
      {children}
    </div>
  );
}

function Skills() {
  return (
    <Section id="skills">
      <SectionLabel>— Toolkit</SectionLabel>
      <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-14">
        Skills & <span className="text-gradient">Tools</span>
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6">
        {skillGroups.map((g, i) => (
          <motion.div
            key={g.title}
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            transition={{ delay: i * 0.1 }}
          >
            <Spotlight className="glass rounded-3xl p-7 neon-border h-full group hover:-translate-y-1 transition-transform duration-500">
              {/* Animated conic glow ring */}
              <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: "conic-gradient(from 0deg, oklch(0.85 0.2 230 / 0.35), transparent 40%, oklch(0.7 0.27 295 / 0.35) 70%, transparent)" }} />
              <div className="relative flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-neon-blue/30 to-neon-purple/30 grid place-items-center glow group-hover:scale-110 transition-transform duration-500">
                  <g.icon className="w-5 h-5 text-neon-cyan group-hover:rotate-12 transition-transform duration-500" />
                  <span className="absolute inset-0 rounded-xl border border-neon-cyan/40 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700" />
                </div>
                <h3 className="font-display text-xl font-semibold">{g.title}</h3>
              </div>
              <ul className="relative mt-6 space-y-4">
                {g.items.map(([name, pct], k) => (
                  <li key={name} className="group/skill">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground/85 group-hover/skill:text-neon-cyan transition-colors">{name}</span>
                      <span className="font-mono text-xs text-neon-cyan tabular-nums">{pct}%</span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }} whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.1 + k * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple relative"
                      >
                        <span className="absolute inset-y-0 right-0 w-8 bg-gradient-to-r from-transparent to-white/40 blur-sm" />
                      </motion.div>
                    </div>
                  </li>
                ))}
              </ul>
            </Spotlight>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const education = [
  { period: "2025 — 2028", title: "B.Tech — Computer Science Engineering", school: "DVR & Dr. H. S. MIC College of Technology", grade: "CGPA 9.55", desc: "Currently pursuing — 9.55 CGPA up to 3rd Semester. Focused on core CS fundamentals, software development and real-world project work." },
  { period: "2022 — 2025", title: "Diploma — Computer Science & Engineering", school: "DVR & Dr. H. S. MIC College of Technology", grade: "CGPA 8.4", desc: "Built foundations in programming, databases and computer science fundamentals." },
  { period: "Until 2022", title: "SSC — 10th Standard", school: "Sri Gowtham High School", grade: "CGPA 8.2", desc: "Completed secondary education with a strong academic record." },
];

function Education() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 80%", "end 30%"] });
  const railHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="education">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16">
        <p className="font-display italic text-xl md:text-2xl text-muted-foreground leading-relaxed">
          "A look back at what shaped my foundation — the classrooms, the curiosity, and the milestones along the way."
        </p>
      </motion.div>

      <SectionLabel>01 — Education</SectionLabel>
      <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-12">
        Formal <span className="text-gradient">Training</span>
      </motion.h2>

      <div ref={railRef} className="relative pl-8 md:pl-12 space-y-10">
        {/* Background rail */}
        <div className="absolute left-0 md:left-0 top-0 bottom-0 w-px bg-border/40" />
        {/* Animated gradient rail */}
        <motion.div
          style={{ height: railHeight }}
          className="absolute left-0 top-0 w-px bg-gradient-to-b from-neon-cyan via-neon-blue to-neon-purple shadow-[0_0_12px_oklch(0.85_0.2_230_/_0.6)]"
        />

        {education.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative group"
          >
            {/* Pulse dot */}
            <div className="absolute -left-[37px] md:-left-[53px] top-2">
              <div className="relative">
                <span className="absolute inset-0 w-4 h-4 rounded-full bg-neon-cyan/60 animate-ping" />
                <span className="relative block w-4 h-4 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple glow-cyan ring-2 ring-background" />
              </div>
            </div>

            <Spotlight className="glass rounded-2xl p-6 neon-border group-hover:bg-white/[0.04] transition-colors">
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-neon-cyan">
                <GraduationCap className="w-3.5 h-3.5" />
                {e.period}
              </div>
              <h3 className="mt-3 font-display text-2xl md:text-3xl font-semibold">{e.title}</h3>
              <div className="mt-1 text-muted-foreground">
                <span className="text-foreground/85">{e.school}</span>
                <span className="mx-2 text-border">·</span>
                <span className="text-neon-pink font-medium">{e.grade}</span>
              </div>
              <p className="mt-3 text-muted-foreground max-w-3xl leading-relaxed">{e.desc}</p>
            </Spotlight>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const certs = [
  ["MS Excel Certification", "Office Productivity"],
  ["Python for Data Science", "CognitiveClass.ai"],
  ["Frontend Development — HTML, CSS & JavaScript", "Cisco"],
  ["DBMS Certification", "Scaler"],
  ["Hackathons & Technical Events", "Participation"],
];

function Certifications() {
  return (
    <Section>
      <SectionLabel>02 — Achievements</SectionLabel>
      <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-12">
        <span className="text-gradient">Certifications</span>
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certs.map(([title, by], i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, rotateX: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1000 }}
          >
            <Spotlight className="group glass rounded-2xl p-6 neon-border h-full hover:-translate-y-2 transition-all duration-500 hover:[box-shadow:0_20px_60px_-15px_oklch(0.7_0.22_250/0.5)]">
              {/* Shimmer sweep on hover */}
              <span className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden">
                <span className="absolute -inset-x-10 top-0 h-full -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
              </span>
              {/* Corner orb */}
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative flex items-start justify-between">
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 grid place-items-center group-hover:rotate-[360deg] transition-transform duration-1000">
                  <Award className="w-5 h-5 text-neon-cyan group-hover:text-neon-pink transition-colors" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground">№ 0{i + 1}</span>
              </div>
              <h3 className="relative mt-6 font-display text-xl font-semibold leading-snug group-hover:text-gradient transition-all">{title}</h3>
              <div className="relative mt-2 text-sm text-muted-foreground">— {by}</div>
              <div className="relative mt-6 pt-4 border-t border-border/60 flex items-center justify-between font-mono text-[10px] tracking-widest text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="relative flex w-1.5 h-1.5">
                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                    <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </span>
                  VERIFIED
                </span>
                <span>2024 / 2025</span>
              </div>
            </Spotlight>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const strengths = ["Quick Learner", "Communication", "Teamwork", "Positive Attitude", "Willingness to Learn", "Problem Solving"];

function Strengths() {
  return (
    <Section>
      <SectionLabel>03 — Strengths</SectionLabel>
      <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-12">
        What I <span className="text-gradient">bring</span>
      </motion.h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {strengths.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <Spotlight className="group relative glass rounded-2xl p-7 h-full hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-1 hover:[box-shadow:0_20px_60px_-20px_oklch(0.65_0.27_295/0.45)]">
              {/* Animated grid backdrop */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  backgroundImage: "linear-gradient(oklch(0.85 0.2 230 / 0.08) 1px, transparent 1px), linear-gradient(90deg, oklch(0.85 0.2 230 / 0.08) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                  maskImage: "radial-gradient(circle at center, black, transparent 70%)",
                }}
              />
              <Zap className="absolute -right-4 -bottom-4 w-24 h-24 text-neon-purple/10 group-hover:text-neon-cyan/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700" />
              <div className="relative font-mono text-xs text-neon-cyan flex items-center gap-2">
                <span className="w-6 h-px bg-neon-cyan/60" />
                0{i + 1}
              </div>
              <div className="relative mt-6 font-display text-2xl font-semibold group-hover:text-gradient transition-all">{s}</div>
              <div className="relative mt-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, k) => (
                  <motion.span
                    key={k}
                    initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 + k * 0.05 }}
                    className="h-0.5 w-6 origin-left rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
                  />
                ))}
              </div>
            </Spotlight>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact">
      <SectionLabel>— Let's Connect —</SectionLabel>
      <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-end">
        <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="font-display text-4xl md:text-7xl font-bold tracking-tight leading-[1.02]">
          Have a project, idea, <br /> or just want to <span className="text-gradient">say hi?</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed">
          I'm open to internships, collaborations and learning opportunities. The fastest way to reach me is email.
        </motion.p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 gap-5">
        <motion.a
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          href="mailto:gudelabhavya@mictech.edu.in"
          className="group glass-strong rounded-3xl p-8 neon-border flex items-center justify-between hover:bg-white/[0.06] transition-colors"
        >
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-neon-cyan flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> EMAIL</div>
            <div className="mt-4 font-display text-xl md:text-2xl font-semibold">gudelabhavya@mictech.edu.in</div>
          </div>
          <Send className="w-6 h-6 text-muted-foreground group-hover:text-neon-cyan group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </motion.a>

        <motion.a
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.1 }}
          href="https://www.linkedin.com/in/bhavya-gudela-105ab62b4"
          target="_blank"
          rel="noopener noreferrer"
          className="group glass-strong rounded-3xl p-8 neon-border flex items-center justify-between hover:bg-white/[0.06] transition-colors"
        >
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-neon-cyan flex items-center gap-2"><Linkedin className="w-3.5 h-3.5" /> LINKEDIN</div>
            <div className="mt-4 font-display text-xl md:text-2xl font-semibold">/in/bhavya-gudela-105ab62b4</div>
          </div>
          <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-neon-cyan group-hover:translate-x-1 transition-all" />
        </motion.a>
      </div>

      <footer className="mt-24 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
        <div>© 2025 GUDELA BHAVYA</div>
        <div className="flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5" /> CSE · B.Tech · Vijayawada, IN</div>
      </footer>
    </Section>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div style={{ scaleX: scrollYProgress }} className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-pink z-50" />
  );
}

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="relative">
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Strengths />
      <Contact />
    </div>
  );
}
