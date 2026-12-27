import { KEZPOS, pageHead } from "@/components/site/config";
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
  points: string[];
  src: string;
  label: string;
  kind?: "laptop";
};

const blocks: Block[] = [
  {
    title: "Know if you are actually making money.",
    text: "A busy day is not always a profitable one. KezPos takes your stock cost and the bills you have paid off your sales, so you see what is left.",
    points: [
      "Profit by day, week, month or year",
      "Rent, power, salaries and delivery fees included",
      "See which products earn the most",
    ],
    src: images.reports,
    label: "KezPos profit and sales reports",
  },
  {
    title: "Know your people, and who owes you.",
    text: "Forget the debt notebook. The People screen shows each customer, what they have bought, what they have paid and what they still owe.",
    points: [
      "All your debtors and the total owed",
      "Send a reminder on WhatsApp or email",
      "Add old balances from your notebook",
    ],
    src: images.people,
    label: "KezPos People screen",
    kind: "laptop",
  },
  {
    title: "No more squinting at M-Pesa messages.",
    text: "Send the customer a payment prompt from the checkout, or attach a payment they made to your till. KRA eTIMS happens as you sell, and we set both up for you.",
    points: [
      "STK push and till or paybill payments",
      "Each payment can only be used once",
      "Offline sales are sent to KRA when you reconnect",
    ],
    src: images.mpesa,
    label: "KezPos M-Pesa received payments",
  },
  {
    title: "Step away from the counter without worrying.",
    text: "Your staff sell on their own devices over your shop's Wi-Fi. You decide what they can touch.",
    points: [
      "Refunds, stock and reports stay with you",
      "Price changes and debt need your permission",
      "No internet or extra accounts for cashiers",
    ],
    src: images.cashier,
    kind: "laptop",
    label: "KezPos Windows cashier view",
  },
  {
    title: "Restock before the customer asks.",
    text: "Stock goes down with every sale, and items running low are flagged for you.",
    points: [
      "Low stock alerts",
      "Sell by piece, dozen or carton",
      "Track phones by IMEI, with warranty on the receipt",
    ],
    src: images.inventory,
    label: "KezPos inventory",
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
          See your sales, profit, debts and stock in one app, with M-Pesa and
          KRA eTIMS built in. Keep selling when the internet drops.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/install" className={btn.primary}>
            <Download className="size-4" /> Try it free for 7 days
          </Link>
          <Link to="/features" className={btn.ghost}>
            See features <ArrowRight className="size-4" />
          </Link>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Android and Windows. No card needed. From Ksh {KEZPOS.plans[0].price}{" "}
          a month.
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
              <Bullets items={b.points} />
            </div>
            <Device
              src={b.src}
              label={b.label}
              kind={b.kind ?? "phone"}
              className={b.kind ? undefined : "!w-[250px]"}
            />
          </div>
        </Page>
      ))}

      <Pricing />
      <ClosingCTA />
    </SiteShell>
  );
}
