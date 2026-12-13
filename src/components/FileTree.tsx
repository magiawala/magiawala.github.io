import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * The site as an editor's file tree.
 *
 * The hero claims he is a designer who builds; this is the claim made
 * navigable. Everything the site holds is one click away from anywhere in
 * it, the way a project is in an editor — no scrolling back to the top to
 * find the next case study.
 *
 * It stays out of the way until you have left the hero, because at the top
 * of the page the hero is the whole point and a tree beside it would be
 * competing furniture.
 */

/* ---------- shape ---------- */

type FileNode = {
    kind: "file";
    /** The row's label. Monospaced, so it reads as a filename. */
    name: string;
    /** What the file is, for anyone who cannot see the row. */
    title: string;
    /** An internal route. Exactly one of `to` / `href` is set. */
    to?: string;
    /** An address off this site; opens in a new tab. */
    href?: string;
    /** The home-page section this file belongs to, for the scroll highlight. */
    section?: string;
};

type FolderNode = {
    kind: "folder";
    name: string;
    section?: string;
    children: TreeNode[];
};

type TreeNode = FileNode | FolderNode;

/* ---------- content ---------- */

/** Named for the repository the site is served from, which is the joke. */
const ROOT = "magiawala.github.io";

const TREE: TreeNode[] = [
    {
        kind: "folder",
        name: "work",
        section: "work",
        children: [
            { kind: "file", name: "integrate.tsx", to: "/integrate", section: "work", title: "Integrate BPD — rebuilding self-therapy onboarding" },
            { kind: "file", name: "verizon.tsx", to: "/verizon", section: "work", title: "Verizon — an AI sales assist for SMB reps" },
            { kind: "file", name: "hp.tsx", to: "/hp", section: "work", title: "HP — reworking AI Companion onboarding" },
            { kind: "file", name: "nuanceo.tsx", to: "/nuanceo", section: "work", title: "Nuanceo — redesigning art critique" },
        ],
    },
    {
        kind: "folder",
        name: "builds",
        section: "builds",
        children: [
            { kind: "file", name: "anomaly.py", href: "https://github.com/magiawala/Anomaly-Detection-CVPR2018", section: "builds", title: "Anomaly Detection CVPR2018 on GitHub" },
            { kind: "file", name: "satellite.py", href: "https://github.com/magiawala/Satellite_Image_Processing", section: "builds", title: "Satellite Image Processing on GitHub" },
            { kind: "file", name: "music.py", href: "https://github.com/magiawala/Music_Intrument_Classifier", section: "builds", title: "Music Instrument Classifier on GitHub" },
        ],
    },
    { kind: "file", name: "about.md", to: "/about", section: "about", title: "About Devanshu" },
    { kind: "file", name: "resume.pdf", to: "/resume", section: undefined, title: "Resume" },
];

/** The home-page sections the highlight can land on, top to bottom. */
const SECTIONS = ["work", "builds", "about"];

/**
 * Just enough colour to tell the file kinds apart at a glance, which is the
 * one thing an editor's icons are actually for. Muted, because the hero's
 * three marks are meant to be the only full-strength colour on the page.
 */
const EXT_INK: Record<string, string> = {
    tsx: "#4a8fd4",
    py: "#b8912f",
    md: "#6b7280",
    pdf: "#bf5a4e",
};

const extOf = (name: string) => name.slice(name.lastIndexOf(".") + 1);

/* ---------- glyphs ---------- */

const Chevron = ({ open }: { open: boolean }) => (
    <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="w-3 h-3 shrink-0 transition-transform duration-150 motion-reduce:transition-none"
        style={{ transform: `rotate(${open ? 90 : 0}deg)` }}
    >
        <path d="M6 3.5L10.5 8L6 12.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const FolderGlyph = ({ open }: { open: boolean }) => (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
        {open ? (
            <path d="M1.8 13V4.2a.8.8 0 0 1 .8-.8h3.1l1.4 1.6h5.3a.8.8 0 0 1 .8.8v1.1M1.8 13l1.7-5.3h11l-1.7 5.3H1.8z"
                  fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />
        ) : (
            <path d="M1.8 12.6V4.2a.8.8 0 0 1 .8-.8h3.1l1.4 1.6h6.1a.8.8 0 0 1 .8.8v6.8a.8.8 0 0 1-.8.8H2.6a.8.8 0 0 1-.8-.8z"
                  fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />
        )}
    </svg>
);

const FileGlyph = ({ ink }: { ink: string }) => (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="w-3.5 h-3.5 shrink-0" style={{ color: ink }}>
        <path d="M9.2 1.8H4.4a.9.9 0 0 0-.9.9v10.6a.9.9 0 0 0 .9.9h7.2a.9.9 0 0 0 .9-.9V5.1L9.2 1.8z"
              fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round" />
        <path d="M9.2 1.8v3.3h3.3" fill="none" stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round" />
    </svg>
);

const ExternalGlyph = () => (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="w-3 h-3 shrink-0 opacity-45">
        <path d="M6.5 3.5H3.4a.9.9 0 0 0-.9.9v8.2a.9.9 0 0 0 .9.9h8.2a.9.9 0 0 0 .9-.9V9.5M9 2.5h4.5V7M13.5 2.5L7.2 8.8"
              fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/* ---------- rows ---------- */

/** One visible row, after folders have been opened or closed. */
type Row =
    | { type: "folder"; key: string; node: FolderNode; depth: number }
    | { type: "file"; key: string; node: FileNode; depth: number };

const flatten = (nodes: TreeNode[], open: Record<string, boolean>, depth: number, out: Row[]) => {
    for (const node of nodes) {
        if (node.kind === "folder") {
            out.push({ type: "folder", key: `d:${node.name}`, node, depth });
            if (open[node.name]) flatten(node.children, open, depth + 1, out);
        } else {
            out.push({ type: "file", key: `f:${node.name}`, node, depth });
        }
    }
    return out;
};

/* ---------- component ---------- */

const FileTree = ({ className = "" }: { className?: string }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const onHome = location.pathname === "/" || location.pathname === "";

    const [open, setOpen] = useState<Record<string, boolean>>({ work: true, builds: true });
    const [shown, setShown] = useState(!onHome);
    const [section, setSection] = useState<string | null>(null);
    const [cursor, setCursor] = useState(0);

    const listRef = useRef<HTMLUListElement>(null);
    const rows = useMemo(() => flatten(TREE, open, 0, []), [open]);

    /* Away from home there is no scrolling index to keep: the tree is simply
       present, and the open file is whichever route is being read. */
    useEffect(() => {
        if (!onHome) {
            setShown(true);
            setSection(null);
            return;
        }
        let frame = 0;
        const measure = () => {
            frame = 0;
            setShown(window.scrollY > 220);
            // The section that owns the highlight is the last one whose top
            // has passed the reading line, a little below the fixed header.
            const line = 140;
            let current: string | null = null;
            for (const id of SECTIONS) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= line) current = id;
            }
            setSection(current);
        };
        const onScroll = () => {
            if (!frame) frame = window.requestAnimationFrame(measure);
        };
        measure();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        return () => {
            if (frame) window.cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [onHome]);

    /** The one row drawn as open. On home that is a position; elsewhere, a page. */
    const activeKey = useMemo(() => {
        if (!onHome) {
            const hit = rows.find((r) => r.type === "file" && r.node.to === location.pathname);
            return hit?.key ?? null;
        }
        if (!section) return null;
        const file = rows.find((r) => r.type === "file" && r.node.section === section && r.node.to);
        const folder = rows.find((r) => r.type === "folder" && r.node.section === section);
        return (folder ?? file)?.key ?? null;
    }, [onHome, location.pathname, rows, section]);

    const openRow = useCallback(
        (row: Row) => {
            if (row.type === "folder") {
                setOpen((o) => ({ ...o, [row.node.name]: !o[row.node.name] }));
                return;
            }
            const { to, href } = row.node;
            if (href) window.open(href, "_blank", "noopener,noreferrer");
            else if (to) navigate(to);
        },
        [navigate],
    );

    const focusRow = useCallback((i: number) => {
        setCursor(i);
        const el = listRef.current?.querySelectorAll<HTMLElement>("[data-row]")[i];
        el?.focus();
    }, []);

    const onKeyDown = (e: React.KeyboardEvent, i: number) => {
        const row = rows[i];
        const keys: Record<string, () => void> = {
            ArrowDown: () => focusRow(Math.min(i + 1, rows.length - 1)),
            ArrowUp: () => focusRow(Math.max(i - 1, 0)),
            Home: () => focusRow(0),
            End: () => focusRow(rows.length - 1),
            ArrowRight: () => {
                if (row.type !== "folder") return;
                if (!open[row.node.name]) setOpen((o) => ({ ...o, [row.node.name]: true }));
                else focusRow(Math.min(i + 1, rows.length - 1));
            },
            ArrowLeft: () => {
                if (row.type === "folder" && open[row.node.name]) {
                    setOpen((o) => ({ ...o, [row.node.name]: false }));
                    return;
                }
                // Out of a file and back onto the folder that holds it.
                for (let j = i - 1; j >= 0; j--) {
                    if (rows[j].depth < row.depth) return focusRow(j);
                }
            },
            Enter: () => openRow(row),
            " ": () => openRow(row),
        };
        const run = keys[e.key];
        if (!run) return;
        e.preventDefault();
        run();
    };

    return (
        <nav
            aria-label="Site contents"
            className={[
                "select-none transition-[opacity,transform] duration-500 motion-reduce:transition-none",
                shown ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 pointer-events-none",
                className,
            ].join(" ")}
        >
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-foreground/35 px-2 mb-3">
                Explorer
            </p>

            {/* The root is a label, not a control: there is nothing above it
                to collapse into, and a chevron that never moves is a lie. */}
            <div className="flex items-center gap-1.5 px-2 h-7 text-foreground/55">
                <Chevron open />
                <span className="font-mono text-[11.5px] tracking-tight truncate">{ROOT}</span>
            </div>

            <ul
                ref={listRef}
                role="tree"
                aria-label={ROOT}
                className="mt-0.5 ml-[13px] pl-2 border-l border-border/70 list-none"
            >
                {rows.map((row, i) => {
                    const active = row.key === activeKey;
                    const isFolder = row.type === "folder";
                    const ext = isFolder ? "" : extOf(row.node.name);

                    return (
                        <li key={row.key} role="none">
                            <button
                                type="button"
                                data-row
                                role="treeitem"
                                aria-level={row.depth + 2}
                                aria-selected={active}
                                aria-expanded={isFolder ? !!open[row.node.name] : undefined}
                                aria-label={isFolder ? row.node.name : row.node.title}
                                title={isFolder ? undefined : row.node.title}
                                tabIndex={i === cursor ? 0 : -1}
                                onFocus={() => setCursor(i)}
                                onClick={() => openRow(row)}
                                onKeyDown={(e) => onKeyDown(e, i)}
                                className={[
                                    "group relative flex items-center gap-1.5 w-full h-7 pr-2 rounded-[5px]",
                                    "text-left outline-none transition-colors duration-150 motion-reduce:transition-none",
                                    "focus-visible:ring-1 focus-visible:ring-foreground/40",
                                    active ? "bg-foreground/[0.065]" : "hover:bg-foreground/[0.035]",
                                ].join(" ")}
                                style={{ paddingLeft: 6 + row.depth * 14 }}
                            >
                                {/* The editor's accent bar: the row you are in. */}
                                <span
                                    aria-hidden="true"
                                    className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-foreground transition-opacity duration-150 motion-reduce:transition-none"
                                    style={{ opacity: active ? 0.75 : 0 }}
                                />

                                {isFolder ? (
                                    <>
                                        <span className="text-foreground/45">
                                            <Chevron open={!!open[row.node.name]} />
                                        </span>
                                        <span className="text-foreground/50">
                                            <FolderGlyph open={!!open[row.node.name]} />
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <span className="w-3 shrink-0" aria-hidden="true" />
                                        <FileGlyph ink={EXT_INK[ext] ?? "#6b7280"} />
                                    </>
                                )}

                                <span
                                    className={[
                                        "font-mono text-[11.5px] tracking-tight truncate",
                                        active ? "text-foreground" : "text-foreground/65 group-hover:text-foreground/85",
                                    ].join(" ")}
                                >
                                    {row.node.name}
                                </span>

                                {!isFolder && row.node.href && (
                                    <span className="ml-auto text-foreground/70">
                                        <ExternalGlyph />
                                    </span>
                                )}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

export default FileTree;
