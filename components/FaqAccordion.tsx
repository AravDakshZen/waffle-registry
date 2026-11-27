import { useState } from "react";

interface FaqItem {
  id: string;
  num: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    num: "01",
    question: "What is Waffle?",
    answer:
      "A React component library for dark, data-dense products: trading terminals, dashboards and AI operator screens. Components install with the shadcn CLI into your own project, so you own the source.",
  },
  {
    id: "faq-2",
    num: "02",
    question: "Is it free?",
    answer:
      "Most components are free to install and use. Composed screens, the full dashboards and the React landing page templates are paid, and a paid plan unlocks all of them.",
  },
  {
    id: "faq-3",
    num: "03",
    question: "How do I install a component?",
    answer:
      "Run the shadcn CLI command shown on the component page. It writes the source into your project, where you can edit it like any other file of yours.",
  },
  {
    id: "faq-4",
    num: "04",
    question: "Does it work with an existing shadcn project?",
    answer:
      "Yes. It uses the same registry format, the same token conventions and the same class utilities, so components drop in without a theme rewrite.",
  },
  {
    id: "faq-5",
    num: "05",
    question: "We don't have a designer. Is this enough?",
    answer:
      "For most screens, yes. The components and full dashboards already make the design calls: what reads first, how numbers line up, how each state looks. For a screen that still needs a designer's eye, I can design it with you.",
  },
  {
    id: "faq-6",
    num: "06",
    question: "Can I restyle a dashboard I already have?",
    answer:
      "Yes. Swap your parts for the matching components one at a time, starting with the screen your users find hardest to read. Each one is plain source in your repo, so nothing forces a rewrite.",
  },
  {
    id: "faq-7",
    num: "07",
    question: "Can I use it in commercial work?",
    answer:
      "Yes. Installed components can be used in client and commercial projects. Paid screens and templates are licensed per account and can't be resold as your own template.",
  },
];

export function FaqAccordion() {
  const [openFaq, setOpenFaq] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenFaq((prev) => (prev === id ? null : id));
  };

  return (
    <dl className="raised overflow-hidden rounded-2xl border border-foreground/[0.08] bg-[color-mix(in_srgb,var(--foreground)_3.5%,var(--background))] dark:bg-[#0a0a0c]">
      {FAQS.map((faq) => {
        const isOpen = openFaq === faq.id;
        return (
          <div key={faq.id} className="border-b border-foreground/[0.08] last:border-b-0">
            <dt>
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${faq.id}`}
                className="flex w-full items-center gap-5 px-8 py-6 text-left md:px-10 cursor-pointer select-none transition-colors hover:bg-foreground/[0.02]"
              >
                <span className="w-6 shrink-0 font-mono text-[12px] tabular-nums text-foreground/35">
                  {faq.num}
                </span>
                <span className="flex-1 text-[16px] text-foreground/90 font-medium">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`text-[20px] leading-none text-foreground/40 transition-transform duration-200 ${
                    isOpen ? "rotate-45 text-foreground" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </dt>
            <dd
              id={`faq-answer-${faq.id}`}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pl-[76px] pr-10 text-[14.5px] leading-relaxed text-foreground/55 md:pl-[84px]">
                  {faq.answer}
                </p>
              </div>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
