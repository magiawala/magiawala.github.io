import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

interface HeaderProps {
  /** "default" sits over a full-bleed case study hero, so links start white. */
  variant?: "home" | "default" | "standard";
}

const Header = ({ variant = "default" }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsVisible(!(y > lastScrollY.current && y > 64));
      setIsScrolled(y > 24);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/" || location.pathname === "";

  const goToSection = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  // Over a dark hero the links must start white and go dark once the bar fills in.
  const overHero = variant === "default" && !isScrolled;
  const link = [
    "text-[15px] font-medium tracking-[0.01em] transition-colors duration-200",
    overHero ? "text-white/80 hover:text-white" : "text-foreground/70 hover:text-foreground",
  ].join(" ");

  return (
    <nav
      className={[
        "fixed top-0 inset-x-0 z-[999] transition-[transform,background-color,backdrop-filter] duration-300",
        isVisible ? "translate-y-0" : "-translate-y-full",
        isScrolled && !overHero ? "bg-white/85 backdrop-blur-md" : "bg-transparent",
      ].join(" ")}
    >
      <div className="max-w-[1080px] mx-auto px-5 md:px-6">
        <div className="flex items-center justify-end gap-8 md:gap-10 py-5 md:py-6">
          <Link to="/about" className={link}>
            About
          </Link>
          <a href="#builds" onClick={goToSection("builds")} className={`${link} cursor-pointer`}>
            Builds
          </a>
          <Link to="/resume" className={link}>
            Resume
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;
