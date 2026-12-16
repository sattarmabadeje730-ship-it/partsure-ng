import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import FindParts from "./pages/FindParts.jsx";
import PartDetails from "./pages/PartDetails.jsx";
import Dealers from "./pages/Dealers.jsx";
import ListShop from "./pages/ListShop.jsx";
import { HowItWorks, About, Contact } from "./pages/Info.jsx";
const parse = () => {
  const [p, q = ""] = (location.hash.slice(1) || "/").split("?");
  return { path: p, q: Object.fromEntries(new URLSearchParams(q)) };
};
export default function App() {
  const [r, setR] = useState(parse);
  useEffect(() => {
    const f = () => {
      setR(parse());
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  const { path, q } = r;
  let page;
  if (path === "/parts") page = <FindParts key={JSON.stringify(q)} init={q} />;
  else if (path.startsWith("/part/")) page = <PartDetails id={path.slice(6)} />;
  else if (path === "/dealers") page = <Dealers />;
  else if (path === "/list-shop") page = <ListShop />;
  else if (path === "/how") page = <HowItWorks />;
  else if (path === "/about") page = <About />;
  else if (path === "/contact") page = <Contact />;
  else page = <Home />;
  return (
    <>
      <a
        href="#main"
        className="btn"
        style={{ position: "absolute", left: -999 }}
        onFocus={(e) => (e.target.style.left = "8px")}
        onBlur={(e) => (e.target.style.left = "-999px")}
      >
        Skip to content
      </a>
      <Header path={path} />
      <main id="main">{page}</main>
      <Footer />
    </>
  );
}
