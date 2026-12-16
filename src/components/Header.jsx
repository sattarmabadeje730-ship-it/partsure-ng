import { useEffect, useState } from "react";
const L = [
  ["/parts", "Find Parts"],
  ["/how", "How It Works"],
  ["/dealers", "For Dealers"],
];
export default function Header({ path }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  return (
    <>
      <div className="status mono">
        Front-end demo · sample listings only · no live inventory
      </div>
      <header className="hdr">
        <div className="wrap">
          <a className="logo" href="#/">
            PartSure<b> NG</b>
          </a>
          <button
            className="burger"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav
            id="nav"
            className={"nav" + (open ? " open" : "")}
            aria-label="Main"
          >
            {L.map(([h, t]) => (
              <a
                key={h}
                href={"#" + h}
                aria-current={path === h ? "page" : undefined}
              >
                {t}
              </a>
            ))}
            <a className="btn" href="#/parts">
              Find a part
            </a>
            <a
              className="btn ghost"
              href="#/list-shop"
              aria-current={path === "/list-shop" ? "page" : undefined}
            >
              List your shop
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
