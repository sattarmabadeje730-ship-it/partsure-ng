import FAQItem from "../components/FAQItem.jsx";
const B = [
  [
    "Show what fits",
    "List each part with the vehicles it fits, so buyers see fitment before they enquire.",
  ],
  [
    "Get ready-made enquiries",
    "Quote requests would arrive with the buyer's vehicle details already filled in.",
  ],
  [
    "Set your own terms",
    "State your price, condition, warranty and return terms on every listing.",
  ],
];
const Q = [
  [
    "Does it cost anything?",
    "This is a demo concept, so there are no plans, fees or accounts yet.",
  ],
  [
    "Will my shop be verified?",
    "Not yet. A real seller-check process would need to be built before any verified label is shown.",
  ],
  [
    "Are listings live?",
    "No. Demo listings are examples; real listings would need a backend.",
  ],
  [
    "Can I take payments here?",
    "No. Buyers would contact you directly to confirm fitment and availability.",
  ],
];
export default function Dealers() {
  return (
    <>
      <div className="wrap">
        <div className="page-h">
          <span className="tag">For dealers</span>
          <h1 style={{ fontSize: "clamp(2rem,4vw,3.4rem)", marginTop: "1rem" }}>
            Be found by buyers who already know their car.
          </h1>
          <p>
            PartSure NG is a concept for showing your parts to drivers and
            mechanics searching by vehicle. Here is what dealers would get and
            how it would work.
          </p>
          <a className="btn" href="#/list-shop">
            List your shop
          </a>
        </div>
      </div>
      <section className="sec">
        <div className="wrap">
          <h2>What you would get</h2>
          <div className="grid">
            {B.map(([t, d]) => (
              <div className="card" key={t}>
                <div className="body">
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap split">
          <div>
            <h2>How listing would work</h2>
          </div>
          <ol className="steps" style={{ padding: 0, margin: 0 }}>
            <li>
              <div>
                <h3>Send your shop details</h3>
                <p>
                  Business name, location, contact method and part categories.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Add your parts</h3>
                <p>
                  Part name and number, fitment, price, condition and warranty
                  or return terms.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Answer enquiries</h3>
                <p>
                  Confirm fitment and availability with each buyer directly.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>Dealer questions</h2>
            <p className="mono">Demo concept. Nothing here is live.</p>
          </div>
          <div>
            {Q.map(([q, a]) => (
              <FAQItem key={q} q={q} a={a} />
            ))}
            <p style={{ marginTop: "1.5rem" }}>
              <a className="btn" href="#/list-shop">
                List your shop
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
