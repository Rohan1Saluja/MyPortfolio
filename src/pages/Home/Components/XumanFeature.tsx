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

        <div className="min-w-0 border-t border-border pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="eyebrow min-h-[0.8rem] text-primary">
            <TypewriterText text="Engineering focus" speedMs={42} />
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {focusAreas.map(({ title, description, Icon }) => (
              <div key={title} className="min-w-0">
                <Icon aria-hidden="true" className="mb-3 h-5 w-5 text-primary" />
                <h4 className="text-sm font-medium text-ink">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default XumanFeature;
