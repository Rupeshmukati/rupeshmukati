import { useState } from "react";
import SectionTitle from "../../components/SectionTitle";

const questions = [
  {
    question: "What is your core technical stack and area of expertise?",
    answer:
      "I specialize in full-stack web engineering with a strong focus on JavaScript/TypeScript, React, Node.js, and modern frontend architectures. My expertise spans building scalable SaaS interfaces, RESTful APIs, and responsive, high-performance web applications.",
  },
  {
    question: "How do you approach system architecture and code scalability?",
    answer:
      "I prioritize modular design, clean separation of concerns, and reusable component patterns. Before writing code, I focus on data flow, state management, and performance bottlenecks so the application remains maintainable as features and traffic grow.",
  },
  {
    question: "What is your experience working in agile, cross-functional teams?",
    answer:
      "I have extensive experience collaborating with product managers, UI/UX designers, and fellow engineers in agile environments. I actively participate in sprint planning, code reviews, and technical discussions to ensure business goals translate smoothly into production releases.",
  },
  {
    question: "How do you leverage AI and automation in your development workflow?",
    answer:
      "I integrate AI-assisted coding tools, prompt engineering, and automated workflows into my daily process for rapid prototyping, writing unit tests, debugging, and refactoring—allowing me to ship cleaner, well-documented code faster.",
  },
  {
    question: "What types of products or platforms have you built?",
    answer:
      "Over the past 8+ years, I have delivered multi-tenant SaaS dashboards, custom enterprise portals, high-conversion web platforms, and API-driven applications across industries like real estate, hospitality, biotech, and manufacturing.",
  },
  {
    question: "How do you ensure application performance, security, and quality?",
    answer:
      "I follow best practices including lazy loading, bundle optimization, secure authentication flows, and thorough cross-browser testing. Consistent code reviews and CI/CD pipelines help maintain stability across every deployment.",
  },
  {
    question: "Are you open to full-time remote roles and relocation?",
    answer:
      "Yes, I am actively exploring Senior Software Developer roles (remote or hybrid) where I can contribute to high-impact SaaS products, take ownership of complex features, and grow with a strong engineering team.",
  },
  {
    question: "Do you have experience mentoring junior developers?",
    answer:
      "Yes—technical mentorship has been a core part of my career. Having taught web development and guided junior engineers through code reviews and architecture decisions, I enjoy helping teams level up their engineering standards.",
  },
];

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(-1);
  const splitIndex = Math.ceil(questions.length / 2);
  const questionColumns = [
    questions.slice(0, splitIndex),
    questions.slice(splitIndex),
  ];

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-2">
      <SectionTitle title="Frequently Asked Questions" id="faq-title" />

      <div className="mb-10 grid grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-5">
        {questionColumns.map((column, columnIndex) => {
          const firstQuestionIndex =
            columnIndex === 0 ? 0 : splitIndex;

          return (
            <div key={columnIndex} className="space-y-3 md:space-y-4">
              {column.map((item, columnQuestionIndex) => {
                const index = firstQuestionIndex + columnQuestionIndex;
                const isOpen = openQuestion === index;
                const answerId = `faq-answer-${index}`;

                return (
                  <article
                    key={item.question}
                    className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]"
                  >
                    <h3 className="m-0">
                      <button
                        id={`faq-question-${index}`}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenQuestion(isOpen ? -1 : index)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white transition hover:text-tertiary sm:text-base"
                      >
                        <span>{item.question}</span>
                        <i
                          className={`ri-add-line shrink-0 text-xl text-tertiary transition-transform duration-200 ${
                            isOpen ? "rotate-45" : ""
                          }`}
                          aria-hidden="true"
                        ></i>
                      </button>
                    </h3>
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-300 ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mb-0 px-5 pb-5 text-sm leading-6 text-white/70">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FAQ;
