import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutBoard from "@/components/AboutBoard";
import JourneyArc from "@/components/JourneyArc";
import ToolCycle from "@/components/ToolCycle";
import FileTree from "@/components/FileTree";
import { usePageAnalytics } from "@/hooks/usePageAnalytics";
import collageCover from "@/assets/collage-cover.jpg";
import dMark from "@/assets/logos/logo-generated-d.png";
import collageLogo from "@/assets/logos/mark-collage.png";
import hpLogo from "@/assets/logos/mark-hp.png";
import verizonLogo from "@/assets/logos/mark-verizon.png";
import integrateLogo from "@/assets/logos/mark-integrate.png";
import genuinLogo from "@/assets/logos/mark-genuin.png";
import verizonThumb from "@/assets/verizon-thumb.png";
import hpThumb from "@/assets/hp-thumb.png";
import nuanceoThumb from "@/assets/nuanceo-card.jpg";
import anomalyThumb from "@/assets/anomaly-thumb.png";
import satelliteThumb from "@/assets/satellite-thumb.png";
import integrateThumb from "@/assets/integrate-thumb.png";
import musicThumb from "@/assets/music-thumb.png";

import "@/assets/original-home.css";

/* ---------- data ---------- */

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
    { role: "Product Designer", org: "Collage AI, Inc.", short: "Collage", years: "2026 - Present" },
    { role: "Product Designer", org: "Integrate BPD", short: "Integrate", years: "2025 - 26" },
    { role: "Product Designer", org: "Verizon", short: "Verizon", years: "2025" },
    { role: "Product Researcher", org: "HP Inc.", short: "HP", years: "2024" },
    { role: "Design Engineer", org: "Comet Lab", short: "Comet Lab", years: "2023 - 24" },
    { role: "Master of Science, HCI", org: "Indiana University", short: "Indiana", years: "2023 - 25" },
    { role: "UX Analyst", org: "Genuin Inc.", short: "Genuin", years: "2023" },
    { role: "B.Tech, Computer Science", org: "Ahmedabad University", short: "Ahmedabad", years: "2017 - 21" },
];

/* ---------- shared bits ---------- */

const Shell = ({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) => (
    <section id={id} className={`max-w-[1080px] mx-auto px-6 ${className}`}>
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
        <div className="min-h-screen font-lato">
            <Header variant="home" />

            {/* From xl up the page reads as a project: the tree on the left,
                the work on the right. Below xl there is no room for a second
                column, so the layout collapses and the header nav carries the
                navigation on its own, as it always did. */}
            <div className="xl:grid xl:grid-cols-[248px_minmax(0,1fr)] xl:gap-10 xl:max-w-[1400px] xl:mx-auto">
                <aside className="hidden xl:block pl-6">
                    <div className="sticky top-28">
                        <FileTree />
                    </div>
                </aside>

            <main>
                {/* ---------- Hero ----------
                    Two columns from lg up: who he is on the left, the loop the
                    work runs on at the right. Below lg they stack, words first —
                    the diagram explains him, it does not introduce him. */}
                <Shell className="pt-28 md:pt-36 pb-20 md:pb-28">
                    <div className="grid lg:grid-cols-[1fr_minmax(0,460px)] gap-12 lg:gap-14 items-center">
                        <div>
                            <img
                                src={dMark}
                                alt="Devanshu Magiawala"
                                className="w-14 h-14 object-contain mb-8"
                            />
                            <h1 className="text-[1.75rem] md:text-[2.5rem] font-bold text-foreground leading-[1.15] tracking-tight mb-6">
                                I'm Devanshu, a designer who builds.
                            </h1>
                            <p className="text-base md:text-lg text-foreground/70 leading-relaxed max-w-[62ch]">
                                Building a learning platform at Collage AI, based in Boston. Before
                                Collage, I've supported early-stage startups through zero-to-one and
                                shipped enterprise products with teams at HP and Verizon.
                            </p>
                        </div>

                        <ToolCycle />
                    </div>

                    {/* Companies. Marks are pre-flattened to one neutral grey.
                        They sit under both columns rather than inside the left
                        one, so they still read as a single line at full width. */}
                    <div className="flex flex-wrap gap-x-8 gap-y-6 md:gap-x-12 items-center mt-12 md:mt-16">
                        <img src={collageLogo} alt="Collage AI" className="h-[20px] md:h-[27px] w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" />
                        <img src={hpLogo} alt="HP" className="h-[30px] md:h-[40px] w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" />
                        <img src={verizonLogo} alt="Verizon" className="h-[19px] md:h-[26px] w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" />
                        <img src={integrateLogo} alt="Integrate BPD" className="h-[19px] md:h-[25px] w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" />
                        <img src={genuinLogo} alt="Genuin" className="h-[20px] md:h-[26px] w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" />
                    </div>
                </Shell>

                {/* ---------- Work ---------- */}
                <Shell id="work" className="pb-16">
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12 border-t border-border/60 pt-12">Work</h2>

                    {/* Current role, links out */}
                    <a
                        href="https://www.collage-ai.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block mb-16 md:mb-20 no-underline"
                    >
                        <div className="rounded-2xl overflow-hidden aspect-[16/10] mb-6 bg-muted border border-border/70">
                            <img
                                src={collageCover}
                                alt="Collage AI"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 leading-snug">
                            Designing an AI learning platform that lifts learning rate 15%
                        </h3>
                        <p className="text-foreground/70 leading-relaxed max-w-[70ch]">
                            Own design across the full course lifecycle: delivery, tutoring and assessment,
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
                                className="rounded-2xl overflow-hidden aspect-[16/10] mb-6 bg-muted flex items-center justify-center border border-border/70"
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
                        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-foreground/40 mb-10">
                            About me
                        </p>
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

                        <AboutBoard className="mt-12" />

                        <Link
                            to="/about"
                            className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors no-underline"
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

                        {/* The arc is decorative and duplicates the list, so it is hidden
                            from assistive tech and from narrow screens, where eight stops
                            across one curve would be unreadable. */}
                        <JourneyArc
                            stops={[...JOURNEY].reverse()}
                            className="hidden md:block text-foreground mb-14"
                        />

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
            </div>

            <Footer />
        </div>
    );
};

export default Home;
