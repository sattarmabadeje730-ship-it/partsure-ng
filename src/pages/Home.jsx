import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrakeCanvas from "../components/BrakeCanvas.jsx";
import VehicleSelector from "../components/VehicleSelector.jsx";
import PartCard from "../components/PartCard.jsx";
import FAQItem from "../components/FAQItem.jsx";
import DealerForm from "../components/DealerForm.jsx";
import { CATEGORIES, PARTS } from "../data/demoParts.js";
gsap.registerPlugin(ScrollTrigger);
const FAQ = [
  [
    "How do I know a part fits my car?",
    "Pick your make, model and year, then ask the seller to confirm fitment against your trim and engine. Demo fitment notes are examples only.",
  ],
  [
    "How do I contact a seller?",
    "Use the quote form on a part page. In this demo it is stored in your browser only; a live version would need a backend.",
  ],
  [
    "What do new, used and refurbished mean?",
    "New is unused, used is previously fitted, refurbished is repaired or reconditioned. Ask sellers what was done and request photos.",
  ],
  [
    "Are warranties and returns guaranteed?",
    "No. Terms are set by each seller. Confirm them in writing before you pay.",
  ],
  [
    "Is the stock and pricing real?",
    "No. Every listing, price and seller here is demo data for a portfolio concept.",
  ],
];
function Disc() {
  const holes = [...Array(24)].map((_, i) => {
    const a = (i / 24) * 6.283;
    return (
      <circle
        key={i}
        cx={300 + Math.cos(a) * 165}
        cy={300 + Math.sin(a) * 165}
        r="7"
        fill="#0E1513"
        stroke="#9DB0A8"
        strokeOpacity=".5"
      />
    );
  });
  return (
    <svg
      className="disc"
      viewBox="0 0 600 600"
      role="img"
      aria-label="Illustration of a drilled brake disc with caliper"
    >
      <defs>
        <radialGradient id="g" cx="40%" cy="35%">
          <stop offset="0" stopColor="#4a535d" />
          <stop offset=".6" stopColor="#262d35" />
          <stop offset="1" stopColor="#171c22" />
        </radialGradient>
      </defs>
      <circle
        cx="300"
        cy="300"
        r="270"
        fill="url(#g)"
        stroke="#9DB0A8"
        strokeOpacity=".6"
        strokeWidth="3"
      />
      <circle
        cx="300"
        cy="300"
        r="215"
        fill="none"
        stroke="#9DB0A8"
        strokeOpacity=".25"
        strokeWidth="2"
      />
      {holes}
      <circle
        cx="300"
        cy="300"
        r="95"
        fill="#1d242b"
        stroke="#9DB0A8"
        strokeWidth="2"
      />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * 6.283;
        return (
          <circle
            key={i}
            cx={300 + Math.cos(a) * 55}
            cy={300 + Math.sin(a) * 55}
            r="13"
            fill="#0E1513"
            stroke="#FF6B35"
            strokeOpacity=".7"
          />
        );
      })}
      <circle cx="300" cy="300" r="22" fill="#0E1513" stroke="#9DB0A8" />
      <path
        d="M470 120 A230 230 0 0 1 540 300 L490 300 A185 185 0 0 0 440 170 Z"
        fill="#FF6B35"
        fillOpacity=".92"
      />
      <path
        d="M470 120 A230 230 0 0 1 540 300"
        fill="none"
        stroke="#0E1513"
        strokeWidth="3"
        strokeOpacity=".4"
      />
    </svg>
  );
}
export default function Home() {
  const root = useRef();
  const st = useRef({ p: 0 });
  const [v, setV] = useState({ make: "", model: "", year: "" });
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width:861px) and (prefers-reduced-motion:no-preference)",
      () => {
        const stg = root.current.querySelector(".stage");
        stg.classList.add("cine");
        root.current.classList.add("cine-lbls");
        gsap.from(".disc-wrap", { opacity: 0, duration: 1.2 });
        gsap.from(".copy > *", {
          opacity: 0,
          y: 20,
          duration: 0.7,
          stagger: 0.12,
          delay: 0.5,
        });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stg,
            start: "top top",
            end: "+=180%",
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
          },
        });
        tl.to(st.current, { p: 1, duration: 1.8, ease: "none" }, 0)
          .to(".copy", { opacity: 0, x: -60, duration: 0.4 }, 0.1)
          .to(".lbl", { opacity: 1, duration: 0.3, stagger: 0.12 }, 0.8)
          .to(".lbl", { opacity: 0, duration: 0.3 }, 1.6)
          .to(
            ".scene2",
            {
              clipPath: "circle(150% at 50% 62%)",
              duration: 0.9,
              ease: "power1.inOut",
            },
            1.6,
          );
      },
    );
    mm.add(
      "(max-width:860px) and (prefers-reduced-motion:no-preference)",
      () => {
        gsap.to(st.current, {
          p: 0.7,
          ease: "none",
          scrollTrigger: {
            trigger: root.current.querySelector(".stage"),
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      },
    );
    return () => mm.revert();
  }, []);
  return (
    <div ref={root}>
      <div className="wrap" style={{ padding: "1rem 0" }}>
        <p className="mono" style={{ margin: 0, fontSize: ".8rem" }}>
          PartSure helps you discover parts and compare seller details. It is a
          demo with sample data, not live inventory.
        </p>
      </div>
      <section className="stage" aria-label="Introduction">
        <div className="scene1">
          <div className="copy">
            <h1>The right part starts with the right fit.</h1>
            <p>
              Search by your car and the part you need. Compare seller listings,
              fitment details, price, condition, and warranty information before
              you enquire.
            </p>
            <a className="btn" href="#/parts">
              Find a part
            </a>
            <p
              className="mono"
              style={{ marginTop: "1.5rem", fontSize: ".75rem" }}
            >
              Vehicle fitment · Seller options · Request a quote
            </p>
          </div>
          <div className="disc-wrap">
            <BrakeCanvas state={st.current} fallback={<Disc />} />
            <span className="lbl" data-a="0.78,0,0.14">
              Drilled holes
            </span>
            <span className="lbl" data-a="0.32,0,0.34">
              Bolt pattern
            </span>
            <span className="lbl" data-a="0,0.97,0">
              Vented rotor
            </span>
          </div>
        </div>
        <div className="scene2">
          <div className="wrap">
            <h2>Start with your car.</h2>
            <VehicleSelector v={v} onChange={setV} />
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2>Popular categories</h2>
          <div className="cats">
            {CATEGORIES.map((c) => (
              <a
                key={c}
                className="cat"
                href={"#/parts?cat=" + encodeURIComponent(c)}
              >
                {c}
                <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="sec surface">
        <div className="wrap">
          <h2>Featured listings</h2>
          <p>
            <span className="tag amber">Demo data</span> Sample parts, prices
            and sellers for illustration.
          </p>
          <div className="grid">
            {PARTS.slice(0, 6).map((p) => (
              <PartCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap split">
          <div>
            <h2>How it works</h2>
            <p>Three steps from your car to a confirmed seller.</p>
          </div>
          <ol className="steps" style={{ padding: 0, margin: 0 }}>
            <li>
              <div>
                <h3>Select your vehicle</h3>
                <p>Choose make, model and year.</p>
              </div>
            </li>
            <li>
              <div>
                <h3>Search and compare</h3>
                <p>Look at price, condition, location and warranty.</p>
              </div>
            </li>
            <li>
              <div>
                <h3>Contact the seller</h3>
                <p>Confirm fitment and availability before paying.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>Before you buy</h2>
          </div>
          <ul className="check">
            <li>Confirm the exact vehicle trim and year.</li>
            <li>Ask the seller to confirm fitment.</li>
            <li>Check whether the part is new, used, or refurbished.</li>
            <li>Confirm warranty and return terms with the seller.</li>
            <li>Inspect the part before payment where possible.</li>
          </ul>
        </div>
      </section>
      <section className="sec surface">
        <div className="wrap split">
          <div>
            <h2>Sell parts? List your shop.</h2>
            <p>
              Dealers would give a business name, location, contact method, part
              categories, and warranty or return terms. This form is a demo and
              does not reach a real backend.
            </p>
          </div>
          <DealerForm />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2>Questions</h2>
          {FAQ.map(([q, a]) => (
            <FAQItem key={q} q={q} a={a} />
          ))}
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap">
          <h2>Ready to find your part?</h2>
          <a className="btn" href="#/parts">
            Find a part
          </a>{" "}
          <a className="btn ghost" href="#/list-shop">
            List your shop
          </a>
        </div>
      </section>
    </div>
  );
}
