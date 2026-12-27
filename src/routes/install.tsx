import { KEZPOS, pageHead } from "@/components/site/config";
import { SiteShell } from "@/components/site/shell";
import { btn, Heading } from "@/components/site/ui";
import seo from "@/seo.json";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Download, MessageCircle } from "lucide-react";

const v = KEZPOS.version;

const requirements: Record<string, [string, string][]> = {
  Android: [
    ["Android", "8 or newer"],
    ["Free storage", "50 MB"],
    ["Memory", "1 GB RAM"],
  ],
  Windows: [
    ["Windows", "10 or newer, 64-bit"],
    ["Free storage", "100 MB"],
    ["Memory", "2 GB RAM"],
  ],
};

const steps: Record<string, string[]> = {
  Android: [
    "Download the APK above. It saves to your Downloads folder.",
    `Open KezPos-${v}.apk and tap Install. If Android blocks it, allow your browser or Files app to install unknown apps (Settings → Apps → Special app access → Install unknown apps), then turn that permission off again afterwards.`,
    "Open KezPos, create an account, confirm your email, then add your shop name and first product.",
  ],
  Windows: [
    "Download the installer above.",
    `Run KezPos-${v}-setup.exe and follow the prompts.`,
    "Open KezPos and sign in. Use the same account as on your phone to see your synced data.",
  ],
};

const faqs: [string, string][] = [
  [
    "How much does KezPos cost?",
    `Free for 7 days with every feature. After that: ${KEZPOS.plans.map((p) => `Ksh ${p.price.toLocaleString()} for ${p.name}`).join(", ")}. Every plan has the same features and cloud sync, and longer plans cost less per month.`,
  ],
  [
    "Why isn't it on the Play Store?",
    "KezPos is distributed directly so updates reach you faster. Use the official download links above.",
  ],
  [
    "Does it work without internet?",
    "Yes. Make sales, add stock and record transactions offline. Your data syncs when you reconnect.",
  ],
  [
    "Can I use my phone and PC together?",
    "Yes. Install on both and sign in with the same account. Products, customers and sales sync across devices.",
  ],
  [
    "What if I lose my device?",
    "Sign in with the same email on a new device to restore your synced data. Save a full backup now and then as an extra copy: Settings → Backup & Data → Full Backup.",
  ],
  [
    "Which printers are supported?",
    "58mm and 80mm thermal printers. Android uses Bluetooth. Windows uses any printer installed on the computer, including USB.",
  ],
  [
    "KezPos won't open on Windows. What should I do?",
    "Update your graphics driver: open Device Manager → Display adapters → right-click your graphics card → Update driver. You can also download a driver from your laptop maker's support site.",
  ],
];

export const Route = createFileRoute("/install")({
  head: () => pageHead(seo.install.title, seo.install.description),
  component: () => (
    <SiteShell>
      <section className="mx-auto w-full max-w-5xl px-5 pt-12 pb-12 text-center sm:pt-20">
        <h1 className="font-display text-4xl sm:text-6xl">Download KezPos</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-foreground/75">
          Version {v.replace(/^v/, "")}. Free for 7 days with every feature.
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-4xl gap-4 px-5 sm:grid-cols-2">
        {KEZPOS.downloads.map((d) => (
          <article
            key={d.platform}
            className="flex flex-col rounded-xl border bg-card p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl">{d.platform}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{d.size}</p>
            <a href={d.url} className={`${btn.primary} mt-6 w-full text-sm`}>
              <Download className="size-4" /> {d.label}
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Official release
            </p>
            <dl className="mt-6 space-y-2 border-t pt-5 text-sm">
              {requirements[d.platform].map(([k, val]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      <section className="mx-auto mt-16 w-full max-w-5xl border-t px-5 py-16 sm:mt-24 sm:py-20">
        <Heading>Install</Heading>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {Object.entries(steps).map(([platform, list]) => (
            <div key={platform}>
              <h3 className="text-base font-medium">{platform}</h3>
              <ol className="mt-5 space-y-5">
                {list.map((text, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-display text-2xl leading-7 text-primary">
                      {i + 1}
                    </span>
                    <p className="text-base leading-7 text-foreground/80">
                      {text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl border-t px-5 py-16 sm:py-20">
        <Heading>Questions</Heading>
        <div className="mt-8 divide-y border-y">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 max-w-2xl text-base leading-7 text-foreground/75">
                {a}
              </p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-2xl">Need help?</h3>
            <a
              className="mt-1 inline-block text-base text-primary"
              href={`mailto:${KEZPOS.email}`}
            >
              {KEZPOS.email}
            </a>
          </div>
          <a
            href={`https://wa.me/${KEZPOS.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className={btn.ghost}
          >
            <MessageCircle className="size-4" /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </SiteShell>
  ),
});
