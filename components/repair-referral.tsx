import { whatsappHref } from "@/lib/shop";

const referralMessage = [
  "Hi Maurya Refrigeration, could you connect me with a repair technician?",
  "Repair needed (IFB washing machine or appliance PCB): ",
  "Model number (if known): ",
  "What needs repair: ",
].join("\n");

export function RepairReferral() {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
      <h3 className="font-display text-lg font-bold">
        Need IFB washing machine repair or appliance PCB repair?
      </h3>
      <p className="mt-2 text-sm text-slate-600">
        Maurya Refrigeration sells spare parts. If you need a repair, we can
        connect you with an independent technician in Chandigarh. The
        technician confirms availability and pricing directly.
      </p>
      <a
        href={whatsappHref(referralMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline"
      >
        Ask for a technician on WhatsApp
      </a>
    </section>
  );
}
