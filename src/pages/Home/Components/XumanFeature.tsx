import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiLayers, FiZap } from "react-icons/fi";
import TypewriterText from "./Layout/TypewriterText";
import { xuman } from "../utils";

const focusAreas = [
  {
    title: "Application performance",
    description:
      "Improving the performance and responsiveness of the Xuman App.",
    Icon: FiZap,
  },
  {
    title: "Scalable fullstack solutions",
    description:
      "Designing maintainable solutions that can evolve as the product grows.",
    Icon: FiLayers,
  },
];

const XumanFeature = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      id="xuman"
      aria-labelledby="xuman-title"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
      className="ambient-panel relative mt-12 scroll-mt-24 overflow-hidden border border-primary/25 lg:mt-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12 lg:p-12">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-primary">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
              Current role
            </span>
            <span className="text-xs text-ink-muted">{xuman.period}</span>
          </div>

          <h3 id="xuman-title" className="mt-6 text-4xl font-medium tracking-[-0.045em] text-ink sm:text-5xl">
            {xuman.company}
          </h3>
          <p className="mt-3 text-base font-medium text-primary">{xuman.role}</p>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
            Building for the next stage of the Xuman App, working across the
            full stack to improve application performance and design scalable
            solutions that keep pace with an evolving product.
          </p>

          <div className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
            {focusAreas.map(({ title, description, Icon }) => (
              <div key={title} className="min-w-0">
                <Icon aria-hidden="true" className="mb-3 h-5 w-5 text-primary" />
                <h4 className="text-sm font-medium text-ink">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">{description}</p>
              </div>
            ))}
          </div>
          <a
            href={xuman.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
          >
            Explore Xuman
            <FiArrowUpRight aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-7 border-t border-border pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div>
            <p className="eyebrow min-h-[0.8rem] text-primary">
              <TypewriterText text="Beyond the portfolio" speedMs={42} />
            </p>
            <p className="mt-6 text-3xl font-medium leading-tight tracking-[-0.035em] text-ink sm:text-4xl">
              Follow my journey on Xuman.
            </p>
            <p className="mt-4 text-sm leading-7 text-ink-secondary sm:text-base">
              Connect with me where I&apos;m building. Let&apos;s talk product,
              performance, scalable systems, and what comes next.
            </p>
          </div>

          <div className="min-w-0 border border-border/80 bg-page/50 p-4 sm:p-5">
            <p className="text-sm font-medium text-ink">Rohan Saluja</p>
            <p className="mt-1 break-all text-xs text-ink-muted">@rohan1saluja</p>
            <a
              href={xuman.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 flex items-center justify-between gap-3 bg-primary px-4 py-3 text-sm font-medium text-page transition-opacity hover:opacity-90"
            >
              Connect on Xuman
              <FiArrowUpRight aria-hidden="true" className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default XumanFeature;
