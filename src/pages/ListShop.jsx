import DealerForm from "../components/DealerForm.jsx";
export default function ListShop() {
  return (
    <div className="wrap sec">
      <div className="split">
        <div>
          <a href="#/dealers">← About listing for dealers</a>
          <h1 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", marginTop: "1rem" }}>
            List your shop
          </h1>
          <p>Send your shop details to express interest. Have these ready:</p>
          <ul className="check">
            <li>Business name and shop location</li>
            <li>An email or phone number for enquiries</li>
            <li>The main part categories you sell</li>
            <li>Your warranty and return terms, if any</li>
          </ul>
          <p className="mono" style={{ marginTop: "1rem" }}>
            Demo form: your details are saved in this browser only. Nothing is
            sent to PartSure or any buyer.
          </p>
        </div>
        <DealerForm />
      </div>
    </div>
  );
}
