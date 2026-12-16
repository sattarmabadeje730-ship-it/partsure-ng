import DemoForm from "./DemoForm.jsx";
import { CATEGORIES } from "../data/demoParts.js";
export default function DealerForm() {
  return (
    <DemoForm
      storeKey="partsure-dealers"
      cta="Submit shop details"
      fields={[
        { k: "biz", l: "Business name", req: 1 },
        { k: "loc", l: "Shop location", req: 1 },
        { k: "contact", l: "Email or phone", req: 1 },
        { k: "cat", l: "Main part category", req: 1, opts: CATEGORIES },
        { k: "terms", l: "Warranty and return terms", area: 1 },
      ]}
    />
  );
}
