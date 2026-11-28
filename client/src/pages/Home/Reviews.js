import SectionTitle from "../../components/SectionTitle";

function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="py-2"
    >
      <SectionTitle title="Client Reviews" id="reviews-title" />

      <div className="mb-10 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-tertiary/30 bg-tertiary/10 text-2xl text-tertiary">
          <i className="ri-chat-quote-line" aria-hidden="true"></i>
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white">
          Reviews are on the way
        </h3>
        <p className="mx-auto mb-5 max-w-xl text-sm leading-6 text-white/70">
          I’ll share client feedback here as soon as I have reviews approved for
          publication. Until then, feel free to get in touch to discuss your
          project.
        </p>
        <a
          href="#contact"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-tertiary px-5 py-2 text-sm font-semibold text-tertiary transition hover:bg-tertiary hover:text-primary"
        >
          Let’s talk
        </a>
      </div>
    </section>
  );
}

export default Reviews;
