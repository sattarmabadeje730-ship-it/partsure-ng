import { VEHICLES, yearsFor } from "../data/demoVehicles.js";
export default function VehicleSelector({ v, onChange }) {
  const set = (k, val) =>
    onChange(
      k === "make"
        ? { make: val, model: "", year: "" }
        : k === "model"
          ? { ...v, model: val, year: "" }
          : { ...v, year: val },
    );
  const sel = [v.make, v.model, v.year].filter(Boolean).join(" ");
  const qs = new URLSearchParams(
    Object.entries(v).filter(([, x]) => x),
  ).toString();
  return (
    <div>
      <div className="sel">
        <label>
          Make
          <select value={v.make} onChange={(e) => set("make", e.target.value)}>
            <option value="">Select make</option>
            {Object.keys(VEHICLES).map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <label>
          Model
          <select
            value={v.model}
            disabled={!v.make}
            onChange={(e) => set("model", e.target.value)}
          >
            <option value="">Select model</option>
            {v.make &&
              Object.keys(VEHICLES[v.make]).map((m) => (
                <option key={m}>{m}</option>
              ))}
          </select>
        </label>
        <label>
          Year
          <select
            value={v.year}
            disabled={!v.model}
            onChange={(e) => set("year", e.target.value)}
          >
            <option value="">Select year</option>
            {yearsFor(v.make, v.model).map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <a className="btn" href={"#/parts" + (qs ? "?" + qs : "")}>
          Find parts
        </a>
      </div>
      <span className="chip chip-anim" key={sel} aria-live="polite">
        {sel ? "Selected: " + sel : "No vehicle selected"}
      </span>
      <p className="mono" style={{ marginTop: ".8rem", fontSize: ".75rem" }}>
        Demo vehicle list. Not a real catalogue.
      </p>
    </div>
  );
}
