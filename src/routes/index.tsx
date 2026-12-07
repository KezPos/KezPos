import { pageHead } from "@/components/site/config";
import { ClosingCTA } from "@/components/site/cta";
import { Device, images } from "@/components/site/devices";
import { Pricing } from "@/components/site/pricing";
import { SiteShell } from "@/components/site/shell";
import { Bullets, Heading, Page, btn } from "@/components/site/ui";
import seo from "@/seo.json";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => pageHead(seo["/"].title, seo["/"].description),
  component: Index,
});

type Block = {
  title: string;
  text: string;
  src?: string;
  kind?: "phone" | "laptop";
  label?: string;
  points?: string[];
};

const blocks: Block[] = [
  {
    title: "M-Pesa and KRA eTIMS, inside the sale.",
    text: "Send an STK push from the checkout and the sale is saved once the customer pays. If they pay your till or paybill instead, the payment shows up in the app and you attach it to the sale. Receipts and refunds go to KRA through DigiTax on their own, and wait for a connection if you are offline. We handle the setup.",
    src: images.mpesa,
    label: "KezPos M-Pesa received payments",
  },
  {
    title: "Profit after rent, salaries and supplier costs.",
    text: "The profit figure takes off the bills you have paid, like rent, power and salaries, and the delivery fees on supplier orders. Each sale also remembers what the item cost at that moment, so a later price rise never changes past profit.",
    src: images.reports,
    label: "KezPos profit and sales reports",
  },
  {
    title: "See what customers owe and what you owe suppliers.",
    text: "Sell on credit and the balance stays on the customer's account until it is paid. Order stock from suppliers, mark it received, and see what you still owe them.",
    points: [
      "Part payments become customer debt automatically",
      "Repayments go to the oldest credit sale first",
      "Supplier orders add stock and cost when you mark them received",
      "Pay a supplier in full or in parts, with the balance on one screen",
      "Bills for rent, power and salaries show as due before they are late",
    ],
  },
  {
    title: "Let cashiers sell while you keep control.",
    text: "Connect cashier devices to your phone or computer over your shop's Wi-Fi. They need no accounts and no internet. Cashiers can sell and take payment, while refunds, stock, prices and settings stay with you. Packing orders? A Picker device shows items and quantities only, with no prices or phone numbers.",
    src: images.cashier,
    kind: "laptop",
    label: "KezPos Windows cashier view",
  },
  {
    title: "Track phones by IMEI and serial number.",
    text: "Each unit keeps its own record. The receipt prints the IMEI or serial number, the condition, the warranty period and a signature line for you and the customer.",
    src: images.receipt,
    label: "Electronics receipt with warranty and serial details",
  },
];

const more = [
  {
    title: "Sell in any unit",
    text: "Stock an item once, then sell it by the piece, dozen or carton, each with its own price. Stock is deducted correctly every time.",
  },
  {
    title: "Refunds that restock",
    text: "Refund part or all of a sale. Returned goods wait in a restock queue until you decide whether they go back on the shelf.",
  },
  {
    title: "Receipts on your printer",
    text: "58mm or 80mm thermal printers over Bluetooth or USB. Set your own messages, or share a receipt as an image.",
  },
  {
    title: "Works offline",
    text: "Selling, receipts, stock and reports work without internet. M-Pesa needs a connection, and eTIMS waits until you are back online.",
  },
  {
    title: "Keyboard checkout",
    text: "On a computer, Enter moves you from customer to item to quantity to payment, so a sale needs no mouse.",
  },
  {
    title: "Your data, backed up",
    text: "Data syncs to the cloud. You can also save a full backup file, or export reports as PDF and tables as CSV, any time.",
  },
];

function Index() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-5xl px-5 pt-10 pb-16 text-center sm:pt-16 sm:pb-24">
        <h1 className="mx-auto max-w-3xl font-display text-4xl leading-[1.05] font-medium text-balance sm:text-6xl">
          Run your shop like it has a back office.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-foreground/75 sm:text-lg">
          Sales, stock, customers, suppliers and expenses in one app, with
          M-Pesa and KRA eTIMS built in. Keep selling when the internet drops.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/install" className={btn.primary}>
            <Download className="size-4" /> Download KezPos
          </Link>
          <Link to="/features" className={btn.ghost}>
            See features <ArrowRight className="size-4" />
          </Link>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Android and Windows. Free for 7 days.
        </p>

        <div className="relative mx-auto mt-14 max-w-[860px] px-1 pb-6 sm:px-10">
          <div className="pr-[17%] pt-4 sm:pr-[14%]">
            <Device
              src={images.laptop_report}
              label="Items report KezPos Windows app"
              kind="laptop"
            />
          </div>
          <Device
            src={images.home}
            label="KezPos Android home screen"
            className="!absolute right-0 bottom-6 !w-[21%] sm:right-4"
          />
        </div>
      </section>

      {blocks.map((b, i) => (
        <Page key={b.title}>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <Heading>{b.title}</Heading>
              <p className="mt-5 max-w-md text-base leading-7 text-foreground/75">
                {b.text}
              </p>
            </div>
            {b.src ? (
              <Device
                src={b.src}
                label={b.label ?? b.title}
                kind={b.kind ?? "phone"}
                className={b.kind === "laptop" ? undefined : "!w-[250px]"}
              />
            ) : (
              <Bullets items={b.points ?? []} className="mt-0" />
            )}
          </div>
        </Page>
      ))}

      <Page>
        <Heading>Also in the app</Heading>
        <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {more.map((m) => (
            <div key={m.title} className="border-t pt-5">
              <h3 className="font-display text-xl">{m.title}</h3>
              <p className="mt-2 text-base leading-7 text-foreground/75">
                {m.text}
              </p>
            </div>
          ))}
        </div>
        <Link
          to="/features"
          className="mt-10 inline-flex items-center gap-2 text-base font-medium text-primary"
        >
          See all features <ArrowRight className="size-4" />
        </Link>
      </Page>

      <Pricing />
      <ClosingCTA />
    </SiteShell>
  );
}
