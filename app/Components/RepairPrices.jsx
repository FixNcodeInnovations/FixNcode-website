import Link from "next/link";

const prices = [
  ["Auto levels", "From MK150,000.00"],
  ["Total stations", "MK250,000.00"],
  ["Survey GPS / GNSS", "MK250,000.00"],
  ["Handheld GPS", "MK70,000.00"],
  ["Calibration certificate", "MK250,000.00"],
];

export default function RepairPrices() {
  return (
    <section className="wrap section split prices" id="prices">
      <header>
        <p className="label">Workshop rates</p>
        <h2>Repair <em>prices.</em></h2>
        <p>Send the make, model and a photo of the fault so we can confirm the cost before you visit.</p>
        <Link className="text-link" href="/contact?service=survey-repairs">Request a quote ↗</Link>
      </header>
      <dl>{prices.map(([name, price]) => (
        <div key={name}><dt>{name}</dt><dd>{price}</dd></div>
      ))}</dl>
    </section>
  );
}
