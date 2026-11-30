"use client";

import { CountUp } from "./useLoopPhase";

const RING_RADIUS = 34;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/**
 * Illustrative Seekential flow: a flat resume line is questioned,
 * rewritten with evidence, then scored against a job.
 * @param {{ demo: object, phase: number, instant: boolean }} props
 */
export default function SeekentialDemo({ demo, phase, instant }) {
  const isQuestioned = phase >= 1;
  const isRewritten = phase >= 2;
  const isScored = phase >= 3;
  const ringOffset = isScored ? RING_LENGTH * (1 - demo.score / 100) : RING_LENGTH;

  return (
    <div className="lp-seek" data-phase={phase}>
      <div className="lp-seek__glow" aria-hidden="true" />

      <section className={`lp-seek__before ${isRewritten ? "is-faded" : ""}`}>
        <small>{demo.beforeLabel}</small>
        <p>
          {demo.beforeLine}
          <i className="lp-seek__caret" aria-hidden="true" />
        </p>
      </section>

      <ul className="lp-seek__questions" aria-label={demo.questions.join(" ")}>
        {demo.questions.map((question, index) => (
          <li
            key={question}
            className={isQuestioned ? "is-on" : ""}
            style={{ transitionDelay: isQuestioned ? `${index * 160}ms` : "0ms" }}
          >
            {question}
          </li>
        ))}
      </ul>

      <section className={`lp-seek__after ${isRewritten ? "is-on" : ""}`}>
        <small>{demo.afterLabel}</small>
        <p>
          {demo.segments.map(([text, isKey], index) => (
            isKey ? (
              <mark key={`${text}-${index}`} style={{ transitionDelay: `${300 + index * 90}ms` }}>
                {text}
              </mark>
            ) : (
              <span key={`${text}-${index}`}>{text}</span>
            )
          ))}
        </p>
        <em>✓ {demo.footer}</em>
      </section>

      <section className={`lp-seek__score ${isScored ? "is-on" : ""}`}>
        <div className="lp-seek__ring">
          <svg viewBox="0 0 80 80" aria-hidden="true">
            <circle className="lp-seek__ring-track" cx="40" cy="40" r={RING_RADIUS} />
            <circle
              className="lp-seek__ring-fill"
              cx="40"
              cy="40"
              r={RING_RADIUS}
              strokeDasharray={RING_LENGTH}
              strokeDashoffset={ringOffset}
            />
          </svg>
          <strong>
            <CountUp value={demo.score} run={isScored} instant={instant} />
            <sup>%</sup>
          </strong>
        </div>
        <div>
          <small>{demo.scoreLabel}</small>
          <ul>
            {demo.chips.map((chip) => <li key={chip}>{chip}</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
