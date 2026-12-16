import { PARTS, naira } from "../data/demoParts.js";
import QuoteForm from "../components/QuoteForm.jsx";
export default function PartDetails({ id }) {
  const p = PARTS.find((x) => x.id === id);
  if (!p)
    return (
      <div className="wrap sec">
        <h1>Part not found</h1>
        <p>This demo listing does not exist.</p>
        <a className="btn" href="#/parts">
          Back to Find Parts
        </a>
      </div>
    );
  return (
    <div className="wrap sec">
      <a href="#/parts">← Back to results</a>
      <div className="split" style={{ marginTop: "1.5rem" }}>
        <div>
          <div className="card">
            <div className="art" style={{ aspectRatio: "1/1" }}>
              <img
                src={p.img}
                alt={p.name}
                width="600"
                height="600"
                decoding="async"
              />
            </div>
          </div>
          <p className="mono" style={{ marginTop: ".6rem" }}>
            Demo product image. Ask the seller for photos of the exact item.
          </p>
        </div>
        <div>
          <span className="tag amber">Demo listing</span>
          <h1 style={{ fontSize: "clamp(2rem,4vw,3rem)", marginTop: ".6rem" }}>
            {p.name}
          </h1>
          <p className="mono">Part number {p.no}</p>
          <p>{p.desc}</p>
          <div className="price" style={{ fontSize: "2rem" }}>
            {naira(p.price)}
          </div>
          <table>
            <tbody>
              <tr>
                <th>Compatible</th>
                <td>
                  {p.make} {p.model}, {p.from}–{p.to}
                </td>
              </tr>
              <tr>
                <th>Condition</th>
                <td className={"cond-" + p.cond}>{p.cond}</td>
              </tr>
              <tr>
                <th>Seller</th>
                <td>
                  {p.seller}, {p.loc}
                </td>
              </tr>
              <tr>
                <th>Warranty / returns</th>
                <td>{p.warranty}</td>
              </tr>
              <tr>
                <th>Fitment notes</th>
                <td>{p.notes}</td>
              </tr>
            </tbody>
          </table>
          <p style={{ marginTop: "1rem" }}>
            Fitment here is a demo note, not a guarantee. Ask the seller to
            confirm your exact trim and year.
          </p>
        </div>
      </div>
      <h2 style={{ marginTop: "3rem" }} id="quote">
        Request a quote
      </h2>
      <div style={{ maxWidth: 620 }}>
        <QuoteForm part={p} />
      </div>
    </div>
  );
}
