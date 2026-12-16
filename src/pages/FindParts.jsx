import { useState, useMemo } from "react";
import { PARTS, CATEGORIES, LOCATIONS, fits } from "../data/demoParts.js";
import { VEHICLES, yearsFor } from "../data/demoVehicles.js";
import PartCard from "../components/PartCard.jsx";
const E = {
  q: "",
  make: "",
  model: "",
  year: "",
  cat: "",
  cond: "",
  loc: "",
  sort: "relevance",
};
export default function FindParts({ init }) {
  const [f, setF] = useState({ ...E, ...init });
  const set = (k, v) =>
    setF((s) => ({
      ...s,
      [k]: v,
      ...(k === "make"
        ? { model: "", year: "" }
        : k === "model"
          ? { year: "" }
          : {}),
    }));
  const list = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    let r = PARTS.filter(
      (p) =>
        fits(p, f) &&
        (!f.cat || p.cat === f.cat) &&
        (!f.cond || p.cond === f.cond) &&
        (!f.loc || p.loc === f.loc) &&
        (!q || (p.name + " " + p.no).toLowerCase().includes(q)),
    );
    if (f.sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (f.sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (f.sort === "relevance" && q)
      r = [...r].sort(
        (a, b) =>
          b.name.toLowerCase().startsWith(q) -
          a.name.toLowerCase().startsWith(q),
      );
    return r;
  }, [f]);
  const S = ({ k, l, opts, dis }) => (
    <label>
      {l}
      <select
        value={f[k]}
        disabled={dis}
        onChange={(e) => set(k, e.target.value)}
      >
        <option value="">All</option>
        {opts.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="wrap">
      <div className="page-h">
        <h1 style={{ fontSize: "clamp(2rem,4vw,3.2rem)" }}>Find parts</h1>
        <p>
          <span className="tag amber">Demo data</span> Sample listings. Prices
          and sellers are invented.
        </p>
      </div>
      <div className="sec" style={{ paddingTop: "2rem" }}>
        <div className="filters" role="search">
          <label style={{ gridColumn: "span 2" }}>
            Part name or number
            <input
              style={{ background: "#fff" }}
              value={f.q}
              onChange={(e) => set("q", e.target.value)}
              placeholder="e.g. brake disc or DEMO-BD-1001"
            />
          </label>
          <S k="make" l="Make" opts={Object.keys(VEHICLES)} />
          <S
            k="model"
            l="Model"
            dis={!f.make}
            opts={f.make ? Object.keys(VEHICLES[f.make]) : []}
          />
          <S
            k="year"
            l="Year"
            dis={!f.model}
            opts={yearsFor(f.make, f.model).map(String)}
          />
          <S k="cat" l="Category" opts={CATEGORIES} />
          <S k="cond" l="Condition" opts={["new", "used", "refurbished"]} />
          <S k="loc" l="Location" opts={LOCATIONS} />
          <label>
            Sort
            <select
              value={f.sort}
              onChange={(e) => set("sort", e.target.value)}
            >
              <option value="relevance">Relevance</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
          <button
            className="btn ghost"
            style={{ alignSelf: "end" }}
            onClick={() => setF(E)}
          >
            Clear filters
          </button>
        </div>
        <p role="status" className="mono">
          {list.length} {list.length === 1 ? "result" : "results"}
        </p>
        {list.length ? (
          <div
            className="grid grid-anim"
            key={JSON.stringify(list.map((p) => p.id))}
          >
            {list.map((p) => (
              <PartCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>No parts match these filters</h3>
            <p>
              Try a different year, remove the condition filter, or clear all
              filters.
            </p>
            <button className="btn" onClick={() => setF(E)}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
