import { useEffect, useRef, useState } from "react";
import SectionTitle from "../../components/SectionTitle";

const reviews = [
  {
    name: "Ideata Analytics",
    role: "Product Team",
    quote: "Our analytics platform now presents complex information in a clear, engaging format. The improved interface structure and typography help visitors understand our solutions faster and submit more relevant enquiries.",
  },
  {
    name: "Mangla Pumps",
    role: "Sales & Operations",
    quote: "The new pump catalog is practical, organized, and easy to use across devices. Distributors and industrial buyers can compare specifications quickly, making product discussions and sales enquiries much more efficient.",
  },
  {
    name: "Rhythm Resitel (NRI)",
    role: "Marketing Desk",
    quote: "The investment landing pages clearly communicate ROI and build confidence for NRI visitors. A smoother enquiry journey has helped our marketing campaigns generate more focused and qualified leads.",
  },
  {
    name: "SS Infinitus",
    role: "Project Management",
    quote: "The polished galleries, floor-plan previews, and reliable mobile layouts make our properties easier to evaluate online. Project presentations are now clearer, and serious buyer enquiries come through with better context.",
  },
  {
    name: "Skin Life Clinic",
    role: "Clinic Director",
    quote: "Our website feels calm, premium, and easy to navigate. Clear treatment pages and a simple consultation flow have made it easier for visitors to take the next step and contact the clinic.",
  },
  {
    name: "Wear Jiti",
    role: "Founder",
    quote: "The new mobile storefront loads quickly and presents the collection beautifully. A smoother browsing and checkout journey has helped customers explore products with confidence and complete purchases more easily.",
  },
  {
    name: "Nestin Store",
    role: "Store Operations",
    quote: "Our wide product range now feels organized instead of overwhelming. Intuitive categories and search journeys help customers find suitable items faster, creating clearer paths to purchases and enquiries.",
  },
  {
    name: "Narayana Coaching - Indore",
    role: "Center Administration",
    quote: "The regional portal presents course options, batch timings, and callback requests in a lightweight, approachable format. Parents and students can now find relevant information and enquire without confusion.",
  },
  {
    name: "Simcha Island",
    role: "Operations Team",
    quote: "Our destination website now captures the energy of the experience while staying easy to explore. Clear attraction information and a simple booking flow have encouraged more online ticket enquiries.",
  },
  {
    name: "Pacetronix",
    role: "Corporate Communications",
    quote: "The website communicates our medical-device expertise with precision and credibility. Structured product pages make technical information easier to review and have brought in more informed business enquiries.",
  },
  {
    name: "MODN (New Zealand)",
    role: "Creative Lead",
    quote: "The final website is minimal, distinctive, and consistent with our brand. Thoughtful spacing, typography, and responsive layouts create an experience that feels refined across every screen.",
  },
  {
    name: "Flywheel Coworking (USA)",
    role: "Community Manager",
    quote: "Membership plans and tour options are now easy for prospective teams to compare. The modern, responsive experience provides a clear lead path and has encouraged more scheduled visits.",
  },
  {
    name: "IGS - Integrated Group Services (Australia)",
    role: "Operations Lead",
    quote: "The project moved smoothly from wireframes to a reliable, production-ready website. Well-structured service pages now explain our capabilities clearly and bring in more qualified enquiries.",
  },
  {
    name: "Executive Parking Inc (USA)",
    role: "Management Team",
    quote: "The new web presence is direct, professional, and easy to trust. Clear service details and a prominent contact journey have made it simpler for commercial clients to understand and reach us.",
  },
  {
    name: "Cornerstone Custom Construction (USA)",
    role: "Project Director",
    quote: "The image-rich portfolio showcases our custom work with speed and clarity. Optimized galleries and concise project details give potential clients a strong understanding of our craftsmanship and services.",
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
