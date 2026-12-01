import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { RESUME_DOWNLOAD_URL } from "../resources/siteLinks";

const Header = () => {
  const { portfolioData } = useSelector((state) => state.root);
  const { socialurl } = portfolioData || {};
  const { whatsapp, instagram, linkedin, emailid } = socialurl || {};

  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const hasAnySocial = !!(whatsapp || instagram || linkedin || emailid);

  // Sticky header on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  const sharePortfolio = async () => {
    const url = window.location.href;
    setShareStatus("");

    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          text: "Check out my portfolio",
          url,
        });
        setShareStatus("Share Profile");
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = url;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        let copied;
        try {
          copied = document.execCommand("copy");
        } finally {
          textArea.remove();
        }
        if (!copied) throw new Error("Clipboard copy was not permitted.");
      }

      setShareStatus("Copied!");
    } catch (error) {
      if (error.name === "AbortError") return;
      console.error("Unable to share portfolio URL:", error);
      setShareStatus("Share failed");
    }
  };

  const shareButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-3 py-2 text-xs font-semibold text-gray-200 transition hover:border-tertiary hover:text-tertiary";

  const menuItems = [
    { id: "about", label: "About", icon: "ri-user-line" },
    { id: "experience", label: "Experience", icon: "ri-briefcase-line" },
    { id: "projects", label: "Projects", icon: "ri-folder-3-line" },
    { id: "why-choose", label: "Why Choose Me", icon: "ri-award-line" },
    { id: "reviews", label: "Reviews", icon: "ri-chat-quote-line" },
    { id: "courses", label: "Courses", icon: "ri-graduation-cap-line" },
    { id: "faq", label: "FAQ", icon: "ri-question-line" },
    { id: "contact", label: "Contact", icon: "ri-mail-send-line" },
  ];

  return (
    <>
      <header
        className={`w-full z-50 bg-primary border-b border-white/10 transition-all duration-300
        ${isSticky ? "fixed top-0 shadow-lg" : "relative"}`}
      >
        <div
          className={`max-w-[1350px] mx-auto sm:px-14 px-5 flex items-center justify-between transition-all duration-300
          ${isSticky ? "py-3" : "md:py-4 sm:py-3 py-2"}`}
        >
          {/* Logo */}
          <a href="/" aria-label="Rupesh Mukati - Web Developer">
            <h2 className="flex items-center gap-2 text-lg font-bold m-0">
              <span className="text-orange-500">R</span>
              <span className="text-white">K</span>
              <span className="text-emerald-400">M</span>
            </h2>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 text-xs">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="whitespace-nowrap text-gray-300 hover:text-emerald-400 transition"
                aria-label={`Go to ${item.label} section`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Social Icons */}
          {hasAnySocial && (
            <div className="flex gap-3">
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Number"
                >
                  <i className="ri-whatsapp-line text-gray-400 hover:text-emerald-400"></i>
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <i className="ri-linkedin-box-line text-gray-400 hover:text-emerald-400"></i>
                </a>
              )}
              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram profile"
                >
                  <i className="ri-instagram-line text-gray-400 hover:text-emerald-400"></i>
                </a>
              )}
              {emailid && (
                <a href={`mailto:${emailid}`} aria-label="Send email">
                  <i className="ri-mail-line text-gray-400 hover:text-emerald-400"></i>
                </a>
              )}
            </div>
          )}
          <button
            type="button"
            onClick={sharePortfolio}
            className={`${shareButtonClass} hidden sm:inline-flex`}
            aria-label="Share portfolio"
          >
            <i className="ri-share-line" aria-hidden="true"></i>
            {shareStatus || "Share Profile"}
          </button>
          <a
            href={RESUME_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md border border-tertiary px-3 py-2 text-xs font-semibold text-tertiary transition hover:bg-tertiary hover:text-primary sm:inline-flex"
          >
            Download Resume
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white text-xl"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <i className="ri-menu-line"></i>
          </button>
        </div>
      </header>

      {/* Spacer for sticky header */}
      {isSticky && <div className="h-[70px]"></div>}

      {/* Mobile Menu */}
      <aside
        className={`mobile-navigation-sidebar fixed bottom-0 right-0 top-0 z-[60] flex w-[min(86vw,320px)] flex-col overflow-hidden border-l border-tertiary/20 bg-primary shadow-[-24px_0_70px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out lg:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-5">
          <a
            href="/"
            aria-label="Rupesh Mukati - Web Developer"
            onClick={() => setMenuOpen(false)}
          >
            <span className="text-base font-bold">
              <span className="text-secondary">R</span>
              <span className="text-white">K</span>
              <span className="text-tertiary">M</span>
            </span>
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xl text-white/75 transition hover:border-tertiary/50 hover:bg-tertiary/10 hover:text-tertiary"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <i className="ri-close-line"></i>
          </button>
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto px-4 py-5" aria-label="Portfolio sections">
          <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
            Explore
          </p>
          <div className="space-y-1.5">
            {menuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="group flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-sm text-white/75 transition hover:bg-tertiary/10 hover:text-tertiary"
                aria-label={`Go to ${item.label} section`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-base text-tertiary transition group-hover:border-tertiary/30 group-hover:bg-tertiary/10">
                  <i className={item.icon} aria-hidden="true"></i>
                </span>
                <span className="flex-1 font-medium">{item.label}</span>
                <i className="ri-arrow-right-s-line text-lg text-white/25 transition group-hover:translate-x-0.5 group-hover:text-tertiary" aria-hidden="true"></i>
              </button>
            ))}
          </div>
        </nav>

        <div className="border-t border-white/10 bg-black/10 px-5 py-4">
          <button
            type="button"
            onClick={sharePortfolio}
            className={`${shareButtonClass} mb-3 h-12 w-full`}
            aria-label="Share portfolio"
          >
            <i className="ri-share-line" aria-hidden="true"></i>
            {shareStatus || "Share portfolio"}
          </button>
          <a
            href={RESUME_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-secondary text-sm font-semibold text-white shadow-[0_10px_28px_rgba(249,115,22,0.18)] transition hover:bg-white hover:text-primary"
          >
            <i className="ri-download-2-line text-lg" aria-hidden="true"></i>
            Download Resume
          </a>

          {hasAnySocial && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="mobile-sidebar-social">
                  <i className="ri-whatsapp-line"></i>
                </a>
              )}
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="mobile-sidebar-social">
                  <i className="ri-linkedin-box-line"></i>
                </a>
              )}
              {instagram && (
                <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="mobile-sidebar-social">
                  <i className="ri-instagram-line"></i>
                </a>
              )}
              {emailid && (
                <a href={`mailto:${emailid}`} aria-label="Email" className="mobile-sidebar-social">
                  <i className="ri-mail-line"></i>
                </a>
              )}
            </div>
          )}
        </div>
      </aside>

      <span className="sr-only" role="status" aria-live="polite">
        {shareStatus}
      </span>

      {/* Backdrop */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[55] bg-[#020617]/75 backdrop-blur-sm lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        ></div>
      )}
    </>
  );
};

export default Header;
