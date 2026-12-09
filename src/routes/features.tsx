import { pageHead } from "@/components/site/config";
import { ClosingCTA } from "@/components/site/cta";
import { Device, images } from "@/components/site/devices";
import { SiteShell } from "@/components/site/shell";
import { Bullets, Heading, Page } from "@/components/site/ui";
import seo from "@/seo.json";
import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Feature = {
  id: string;
  nav: string;
  title: string;
  text: string;
  items: string[];
  src?: string;
  label?: string;
  kind?: "phone" | "laptop";
  aside?: ReactNode;
};

const etimsSteps = [
  [
    "Send us your details",
    "Share the business and KRA information needed for eTIMS.",
  ],
  [
    "We configure it",
    "We connect your shop through DigiTax and store the credentials securely.",
  ],
  [
    "Sell as usual",
    "Receipts and refunds are submitted automatically. If you are offline, they are queued and retried.",
  ],
];

const etimsAside = (
  <div>
    <h3 className="text-base font-medium">How setup works</h3>
    <ol className="mt-6 space-y-6">
      {etimsSteps.map(([t, d], i) => (
        <li key={t} className="flex gap-5">
          <span className="font-display text-2xl leading-7 text-primary">
            {i + 1}
          </span>
          <div>
            <h4 className="font-display text-lg">{t}</h4>
            <p className="mt-1 text-base leading-7 text-foreground/75">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

const features: Feature[] = [
  {
    id: "checkout",
    nav: "Checkout",
    title: "Checkout",
    text: "Search for an item, set the quantity, take payment and print the receipt. Totals and change are worked out for you, and on a computer you can run the whole sale from the keyboard.",
    src: images.checkout,
    label: "KezPos checkout",
    items: [
      "Search by item name or selling unit, with price, pack size and stock shown as you type",
      "Adjust the price per item or on the whole sale, apply a discount or even a markup. Just pick an amount in cash or a percent and let KezPos handle the math.",
      "Quantities with decimals, like 2.5 kg",
      "Pay in cash or M-Pesa, or part now and the rest on credit",
      "If a connection drops mid-sale, KezPos checks before recording the same sale twice",
    ],
  },
  {
    id: "mpesa",
    nav: "M-Pesa",
    title: "M-Pesa",
    text: "Send an STK push from the checkout, or let customers pay your till or paybill and attach the payment to the sale afterwards. We handle the setup.",
    src: images.mpesa,
    label: "KezPos M-Pesa received payments",
    items: [
      "The sale is saved only after the customer has paid",
      "KezPos checks that a sale can be recorded before it sends the push, so no one is charged for a sale that fails",
      "Payments to your till or paybill appear in the app, ready to attach",
      "Each payment can be used once, and you get a warning when two waiting payments have the same amount",
      "Credentials stay on our servers, not on your device",
    ],
  },
  {
    id: "etims",
    nav: "KRA eTIMS",
    title: "KRA eTIMS",
    text: "KezPos connects to KRA eTIMS through DigiTax, so receipts and refunds are submitted as part of normal selling. There is nothing extra to do at the counter.",
    aside: etimsAside,
    items: [
      "Receipts and refunds are submitted automatically, without holding up the sale",
      "Anything that fails, or was sold offline, is retried on its own",
      "Add a buyer's KRA PIN to any sale",
      "Detailed receipts print the tax breakdown, KRA QR code and invoice number",
      "Credentials are stored securely on our servers, not on your device",
    ],
  },
  {
    id: "refunds",
    nav: "Refunds",
    src: images.refunds,
    kind: "laptop",
    label: "KezPos refunds",
    title: "Refunds and returns",
    text: "Refund part or all of a sale from the original receipt. KezPos works out what each item is worth after discounts, so the refund is fair.",
    items: [
      "Refund only what is left to refund on each line",
      "Credit the customer had not paid is cancelled, not paid back in cash",
      "Returned goods wait in a restock queue. Restock them, or dismiss them as damaged, expired or not resellable",
      "Refunds of KRA-reported sales are sent as credit notes with a KRA reason code",
      "Print or share the credit note like a receipt",
    ],
  },
  {
    id: "inventory",
    nav: "Inventory",
    title: "Inventory",
    text: "Group products into categories and see at a glance what is running low or has run out. Electronics get the extra detail they need.",
    src: images.inventory,
    label: "KezPos inventory",
    items: [
      "Categories carry a default tax type. Items follow it or set their own",
      "Sell by the piece, dozen or carton, each with its own price",
      "A low-stock alert for each item, and a Low Stock list",
      "Condition, IMEI or serial number, and notes for electronics",
      "Margin shown as soon as you enter cost and price",
      "Deleted items go to Trash, and items with sales history are kept so your records stay whole",
    ],
  },
  {
    id: "suppliers",
    nav: "Suppliers",
    src: images.suppliers,
    kind: "laptop",
    label: "KezPos suppliers",
    title: "Suppliers and stock orders",
    text: "Record what you order, mark it received when it arrives, and KezPos adds the stock, updates the cost and keeps track of what you still owe.",
    items: [
      "Order in the unit you buy, like a crate. Stock is added in your base unit when it arrives",
      "Add delivery or transport fees to an order",
      "When a price rises, choose whether the stock on your shelf keeps its old cost until it sells out",
      "Pay a supplier in full or in parts, with the balance and history on one screen",
    ],
  },
  {
    id: "expenses",
    nav: "Expenses",
    src: images.expenses,
    kind: "laptop",
    label: "KezPos expenses",
    title: "Expenses",
    text: "Track rent, electricity, water, salaries, transport, internet and licences. Mark a bill paid and the next due date moves forward by itself.",
    items: [
      "Weekly or monthly repeats, with due and overdue bills flagged",
      "Choose how many days ahead a bill counts as due",
      "What you have spent this month and this year, with the history of each payment",
      "Paid expenses come off your net profit in Reports",
    ],
  },
  {
    id: "reports",
    nav: "Reports",
    title: "Reports",
    text: "Sales, products and customers, for today, the week, the month or the year. See where the money came from and what is left after costs.",
    src: images.reports2,
    label: "KezPos reports",
    items: [
      "Net revenue, cost of goods, gross profit and net profit after expenses",
      "Most and least sold products, and which earn the most profit",
      "Each customer's spend, visits, debt, refunds and an activity calendar",
      "Revenue and profit charts, with tax collected when eTIMS is on",
      "Export financial, inventory and customer reports as PDF",
    ],
  },
  {
    id: "cashiers",
    nav: "Cashiers",
    title: "Cashier mode",
    text: "Connect your team's phones or computers to your admin device over your shop's Wi-Fi, so they can serve customers while you keep control.",
    src: images.cashier,
    kind: "laptop",
    label: "KezPos Windows cashier view",
    items: [
      "Cashier devices need no account and no internet, only your Wi-Fi",
      "Cashiers can sell, take payment, add customers, record debt payments and print receipts",
      "Refunds, stock, prices, reports and settings stay with the admin",
      "Choose per device whether margins are visible",
      "Up to 10 cashier devices, included in your subscription",
    ],
  },
  {
    id: "picking",
    nav: "Order picking",
    src: images.picker,
    label: "KezPos picker",
    title: "Order picking",
    text: "For wholesalers and shops that pack orders. Switch a cashier device to Picker mode and it becomes a prep queue: customer name, items and quantities, with no prices, totals or phone numbers.",
    items: [
      "Mark an order prepared, skip it, or reopen it",
      "Note any missing items when you complete a ticket, and the admin is told",
      "Keeps working if the connection drops, and catches up when it returns",
      "Android picker devices get a notification when a new order arrives",
    ],
  },
];

const details = [
  {
    title: "Customers and credit",
    text: "Save customers once and see their purchases and payments in one place. Record a debt or a repayment from their profile. Repayments go to the oldest credit sale first.",
  },
  {
    title: "Receipts",
    text: "Print on 58mm or 80mm thermal printers over Bluetooth or USB. Choose a compact or detailed layout, set your own thank-you and refund messages and signature space, and share receipts as images.",
  },
  {
    title: "Offline use",
    text: "Selling, receipts, stock, customers, suppliers, expenses and reports all work without internet. M-Pesa needs a connection, and eTIMS waits until you are back online. Your data syncs to the cloud when you reconnect.",
  },
  {
    title: "Backup and export",
    text: "Save a full backup any time, as one database file or as CSV tables. Restore from it, or sign in on a new device to get your synced data back.",
  },
  {
    title: "Calculator",
    text: "A business calculator with memory and a grand total, plus change and margin keys, so you can price an item or check change without leaving the app.",
  },
  {
    title: "Appearance",
    text: "Light or dark theme, and five accent colours: blue, green, purple, teal or amber.",
  },
];

function FeatureSection({ f, flip }: { f: Feature; flip: boolean }) {
  const side =
    f.aside ??
    (f.src ? (
      <Device
        src={f.src}
        label={f.label ?? f.title}
        kind={f.kind ?? "phone"}
        className={f.kind === "laptop" ? undefined : "!w-[250px]"}
      />
    ) : null);

  return (
    <Page id={f.id}>
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className={flip ? "md:order-2" : ""}>
          <Heading>{f.title}</Heading>
          <p className="mt-5 text-base leading-7 text-foreground/75">
            {f.text}
          </p>
          {side && <Bullets items={f.items} />}
        </div>
        {side ?? <Bullets items={f.items} className="mt-0" />}
      </div>
    </Page>
  );
}

export const Route = createFileRoute("/features")({
  head: () => pageHead(seo.features.title, seo.features.description),
  component: () => (
    <SiteShell>
      <section className="mx-auto w-full max-w-5xl px-5 pt-10 pb-12 text-center sm:pt-16 sm:pb-16">
        <h1 className="font-display text-4xl sm:text-6xl">Features</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-foreground/75">
          Sales, stock, customers, suppliers, expenses, tax and payments in one
          app for Android and Windows.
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
        <FeatureSection key={f.id} f={f} flip={i % 2 === 1} />
      ))}

      <Page>
        <div className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.title} className="border-t pt-5">
              <h2 className="font-display text-2xl">{d.title}</h2>
              <p className="mt-3 text-base leading-7 text-foreground/75">
                {d.text}
              </p>
            </div>
          ))}
        </div>
      </Page>

      <ClosingCTA />
    </SiteShell>
  ),
});
