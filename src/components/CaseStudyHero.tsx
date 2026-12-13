import { useState } from "react";
import PresentationModal from "./PresentationModal";
import { MonitorPlay } from "lucide-react";

interface CaseStudyHeroProps {
  title: string;
  subtitle: string;
  role: string;
  timeline: string;
  tools?: string;
  team: string;
  heroImage?: string;
  accentColor?: string;
  imageClassName?: string;
  backgroundColor?: string;
  imageFit?: "cover" | "contain" | "fill";
  rightImage?: string;
  rightImageClassName?: string;
  presentationRoute?: string;
  modalThemeColor?: string;
}

const CaseStudyHero = ({
  title,
  subtitle,
  role,
  timeline,
  tools,
  team,
  heroImage,
  accentColor = "from-airbnb-red/80 to-airbnb-red/60",
  imageClassName = "",
  backgroundColor,
  imageFit = "cover",
  rightImage,
  rightImageClassName = "",
  presentationRoute,
  modalThemeColor,
}: CaseStudyHeroProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      /* The site's old stylesheet still caps every bare <section> at 1100px
         and pads it, which squeezed this hero's text into a narrow centred
         band while its background and its mockup — both absolutely placed
         against the window — kept running to the screen's edges. Above
         1100px that cap is the only thing holding the text in, so it comes
         off there and nowhere else: narrower screens render exactly as
         they did. */
      className="w-full min-h-screen flex items-end pt-16 min-[1100px]:max-w-none min-[1100px]:px-0"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-screen z-0">
        {heroImage && (
          <img
            src={heroImage}
            alt={title}
            className={`w-full h-full object-${imageFit} ${imageClassName}`}
          />
        )}
        <div className={`absolute inset-0 bg-gradient-to-br ${accentColor}`} />
      </div>

      {/* Absolute Right Image Safely Anchored to Bottom Right (Hidden on Mobile) */}
      {rightImage && (
        <div className="hidden md:flex absolute bottom-0 right-0 z-[5] w-[95vw] md:w-[70vw] lg:w-[60vw] xl:w-[50vw] h-[90vh] items-end justify-end pointer-events-none pr-8 pb-12 md:pr-16 md:pb-20 xl:pr-24 xl:pb-20">
          <img
            src={rightImage}
            alt={`${title} mockup`}
            className={`max-w-full max-h-full object-contain object-right-bottom drop-shadow-2xl translate-x-[2%] ${rightImageClassName}`}
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 w-full pb-12 md:pb-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            {/* Left - Project Meta */}
            <div className="md:col-span-4 lg:col-span-3">
              <div className="space-y-6 text-primary-foreground">
                <div>
                  <h3 className="text-sm font-semibold tracking-widest uppercase opacity-70 mb-1">
                    ROLE
                  </h3>
                  <p className="text-base font-medium">{role}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-widest uppercase opacity-70 mb-1">
                    DURATION
                  </h3>
                  <p className="text-base font-medium">{timeline}</p>
                </div>
                {tools && (
                  <div>
                    <h3 className="text-sm font-semibold tracking-widest uppercase opacity-70 mb-1">
                      TOOLS
                    </h3>
                    <p className="text-base font-medium">{tools}</p>
                  </div>
                )}
                <div>
                  <h3 className="text-sm font-semibold tracking-widest uppercase opacity-70 mb-1">
                    TEAM
                  </h3>
                  <p className="text-base font-medium">{team}</p>
                </div>
              </div>
            </div>

            {/* Mobile inline image (hidden on desktop) */}
            {rightImage && (
              <div className="md:hidden mt-8 w-full flex justify-center">
                <img
                  src={rightImage}
                  alt={`${title} mockup`}
                  className={`max-w-full h-auto object-contain drop-shadow-2xl ${rightImageClassName}`}
                />
              </div>
            )}

            {/* Right - Title (Hidden if rightImage is present) */}
            {!rightImage && (
              <div className="md:col-span-8 lg:col-span-9 hidden">
                <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-primary-foreground mb-4 leading-tight">
                  {title}
                </h1>
                <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl">
                  {subtitle}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Presentation Elements */}
      {presentationRoute && (
        <>
          <button
            onClick={() => setIsModalOpen(true)}
            className="absolute bottom-24 right-8 z-[30] p-3 text-white/50 hover:text-white transition-all duration-300 hover:scale-110"
            aria-label="View Project Presentation"
          >
            <MonitorPlay className="w-6 h-6" />
          </button>
          
          <PresentationModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            targetRoute={presentationRoute}
            themeColor={modalThemeColor}
          />
        </>
      )}
    </section>

  );
};

export default CaseStudyHero;
