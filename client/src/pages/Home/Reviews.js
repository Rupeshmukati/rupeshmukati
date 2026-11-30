import { useEffect, useRef, useState } from "react";
import SectionTitle from "../../components/SectionTitle";

const reviews = [
  {
    name: "Ideata Analytics",
    role: "Product Team",
    quote: "Presenting complex data analytics solutions in a simple, visually engaging way was our top priority. The clean UI structure and crisp typography make our platform look enterprise-ready.",
  },
  {
    name: "Mangla Pumps",
    role: "Sales & Operations",
    quote: "We needed a structured digital catalog where distributors and industrial buyers can easily filter pump specifications. The site is fast, practical, and easy to navigate.",
  },
  {
    name: "Rhythm Resitel (NRI)",
    role: "Marketing Desk",
    quote: "Our NRI investment landing pages required high trust, clear ROI breakdowns, and smooth lead capture forms. The final execution elevated our digital campaigns significantly.",
  },
  {
    name: "SS Infinitus",
    role: "Project Management",
    quote: "Real estate buyers judge a project by its online presentation first. The gallery layouts, floor plan previews, and mobile responsiveness turned out super polished.",
  },
  {
    name: "Skin Life Clinic",
    role: "Clinic Director",
    quote: "Aesthetic clinics need a calm, premium look online. The color palette, treatment breakdown pages, and WhatsApp consultation flow fit our brand perfectly.",
  },
  {
    name: "Wear Jiti",
    role: "Founder",
    quote: "Fashion e-commerce depends heavily on visual appeal and fast mobile loading. Our product lookbooks and checkout journey work seamlessly across all screen sizes.",
  },
  {
    name: "Nestin Store",
    role: "Store Operations",
    quote: "Organizing a wide range of home and lifestyle products without cluttering the homepage was handled brilliantly. Our customers find what they need within seconds.",
  },
  {
    name: "Narayana Coaching - Indore",
    role: "Center Administration",
    quote: "Parents and students look for quick course details, batch timings, and inquiry callbacks. The regional landing portal is lightweight, clear, and converts inquiries effectively.",
  },
  {
    name: "Simcha Island",
    role: "Operations Team",
    quote: "For an adventure and leisure destination, the website needed high energy and vibrant visuals. Visitors love exploring attractions and booking tickets online.",
  },
  {
    name: "Pacetronix",
    role: "Corporate Communications",
    quote: "As a medical device manufacturer, precision and regulatory credibility are everything for us. Our corporate site communicates our engineering standards clearly.",
  },
  {
    name: "MODN (New Zealand)",
    role: "Creative Lead",
    quote: "Minimalist design with sharp attention to spacing and typography. The build matched our brand aesthetic down to the smallest UI detail.",
  },
  {
    name: "Flywheel Coworking (USA)",
    role: "Community Manager",
    quote: "Our workspace members and prospective teams needed an intuitive way to explore membership plans and book tours. The site feels modern, welcoming, and responsive.",
  },
  {
    name: "IGS - Integrated Group Services (Australia)",
    role: "Operations Lead",
    quote: "From initial wireframes to final deployment, the workflow was smooth and transparent. Our corporate service pages are well-structured and load reliably.",
  },
  {
    name: "Executive Parking Inc (USA)",
    role: "Management Team",
    quote: "We wanted a straightforward, authoritative web presence for our commercial parking management services. Everything was delivered on time with zero technical hiccups.",
  },
  {
    name: "Cornerstone Custom Construction (USA)",
    role: "Project Director",
    quote: "Showcasing custom home builds requires large, crisp project galleries that don't lag. The portfolio layout highlights our craftsmanship beautifully.",
  },
];

function getVisibleReviewCount() {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 768) return 3;
  if (window.innerWidth >= 480) return 2;
  return 1;
}

function Reviews() {
  const [currentPage, setCurrentPage] = useState(0);
  const [visibleCount, setVisibleCount] = useState(getVisibleReviewCount);
  const trackRef = useRef(null);
  const [trackOffset, setTrackOffset] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const nextVisibleCount = getVisibleReviewCount();
      setVisibleCount(nextVisibleCount);
      setCurrentPage((page) =>
        Math.min(page, reviews.length - nextVisibleCount)
      );
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const updateTrackOffset = () => {
      const slide = trackRef.current?.children[currentPage];
      setTrackOffset(slide ? slide.offsetLeft : 0);
    };

    updateTrackOffset();
    window.addEventListener("resize", updateTrackOffset);
    return () => window.removeEventListener("resize", updateTrackOffset);
  }, [currentPage, visibleCount]);

  const pageCount = reviews.length - visibleCount + 1;

  const showPrevious = () => {
    setCurrentPage((page) => (page === 0 ? pageCount - 1 : page - 1));
  };

  const showNext = () => {
    setCurrentPage((page) => (page === pageCount - 1 ? 0 : page + 1));
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="py-2"
    >
      <SectionTitle title="Client Reviews" id="reviews-title" />

      <div className="mb-10">
        <div className="review-slider-viewport" aria-live="polite">
          <div
            ref={trackRef}
            className="review-slider-track"
            style={{
              transform: `translate3d(-${trackOffset}px, 0, 0)`,
            }}
          >
            {reviews.map((review) => (
              <article
                key={review.name}
                className="review-slide-card flex min-h-[280px] shrink-0 flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-colors duration-200 hover:border-tertiary/50"
                style={{
                  flexBasis: `calc((100% - ${(visibleCount - 1) * 16}px) / ${visibleCount})`,
                }}
              >
                <i
                  className="ri-double-quotes-l mb-4 text-3xl text-tertiary"
                  aria-hidden="true"
                ></i>
                <blockquote className="mb-5 flex-1 text-sm leading-7 text-white/80">
                  {review.quote}
                </blockquote>
                <footer className="border-t border-white/10 pt-4">
                  <h3 className="text-sm font-semibold text-white">
                    {review.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/55">{review.role}</p>
                </footer>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-xl text-white transition hover:border-tertiary hover:text-tertiary"
          >
            <i className="ri-arrow-left-s-line" aria-hidden="true"></i>
          </button>

          <div className="flex items-center gap-2" aria-label="Review pages">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentPage(index)}
                aria-label={`Go to review page ${index + 1}`}
                aria-current={currentPage === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  currentPage === index
                    ? "w-6 bg-tertiary"
                    : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-xl text-white transition hover:border-tertiary hover:text-tertiary"
          >
            <i className="ri-arrow-right-s-line" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Reviews;
