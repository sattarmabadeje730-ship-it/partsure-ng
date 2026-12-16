import { useState } from "react";
const contactOk = (v) =>
  /^\S+@\S+\.\S+$/.test(v) || /^[+\d][\d\s-]{6,}$/.test(v);
export default function DemoForm({ fields, storeKey, cta, init = {} }) {
  const [vals, setVals] = useState(init);
  const [errs, setErrs] = useState({});
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    fields.forEach((f) => {
      const v = (vals[f.k] || "").trim();
      if (f.req && !v) er[f.k] = "Enter " + f.l.toLowerCase() + ".";
      else if (f.k === "contact" && v && !contactOk(v))
        er[f.k] = "Enter a valid email or phone number.";
    });
    setErrs(er);
    if (Object.keys(er).length) return;
    try {
      const a = JSON.parse(localStorage.getItem(storeKey) || "[]");
      a.push({ ...vals, at: new Date().toISOString() });
      localStorage.setItem(storeKey, JSON.stringify(a));
    } catch {}
    setDone(true);
  };
  if (done)
    return (
      <div className="ok" role="status">
        Demo request recorded in this browser. Nothing was sent to a seller or
        server.
        <br />
        <button
          className="btn ghost"
          style={{ marginTop: ".7rem" }}
          onClick={() => {
            setDone(false);
            setVals(init);
          }}
        >
          Submit another
        </button>
      </div>
    );
  return (
    <form className="form" onSubmit={submit} noValidate>
      {fields.map((f) => {
        const P = f.area ? "textarea" : f.opts ? "select" : "input";
        return (
          <label key={f.k}>
            {f.l}
            {f.req && " *"}
            <P
              {...(f.area ? { rows: 3 } : {})}
              aria-invalid={!!errs[f.k]}
              aria-describedby={errs[f.k] ? f.k + "-e" : undefined}
              value={vals[f.k] || ""}
              onChange={(e) => setVals({ ...vals, [f.k]: e.target.value })}
            >
              {f.opts && [
                <option key="" value="">
                  Select
                </option>,
                ...f.opts.map((o) => <option key={o}>{o}</option>),
              ]}
            </P>
            {errs[f.k] && (
              <span id={f.k + "-e"} className="err" role="alert">
                {errs[f.k]}
              </span>
            )}
          </label>
        );
      })}
      <button className="btn" type="submit">
        {cta}
      </button>
      <span className="mono" style={{ fontSize: ".72rem" }}>
        Demo form: stored only in this browser.
      </span>
    </form>
  );
}
