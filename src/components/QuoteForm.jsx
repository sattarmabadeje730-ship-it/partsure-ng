import DemoForm from "./DemoForm.jsx";
export default function QuoteForm({ part }) {
  return (
    <DemoForm
      storeKey="partsure-quotes"
      cta="Request a quote"
      init={{
        vehicle: part ? `${part.make} ${part.model}` : "",
        message: part
          ? `Please confirm fitment and availability for ${part.name} (${part.no}).`
          : "",
      }}
      fields={[
        { k: "name", l: "Your name", req: 1 },
        { k: "contact", l: "Email or phone", req: 1 },
        { k: "vehicle", l: "Vehicle (make, model, year, trim)", req: 1 },
        { k: "message", l: "Message", req: 1, area: 1 },
      ]}
    />
  );
}
