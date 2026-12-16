import DemoForm from "../components/DemoForm.jsx";
const H = ({ t, children }) => (
  <div className="wrap sec">
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ fontSize: "clamp(2rem,4vw,3.2rem)" }}>{t}</h1>
      {children}
    </div>
  </div>
);
export const HowItWorks = () => (
  <H t="How it works">
    <ol className="steps" style={{ padding: 0 }}>
      <li>
        <div>
          <h3>Select your vehicle</h3>
          <p>Choose make, model and year from the demo list.</p>
        </div>
      </li>
      <li>
        <div>
          <h3>Search and compare</h3>
          <p>
            Filter by category, condition and location. Compare price and
            warranty.
          </p>
        </div>
      </li>
      <li>
        <div>
          <h3>Contact the seller</h3>
          <p>Send a quote request and confirm fitment and availability.</p>
        </div>
      </li>
    </ol>
    <h2>Buyer guidance</h2>
    <ul className="check">
      <li>Confirm the exact vehicle trim and year.</li>
      <li>Ask the seller to confirm fitment.</li>
      <li>Check whether the part is new, used, or refurbished.</li>
      <li>Confirm warranty and return terms with the seller.</li>
      <li>Inspect the part before payment where possible.</li>
    </ul>
    <p style={{ marginTop: "1.5rem" }}>
      <a className="btn" href="#/parts">
        Find a part
      </a>
    </p>
  </H>
);
export const About = () => (
  <H t="About">
    <p>
      PartSure NG is a portfolio project and MVP concept for Nigerian drivers,
      mechanics and parts dealers. It explores how fitment-first search and
      clear seller details could make spare-parts buying less guesswork.
    </p>
    <p>
      Everything here is demo data. There is no live stock, payment, dealer
      verification or quote delivery. A real version would need a vehicle
      catalogue, a backend and a seller-check process.
    </p>
    <a className="btn" href="#/how">
      See how it works
    </a>
  </H>
);
export const Contact = () => (
  <H t="Contact">
    <p>
      No public contact details have been provided for this demo. Use the form
      below; it is stored only in this browser.
    </p>
    <DemoForm
      storeKey="partsure-contact"
      cta="Send message"
      fields={[
        { k: "name", l: "Your name", req: 1 },
        { k: "contact", l: "Email or phone", req: 1 },
        { k: "message", l: "Message", req: 1, area: 1 },
      ]}
    />
  </H>
);
