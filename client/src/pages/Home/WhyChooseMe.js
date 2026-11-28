import SectionTitle from "../../components/SectionTitle";

const reasons = [
  {
    icon: "ri-code-s-slash-line",
    title: "Full-stack perspective",
    description:
      "Experience across React interfaces and Node.js backends helps me consider the whole product, not just one screen.",
  },
  {
    icon: "ri-wordpress-line",
    title: "WordPress experience",
    description:
      "I have built and maintained commercial WordPress websites, including theme customization and responsive frontend work.",
  },
  {
    icon: "ri-layout-masonry-line",
    title: "User-focused delivery",
    description:
      "I work to turn design and project requirements into clear, responsive experiences that are practical to use and maintain.",
  },
  {
    icon: "ri-chat-smile-3-line",
    title: "Clear communication",
    description:
      "My web development instructor experience helps me explain technical choices clearly and collaborate with different stakeholders.",
  },
  {
    icon: "ri-sparkling-line",
    title: "Curious about better workflows",
    description:
      "I explore AI-assisted development and workflow automation as tools to support thoughtful, efficient delivery.",
  },
  {
    icon: "ri-history-line",
    title: "Experience since 2018",
    description:
      "My career spans WordPress development, teaching, and full-stack development for a variety of client projects.",
  },
];

function WhyChooseMe() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-title"
      className="py-2"
    >
      <SectionTitle title="Why Choose Me" id="why-choose-title" />

      <div className="grid grid-cols-1 gap-4 pb-10 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason) => (
          <article
            key={reason.title}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-tertiary/50 hover:bg-white/[0.07]"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-tertiary/30 bg-tertiary/10 text-xl text-tertiary">
              <i className={reason.icon} aria-hidden="true"></i>
            </div>
            <h3 className="mb-2 text-base font-semibold text-secondary">
              {reason.title}
            </h3>
            <p className="mb-0 text-sm leading-6 text-white/75">
              {reason.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseMe;
