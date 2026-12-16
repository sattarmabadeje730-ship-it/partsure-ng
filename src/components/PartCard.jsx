import { naira } from "../data/demoParts.js";
export const PartArt = ({ cat }) => (
  <svg
    viewBox="0 0 120 68"
    width="46%"
    role="img"
    aria-label={cat + " part illustration"}
  >
    <circle
      cx="60"
      cy="34"
      r="26"
      fill="none"
      stroke="#9DB0A8"
      strokeWidth="2"
    />
    <circle
      cx="60"
      cy="34"
      r="10"
      fill="none"
      stroke="#FF6B35"
      strokeWidth="2"
    />
    <circle
      cx="60"
      cy="34"
      r="38"
      fill="none"
      stroke="#9DB0A8"
      strokeOpacity=".3"
      strokeDasharray="3 4"
    />
    <text
      x="60"
      y="64"
      textAnchor="middle"
      fontSize="7"
      fill="#9DB0A8"
      fontFamily="monospace"
    >
      {cat}
    </text>
  </svg>
);
export default function PartCard({ p }) {
  return (
    <article className="card">
      <div className="art">
        <img
          src={p.img}
          alt={p.name}
          width="300"
          height="300"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="body">
        <div>
          <span className="tag amber">Demo listing</span>
        </div>
        <h3>{p.name}</h3>
        <span className="mono">{p.no}</span>
        <span>
          Fits {p.make} {p.model}, {p.from}–{p.to}
        </span>
        <span className={"cond-" + p.cond}>Condition: {p.cond}</span>
        <span>
          {p.seller}, {p.loc}
        </span>
        <span>{p.warranty}</span>
        <div className="price">{naira(p.price)}</div>
        <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
          <a className="btn" href={"#/part/" + p.id}>
            View details
          </a>
          <a className="btn ghost" href={"#/part/" + p.id}>
            Request a quote
          </a>
        </div>
      </div>
    </article>
  );
}
