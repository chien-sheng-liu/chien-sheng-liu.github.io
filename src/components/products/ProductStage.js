"use client";

import { useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import SeekentialDemo from "./SeekentialDemo";
import ZhunatongDemo from "./ZhunatongDemo";
import { useIsVisible, useLoopPhase } from "./useLoopPhase";

const PHASE_DURATIONS = [1800, 2000, 2600, 3400];
const FINAL_PHASE = PHASE_DURATIONS.length - 1;
const MAX_TILT_DEG = 6;

const demos = {
  seekential: SeekentialDemo,
  zhunatong: ZhunatongDemo,
};

/**
 * One product: a browser-framed animated demo plus its pitch.
 * @param {{ product: object, labels: { live: string, demoNote: string, visit: string }, index: number }} props
 */
export default function ProductStage({ product, labels, index }) {
  const stageRef = useRef(null);
  const reduced = useReducedMotion();
  const inView = useIsVisible(stageRef, 0.3);
  const loopPhase = useLoopPhase(inView && !reduced, PHASE_DURATIONS);
  const phase = reduced ? FINAL_PHASE : loopPhase;
  const Demo = demos[product.id];

  const handlePointerMove = (event) => {
    const stage = stageRef.current;
    if (!stage || reduced || event.pointerType !== "mouse") return;
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    stage.style.setProperty("--lp-mx", `${(x * 100).toFixed(1)}%`);
    stage.style.setProperty("--lp-my", `${(y * 100).toFixed(1)}%`);
    stage.style.setProperty("--lp-ry", `${((x - 0.5) * MAX_TILT_DEG * 2).toFixed(2)}deg`);
    stage.style.setProperty("--lp-rx", `${((0.5 - y) * MAX_TILT_DEG).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--lp-ry", "0deg");
    stage.style.setProperty("--lp-rx", "0deg");
  };

  return (
    <div
      ref={stageRef}
      className={`lp-stage lp-stage--${product.id} jre-reveal`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className="lp-stage__index" aria-hidden="true">0{index + 1}</span>

      <div className="lp-stage__frame">
        <div className="lp-stage__bar">
          <span className="lp-stage__dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="lp-stage__url">
            <span aria-hidden="true">https://</span>{product.domain}
          </span>
          <span className="lp-live"><b aria-hidden="true" />{labels.live}</span>
        </div>
        <div className="lp-stage__screen">
          <Demo demo={product.demo} phase={phase} instant={Boolean(reduced)} />
          <span className="lp-stage__progress" aria-hidden="true">
            {PHASE_DURATIONS.map((duration, step) => (
              <i key={duration} className={step <= phase ? "is-on" : ""} />
            ))}
          </span>
        </div>
        <span className="lp-stage__note">{labels.demoNote}</span>
        <i className="lp-stage__spotlight" aria-hidden="true" />
      </div>

      <div className="lp-stage__info">
        <div className="lp-stage__brand">
          <span className="lp-stage__logo">
            <Image src={product.logo} alt={`${product.name} logo`} width={product.logoWidth} height={product.logoHeight} />
          </span>
          {product.id === "zhunatong" && <strong>{product.name}</strong>}
        </div>
        <h3>{product.tagline}</h3>
        <p>{product.description}</p>
        <ul className="lp-stage__features">
          {product.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <a className="lp-stage__cta" href={product.url} target="_blank" rel="noopener noreferrer">
          <span>{labels.visit} {product.domain}</span>
          <i aria-hidden="true">↗</i>
        </a>
        {product.siteNote && <small className="lp-stage__site-note">{product.siteNote}</small>}
      </div>
    </div>
  );
}
