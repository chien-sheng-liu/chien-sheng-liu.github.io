"use client";

import { CountUp } from "./useLoopPhase";

const ROUTES = [
  { id: "a", d: "M46 150 C 90 150, 92 104, 140 100 S 214 62, 262 44", className: "is-long" },
  { id: "b", d: "M214 112 C 232 96, 244 72, 262 44", className: "is-short" },
  { id: "a-school", d: "M46 150 C 70 132, 96 128, 118 132", className: "is-long is-thin" },
  { id: "b-school", d: "M214 112 C 182 120, 150 136, 118 132", className: "is-short is-thin" },
];

/**
 * Illustrative Zhunatong flow: two homes compared on rent, then on the
 * family's commute, revealing the true monthly cost.
 * @param {{ demo: object, phase: number, instant: boolean }} props
 */
export default function ZhunatongDemo({ demo, phase, instant }) {
  const isRouted = phase >= 1;
  const isTimed = phase >= 2;
  const isJudged = phase >= 3;
  const [homeA, homeB] = demo.homes;

  return (
    <div className="lp-zhu" data-phase={phase}>
      <header className="lp-zhu__masthead">
        <span>{demo.masthead}</span>
        <i aria-hidden="true">No. 01</i>
      </header>

      <svg className="lp-zhu__map" viewBox="0 0 300 180" aria-hidden="true">
        <defs>
          <pattern id="lp-zhu-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" />
          </pattern>
        </defs>
        <path className="lp-zhu__river" d="M0 70 C 60 60, 90 92, 150 82 S 250 104, 300 92" />
        <rect className="lp-zhu__block" x="150" y="128" width="64" height="34" />
        <rect className="lp-zhu__block" x="18" y="22" width="80" height="30" />
        {ROUTES.map((route) => (
          <path
            key={route.id}
            className={`lp-zhu__route ${route.className} ${isRouted ? "is-on" : ""}`}
            d={route.d}
            pathLength="1"
          />
        ))}
        <g className="lp-zhu__pin lp-zhu__pin--dest" transform="translate(262 44)">
          <rect x="-7" y="-7" width="14" height="14" />
          <text x="-12" y="4" textAnchor="end">{demo.office}</text>
        </g>
        <g className="lp-zhu__pin lp-zhu__pin--dest" transform="translate(118 132)">
          <rect x="-6" y="-6" width="12" height="12" />
          <text x="-8" y="22">{demo.school}</text>
        </g>
        <g className="lp-zhu__pin lp-zhu__pin--a" transform="translate(46 150)">
          <circle r="11" />
          <text y="4">A</text>
        </g>
        <g className="lp-zhu__pin lp-zhu__pin--b" transform="translate(214 112)">
          <circle r="11" />
          <text y="4">B</text>
        </g>
      </svg>

      <table className="lp-zhu__table">
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Home</span></th>
            <th scope="col">{demo.rentLabel}</th>
            <th scope="col">{demo.commuteLabel}</th>
          </tr>
        </thead>
        <tbody>
          {[homeA, homeB].map((home) => (
            <tr key={home.name}>
              <th scope="row">{home.name}</th>
              <td>${home.rent.toLocaleString("en-US")}</td>
              <td className={isTimed ? "is-on" : ""}>
                <CountUp value={home.hours} run={isTimed} decimals={1} instant={instant} /> {demo.hourUnit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className={`lp-zhu__note ${isJudged ? "is-struck" : ""}`}>{demo.rentNote}</p>

      <div className={`lp-zhu__stamp ${isJudged ? "is-on" : ""}`}>
        <small>{demo.verdictLead}</small>
        <strong>{demo.verdict}</strong>
      </div>
    </div>
  );
}
