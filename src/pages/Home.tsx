import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePageAnalytics } from "@/hooks/usePageAnalytics";
import profileImage from "@/assets/profile-2949.jpg";
import verizonThumb from "@/assets/verizon-thumb.png";
import hpThumb from "@/assets/hp-thumb.png";
import nuanceoThumb from "@/assets/nuanceo-card.jpg";
import anomalyThumb from "@/assets/anomaly-thumb.png";
import satelliteThumb from "@/assets/satellite-thumb.png";
import integrateThumb from "@/assets/integrate-thumb.png";
import musicThumb from "@/assets/music-thumb.png";

import "@/assets/original-home.css";

/* ---------- data ---------- */

/* Logos are intentionally omitted: every brand PNG in src/assets/logos is a
   low-alpha watermark variant that stays illegible at this size, and no CSS
   filter can restore alpha. Swap in full-opacity marks to reinstate them. */
const EXPERIENCE = [
    { company: "Collage AI", role: "Product Designer", current: true },
    { company: "Integrate BPD", role: "Product Designer" },
    { company: "Verizon", role: "Product Designer" },
    { company: "HP Inc.", role: "Product Researcher" },
];

const WORK = [
    {
        title: "Rebuilding self-therapy onboarding to cut churn 30%",
        blurb: "Designed the core experience for a BPD & C-PTSD startup, built around guided video-first content and an onboarding flow serving four distinct personas.",
        href: "/integrate",
        image: integrateThumb,
        contain: "#001C3E",
    },
    {
        title: "Designing an AI sales assist that gives reps back 2+ hours a day",
        blurb: "Shaped early product concepts for Verizon Business and a modular framework that turns rapid customer intake into recommendations for SMB teams.",
        href: "/verizon",
        image: verizonThumb,
    },
    {
        title: "Reworking AI Companion onboarding to lift task completion 25%",
        blurb: "Clarified when the AI runs locally versus in the cloud, rebuilding onboarding and home screen indicators from insights across 20+ user tests.",
        href: "/hp",
        image: hpThumb,
    },
    {
        title: "Redesigning art critique to 4x daily active users",
        blurb: "Led user testing and redesign of a student-teacher critique platform, also cutting task completion time by 30%.",
        href: "/nuanceo",
        image: nuanceoThumb,
    },
];

const BUILDS = [
    {
        title: "Anomaly Detection CVPR2018",
        blurb: "Real-world anomaly detection in surveillance videos, identifying irregular patterns in crowded scenes.",
        href: "https://github.com/magiawala/Anomaly-Detection-CVPR2018",
        image: anomalyThumb,
    },
    {
        title: "Satellite Image Processing",
        blurb: "Image processing pipeline for segmenting satellite imagery for environmental and urban monitoring.",
        href: "https://github.com/magiawala/Satellite_Image_Processing",
        image: satelliteThumb,
    },
    {
        title: "Music Instrument Classifier",
        blurb: "Audio model that classifies musical instruments from raw clips using spectral feature extraction.",
        href: "https://github.com/magiawala/Music_Intrument_Classifier",
        image: musicThumb,
    },
];

const JOURNEY = [
    { role: "Product Designer", org: "Collage AI, Inc.", years: "2026 — Present" },
    { role: "Product Designer", org: "Integrate BPD", years: "2025 — 26" },
    { role: "Product Designer", org: "Verizon", years: "2025" },
    { role: "Product Researcher", org: "HP Inc.", years: "2024" },
    { role: "Design Engineer", org: "Comet Lab", years: "2023 — 24" },
    { role: "Master of Science, HCI", org: "Indiana University", years: "2023 — 25" },
    { role: "UX Analyst", org: "Genuin Inc.", years: "2023" },
    { role: "B.Tech, Computer Science", org: "Ahmedabad University", years: "2017 — 21" },
];

/* ---------- shared bits ---------- */

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-foreground/40 mb-10">
        {children}
    </h2>
);

const Shell = ({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) => (
    <section id={id} className={`max-w-[920px] mx-auto px-6 md:px-8 ${className}`}>
        {children}
    </section>
);

/* ---------- page ---------- */

const Home = () => {
    usePageAnalytics("Home Page");
    const location = useLocation();

    useEffect(() => {
        const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
        if (!target) return;
        const el = document.getElementById(target);
        if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
    }, [location]);

    return (
        <div className="min-h-screen font-outfit">
            <div className="background-gradient" />
            <Header variant="home" />

            <main>
                {/* ---------- Hero ---------- */}
                <Shell className="pt-32 md:pt-40 pb-16">
                    <img
                        src={profileImage}
                        alt="Devanshu Magiawala"
                        className="w-16 h-16 rounded-full object-cover grayscale mb-8"
                    />
                    <h1 className="text-[1.75rem] md:text-[2.5rem] font-bold text-foreground leading-[1.15] tracking-tight mb-6 max-w-[20ch]">
                        I design products, then I build them.
                    </h1>
                    <p className="text-base md:text-lg text-foreground/70 leading-relaxed max-w-[62ch]">
                        Building a learning platform at Collage AI, based in Boston. Before Collage, I've
                        supported early-stage startups through zero-to-one and shipped enterprise products
                        with teams at HP and Verizon. Lately I've been closing the gap between design and
                        development: a shared design system and a{" "}
                        <a
                            href="#builds"
                            className="text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
                        >
                            prototyping loop
                        </a>{" "}
                        fast enough that ideas get tested in days, not debated for sprints. The newer tools
                        help — the structure is what makes them useful.
                    </p>
                </Shell>

                {/* ---------- Experience strip ---------- */}
                <Shell className="pb-20 md:pb-28">
                    <div className="border-t border-border/60 pt-10">
                        <SectionLabel>Experience</SectionLabel>
                        <ul className="flex flex-col gap-4">
                            {EXPERIENCE.map((item) => (
                                <li key={item.company} className="flex items-center gap-4 text-sm md:text-base">
                                    <span className="w-[150px] shrink-0 font-semibold text-foreground tracking-tight">
                                        {item.company}
                                    </span>
                                    <span className="text-foreground/25">·</span>
                                    <span className="text-foreground/60">{item.role}</span>
                                    {item.current && (
                                        <span className="ml-1 text-[10px] font-semibold tracking-wider uppercase text-[#731826] border border-[#731826]/30 rounded-full px-2 py-0.5">
                                            Now
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Shell>

                {/* ---------- Work ---------- */}
                <Shell id="work" className="pb-16">
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12">Work</h2>

                    {/* Current role — links out */}
                    <a
                        href="https://www.collage-ai.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block mb-16 md:mb-20 no-underline"
                    >
                        <div
                            className="rounded-2xl overflow-hidden aspect-[16/10] mb-6 flex flex-col items-center justify-center text-center p-10"
                            style={{ background: "linear-gradient(150deg, #11161F 0%, #232E3F 100%)" }}
                        >
                            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/40 mb-5">
                                Teaching &amp; Learning Platform
                            </span>
                            <span className="text-white text-3xl md:text-4xl font-semibold tracking-tight mb-4">
                                Collage AI
                            </span>
                            <span className="h-px w-12 bg-white/20 mb-5" />
                            <span className="font-mono text-[11px] tracking-wider text-white/50 group-hover:text-white/80 transition-colors inline-flex items-center gap-1.5">
                                collage-ai.com
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 leading-snug">
                            Designing an AI learning platform that lifts learning rate 15%
                        </h3>
                        <p className="text-foreground/70 leading-relaxed max-w-[70ch]">
                            Own design across the full course lifecycle — delivery, tutoring and assessment —
                            including a personalized AI tutor. Built the token-based design system and led
                            brand and web design, lifting conversion 5%.
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/80 group-hover:text-foreground transition-colors">
                            Visit Collage AI
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                    </a>

                    {WORK.map((item) => (
                        <Link key={item.href} to={item.href} className="group block mb-16 md:mb-20 no-underline">
                            <div
                                className="rounded-2xl overflow-hidden aspect-[16/10] mb-6 bg-muted flex items-center justify-center"
                                style={item.contain ? { backgroundColor: item.contain } : undefined}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className={
                                        item.contain
                                            ? "object-contain w-3/4 h-3/4"
                                            : "w-full h-full object-cover"
                                    }
                                />
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 leading-snug">
                                {item.title}
                            </h3>
                            <p className="text-foreground/70 leading-relaxed max-w-[70ch]">{item.blurb}</p>
                            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/80 group-hover:text-foreground transition-colors">
                                View project
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </span>
                        </Link>
                    ))}
                </Shell>

                {/* ---------- Builds ---------- */}
                <Shell id="builds" className="pb-20 md:pb-28">
                    <div className="border-t border-border/60 pt-12">
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Builds</h2>
                        <p className="text-foreground/60 mb-12 max-w-[60ch]">
                            Things I wrote the code for.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            {BUILDS.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group block no-underline"
                                >
                                    <div className="aspect-video overflow-hidden rounded-xl mb-5 border border-border/50">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <h3 className="text-base font-bold text-foreground mb-2">{item.title}</h3>
                                    <p className="text-sm text-foreground/60 leading-relaxed mb-3">{item.blurb}</p>
                                    <span className="text-sm font-semibold text-foreground/80 group-hover:text-foreground transition-colors inline-flex items-center gap-1">
                                        GitHub
                                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </Shell>

                {/* ---------- About ---------- */}
                <Shell id="about" className="pb-20 md:pb-28">
                    <div className="border-t border-border/60 pt-12">
                        <SectionLabel>About me</SectionLabel>
                        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 leading-snug max-w-[28ch]">
                            I write code, shoot hoops, and argue about Harry Potter.
                        </h2>
                        <div className="space-y-5 text-foreground/70 leading-relaxed max-w-[65ch]">
                            <p>
                                I'm Devanshu (pronounced DE-vahn-shoo), a developer who moved into design. I'd
                                rather build and test an idea than describe it, which is how I ended up doing
                                both jobs.
                            </p>
                            <p>
                                At work that means owning the design system, shipping UI changes myself, and
                                leaning on tools like Claude and Cursor to get concepts in front of users
                                faster. Away from the screen it's basketball, music, and the nearest beach.
                            </p>
                        </div>
                        <Link
                            to="/about"
                            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors no-underline"
                        >
                            More about me
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </Shell>

                {/* ---------- Journey ---------- */}
                <Shell className="pb-24 md:pb-32">
                    <div className="border-t border-border/60 pt-12">
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-10">Journey</h2>
                        <ul>
                            {JOURNEY.map((item) => (
                                <li
                                    key={`${item.org}-${item.years}`}
                                    className="flex items-baseline justify-between gap-6 py-4 border-b border-border/40"
                                >
                                    <div className="min-w-0">
                                        <p className="font-semibold text-foreground">{item.role}</p>
                                        <p className="text-sm text-foreground/55">{item.org}</p>
                                    </div>
                                    <p className="text-sm text-foreground/50 whitespace-nowrap">{item.years}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Shell>
            </main>

            <Footer />
        </div>
    );
};

export default Home;
