import { KEZPOS, pageHead } from "@/components/site/config";
import { ClosingCTA } from "@/components/site/cta";
import { Device, images } from "@/components/site/devices";
import { SiteShell } from "@/components/site/shell";
import { Bullets, Heading, Page } from "@/components/site/ui";
import seo from "@/seo.json";
import { Link, createFileRoute } from "@tanstack/react-router";

const features = [
  {
    id: "checkout",
    nav: "Checkout",
    title: "Keep the queue moving",
    text: "A slow till loses customers. Find the item, take the money and print the receipt, with totals and change worked out for you.",
    items: [
      "Search by name, with price and stock shown",
      "Cash, M-Pesa or part payment on credit",
      "Discounts and price changes at the till",
      "Full keyboard checkout on a computer",
    ],
    src: images.checkout,
    laptop: false,
  },
  {
    id: "mpesa",
    nav: "M-Pesa",
    title: "Know the money came in",
    text: "A screenshot or a customer's word is not payment. Send an STK push and the sale saves once they pay.",
    items: [
      "Attach till and paybill payments to sales",
      "Each payment can only be used once",
      "We set it up for you",
    ],
    src: images.mpesa,
    laptop: false,
  },
  {
    id: "people",
    nav: "People",
    title: "Know who owes you",
    text: "Debts written in a notebook get forgotten or disputed. Every customer has one record with their purchases, payments and balance.",
    items: [
      "Search by name or phone, with a debtors list and total owed",
      "Repayments go to the oldest credit sale first",
      "Call, WhatsApp or email a debt reminder",
      "Add old balances from your notebook",
    ],
    src: images.people,
    laptop: true,
  },
  {
    id: "etims",
    nav: "KRA eTIMS",
    title: "Stay KRA ready without extra work",
    text: "Nobody wants to type every sale twice. KezPos sends receipts and refunds to KRA through DigiTax while you serve.",
    items: [
      "Offline sales are sent when you reconnect",
      "Add a buyer's KRA PIN to a sale",
      "We set it up once you send us your details",
    ],
    src: images.receipt,
    laptop: false,
  },
  {
    id: "refunds",
    nav: "Refunds",
    title: "Give back the right amount",
    text: "Returns get messy when there was a discount or a debt. KezPos works it out from the original receipt.",
    items: [
      "Full or partial refunds",
      "Unpaid credit is cancelled, not paid out in cash",
      "Choose whether returned goods go back on the shelf",
    ],
    src: images.refunds,
    laptop: true,
  },
  {
    id: "inventory",
    nav: "Inventory",
    title: "Never be surprised by an empty shelf",
    text: "You should not learn you are out of stock from a customer. Low items are flagged as you sell.",
    items: [
      "Low stock alerts",
      "Piece, dozen or carton, each with its own price",
      "IMEI, serial number and condition for electronics",
    ],
    src: images.inventory,
    laptop: false,
  },
  {
    id: "suppliers",
    nav: "Suppliers",
    title: "No more arguing over what you owe",
    text: "Record each order and payment, and your supplier balance stays up to date.",
    items: [
      "Received orders add stock and cost",
      "Pay in full or in parts",
      "Keep old stock at its old cost when prices rise",
    ],
    src: images.suppliers,
    laptop: true,
  },
  {
    id: "expenses",
    nav: "Expenses",
    title: "Do not let rent catch you off guard",
    text: "See which bills are coming, and what they take out of your profit.",
    items: [
      "Due and overdue bills flagged",
      "Weekly and monthly repeats",
      "Paid bills come off your net profit",
    ],
    src: images.expenses,
    laptop: true,
  },
  {
    id: "reports",
    nav: "Reports",
    title: "See what you really made",
    text: "Sales are not profit. KezPos subtracts costs and expenses so you can decide what to stock and what to drop.",
    items: [
      "Gross and net profit",
      "Best and slowest sellers",
      "Customer spending and debt",
      "PDF export",
    ],
    src: images.reports2,
    laptop: false,
  },
  {
    id: "cashiers",
    nav: "Cashiers",
    title: "Let staff sell while you stay in charge",
    text: "You cannot stand at the counter all day. Cashiers sell from their own devices and you set the limits.",
    items: [
      "Refunds, stock and reports stay with you",
      "Permission needed for margins, price changes, customers and debt",
      "Works over your Wi-Fi, up to 10 devices",
    ],
    src: images.cashier,
    laptop: true,
  },
  {
    id: "picking",
    nav: "Order picking",
    title: "Pack orders without sharing the bill",
    text: "Your packer needs to know what to pack, not what the customer paid.",
    items: [
      "Packing list with items and quantities",
      "Mark orders prepared or skipped",
      "Missing items are reported to you",
    ],
    src: images.picker,
    laptop: false,
  },
];

export const Route = createFileRoute("/features")({
  head: () => pageHead(seo.features.title, seo.features.description),
  component: () => (
    <SiteShell>
      <section className="mx-auto w-full max-w-5xl px-5 pt-10 pb-12 text-center sm:pt-16 sm:pb-16">
        <h1 className="mx-auto max-w-3xl font-display text-4xl text-balance sm:text-6xl">
          Less guessing. More control of your shop.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-foreground/75">
          Here is how KezPos helps with the things that cost shop owners time
          and money.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          From Ksh {KEZPOS.plans[0].price} a month. Free for 7 days.{" "}
          <Link to="/" hash="pricing" className="text-primary">
            See pricing
          </Link>
        </p>
        <nav
          aria-label="Jump to a feature"
          className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-5 gap-y-2 text-sm"
        >
          {features.map((f) => (
            <a
              key={f.id}
              href={`#${f.id}`}
              className="text-muted-foreground hover:text-primary"
            >
              {f.nav}
            </a>
          ))}
        </nav>
      </section>
      {features.map((f, i) => (
        <Page key={f.id} id={f.id}>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <Heading>{f.title}</Heading>
              <p className="mt-5 text-base leading-7 text-foreground/75">
                {f.text}
              </p>
              <Bullets items={f.items} />
            </div>
            <Device
              src={f.src}
              label={`KezPos ${f.nav}`}
              kind={f.laptop ? "laptop" : "phone"}
              className={f.laptop ? undefined : "w-62.5!"}
            />
          </div>
        </Page>
      ))}
      <ClosingCTA />
    </SiteShell>
  ),
});
