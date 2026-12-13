import React, { useState } from "react";

interface PosterVideoProps
    extends Omit<React.VideoHTMLAttributes<HTMLVideoElement>, "poster"> {
    src: string;
    poster: string;
    /** Shown on the play button, e.g. "2:19". */
    duration?: string;
    /** Describes the clip for screen readers and for the button's label. */
    title: string;
    className?: string;
}

/**
 * A video that costs nothing until someone asks for it.
 *
 * LazyVideo defers when a clip starts downloading, but not how much of it
 * arrives: once it scrolls into view the whole file comes down whether or not
 * anyone watches. For a short loop that is fine. For a long walkthrough it is
 * megabytes spent on behalf of a reader who may never stop scrolling, so here
 * the poster stands in until the reader clicks.
 *
 * The poster image stays in the document flow and sizes the box, so swapping
 * in the video shifts nothing. It is also passed to the video element, which
 * keeps the same frame on screen while the first bytes arrive.
 */
const PosterVideo: React.FC<PosterVideoProps> = ({
    src,
    poster,
    duration,
    title,
    className = "",
    ...props
}) => {
    const [playing, setPlaying] = useState(false);

    return (
        <div className={`relative ${className}`}>
            <img
                src={poster}
                alt={playing ? "" : title}
                loading="lazy"
                decoding="async"
                className={`block w-full h-auto ${playing ? "invisible" : ""}`}
            />

            {playing ? (
                <video
                    src={src}
                    poster={poster}
                    autoPlay
                    muted
                    playsInline
                    controls
                    className="absolute inset-0 w-full h-full"
                    {...props}
                />
            ) : (
                <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label={`Play ${title}${duration ? `, ${duration}` : ""}`}
                    className="absolute inset-0 flex items-center justify-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
                >
                    {/* The scrim only has to lift the button off a busy screenshot,
                        so it stays light enough to read the design underneath. */}
                    <span className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors duration-300" />
                    <span className="relative flex flex-col items-center gap-2.5 md:gap-3">
                        <span className="flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-full bg-background shadow-lg transition-transform duration-300 group-hover:scale-105">
                            <svg
                                viewBox="0 0 24 24"
                                className="w-6 h-6 md:w-8 md:h-8 translate-x-[2px] fill-foreground"
                                aria-hidden="true"
                            >
                                <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.5-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
                            </svg>
                        </span>
                        {duration && (
                            <span className="px-3 py-1.5 rounded-full bg-background shadow-md text-xs font-semibold tracking-wide text-foreground/70">
                                Watch the walkthrough · {duration}
                            </span>
                        )}
                    </span>
                </button>
            )}
        </div>
    );
};

export default PosterVideo;
