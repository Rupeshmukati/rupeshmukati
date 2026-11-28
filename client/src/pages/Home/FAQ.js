import { useState } from "react";
import SectionTitle from "../../components/SectionTitle";

const questions = [
  {
    question: "What kind of web development work do you do?",
    answer:
      "I work on full-stack web applications and responsive websites, including React and Node.js projects, WordPress development, and improvements to existing sites.",
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "My experience includes JavaScript, React, Node.js, Express, MongoDB, WordPress, PHP, MySQL, HTML, CSS, Tailwind CSS, Next.js, REST APIs, jQuery, and WooCommerce.",
  },
  {
    question: "Can you work on an existing WordPress website?",
    answer:
      "Yes. My WordPress experience includes building and maintaining commercial websites, customizing themes, implementing responsive interfaces, and resolving website issues.",
  },
  {
    question: "How do I get started on a project?",
    answer:
      "Use the contact form or the contact details on this page. Sharing your goals, required features, preferred timeline, and any design references will help us discuss the right next steps.",
  },
  {
    question: "Do you use AI tools in your development workflow?",
    answer:
      "I explore AI-assisted development, prompt engineering, and workflow automation to support productivity. I review the output and use engineering judgment rather than relying on generated code blindly.",
  },
  {
    question: "What is your workflow when taking on a project?",
    answer:
      "I start by understanding your goals, audience, requirements, and timeline. Then we agree on the scope, milestones, and payment schedule before work begins. I share progress during development, gather feedback, refine the work, and finish with testing and handover.",
  },
  {
    question: "How do you ensure client satisfaction?",
    answer:
      "I clarify expectations early, keep communication open, share progress at agreed milestones, and use your feedback to refine the work. If you remain dissatisfied with the final output after I have had an opportunity to address your feedback, I provide a full refund.",
  },
  {
    question: "What are your payment terms?",
    answer:
      "Projects start with a deposit, followed by payments at agreed milestones. We will confirm the milestone plan and payment amounts together before work begins.",
  },
];

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(0);
  const splitIndex = Math.ceil(questions.length / 2);
  const questionColumns = [
    questions.slice(0, splitIndex),
    questions.slice(splitIndex),
  ];

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-2">
      <SectionTitle title="Frequently Asked Questions" id="faq-title" />

      <div className="mx-auto mb-10 grid max-w-6xl grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-5">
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
