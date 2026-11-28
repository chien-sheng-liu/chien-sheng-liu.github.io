"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { liveProductsData } from "@/data/liveProductsData";
import ProductStage from "./ProductStage";
import { CountUp } from "./useLoopPhase";
import "./live-products.css";
import "./product-demos.css";

const lineReveal = {
  hidden: { y: "105%" },
  visible: (index) => ({
    y: "0%",
    transition: { duration: 0.95, delay: 0.1 + index * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

/**
 * "Built & Shipped" showcase for the products Morris founded and launched.
 * @param {{ locale?: "zh" | "en", id?: string }} props
 */
export default function LiveProducts({ locale = "zh", id = "products" }) {
  const t = liveProductsData[locale] || liveProductsData.zh;
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const reduced = useReducedMotion();
  const statsInView = useInView(statsRef, { once: true, amount: 0.6 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const glowShift = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const glowShiftReverse = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const labels = { live: t.live, demoNote: t.demoNote, visit: t.visit };
  const tickerItems = [...t.ticker, ...t.ticker];

  return (
    <section className="lp" id={id} ref={sectionRef} aria-labelledby={`${id}-title`}>
      <div className="lp__grid" aria-hidden="true" />
      <motion.i className="lp__glow lp__glow--seek" style={reduced ? undefined : { y: glowShift }} aria-hidden="true" />
      <motion.i className="lp__glow lp__glow--zhu" style={reduced ? undefined : { y: glowShiftReverse }} aria-hidden="true" />

      <header className="lp__head">
        <p className="lp__eyebrow"><b aria-hidden="true" />{t.eyebrow}</p>
        <motion.h2
          id={`${id}-title`}
          className="lp__title"
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="lp__title-en" aria-hidden="true">{t.titleEn}</span>
          {t.titleLines.map((line, index) => (
            <span className="lp__title-line" key={line}>
              <motion.span variants={lineReveal} custom={index}>
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>
        <p className="lp__lead">{t.lead}</p>
        <dl className="lp__stats" ref={statsRef}>
          {t.stats.map(([value, label]) => (
            <div key={label}>
              <dt>
                <CountUp value={Number(value)} run={statsInView} pad={value.length} instant={Boolean(reduced)} />
              </dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="lp__ticker" aria-hidden="true">
        <div className="lp__ticker-track">
          {tickerItems.map((item, index) => (
            <span key={`${item}-${index}`}>{item}<i>✦</i></span>
          ))}
        </div>
      </div>

      <div className="lp__stages">
        {t.products.map((product, index) => (
          <ProductStage key={product.id} product={product} labels={labels} index={index} />
        ))}
      </div>
    </section>
  );
}
