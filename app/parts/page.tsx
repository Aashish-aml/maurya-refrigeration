import type { Metadata } from "next";
import { CategoryGrid } from "@/components/category-grid";
import { generalEnquiryMessage, whatsappHref } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Appliance Spare Parts in Chandigarh",
  description:
    "AC spare parts shop and refrigeration spare parts in Kajheri, Sector 52, Chandigarh. Split AC PCB, fridge compressor, washing machine parts, PCB repair and IFB repair parts.",
};

export default function PartsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <p className="text-sm font-semibold text-ice">What we deal in</p>
      <h1 className="mt-1 max-w-2xl font-display text-3xl font-bold md:text-4xl">
        Appliance spare parts in Chandigarh
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        AC spare parts and refrigeration spare parts in Kajheri, Sector 52.
        Split AC PCB, fridge compressor with R134a and R600a, washing machine
        motor, drain pump and timer, plus parts for PCB repair and IFB repair.
        Technicians come from Sector 42, Sector 43, ISBT Chandigarh, Mohali,
        Panchkula and Zirakpur. Pick a machine, then send the brand and model
        on WhatsApp.
      </p>
      <div className="mt-8">
        <CategoryGrid />
      </div>
      <p className="mt-8 text-sm text-slate-500">
        Don&apos;t see the appliance?{" "}
        <a
          href={whatsappHref(generalEnquiryMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-emerald-700 hover:underline"
        >
          Ask on WhatsApp
        </a>
        .
      </p>
    </main>
  );
}
