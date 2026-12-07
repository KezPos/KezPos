import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { KEZPOS } from "./config";
import { Reveal } from "./reveal";
import { Heading, btn } from "./ui";

const ksh = (n: number) => `Ksh ${Math.round(n).toLocaleString()}`;
const monthly = KEZPOS.plans[0].price;

export function Pricing() {
  return (
    <section
      id="pricing"
      className="mx-auto w-full max-w-5xl scroll-mt-24 border-t px-5 py-16 sm:py-24"
    >
      <Heading>Pricing</Heading>
      <p className="mt-4 max-w-xl text-base leading-7 text-foreground/75">
        Every plan has all features, Android and Windows, and cloud sync.
        Cashier devices are included, up to 10 per shop. Try it free for 7 days
        first.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {KEZPOS.plans.map((plan, i) => {
          const saving = monthly * plan.months - plan.price;
          const best = i === KEZPOS.plans.length - 1;
          return (
            <Reveal key={plan.months} delay={i * 70} className="h-full">
              <article
                className={cn(
                  "flex h-full flex-col rounded-xl border bg-card p-7",
                  best && "border-primary ring-1 ring-primary",
                )}
              >
                <h3 className="font-display text-2xl">{plan.name}</h3>
                <div className="my-6 border-y py-6">
                  <p className="font-display text-4xl">
                    <span className="font-mono text-sm">Ksh </span>
                    {plan.price.toLocaleString()}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {ksh(plan.price / plan.months)} a month
                  </p>
                </div>
                <p
                  className={cn(
                    "text-sm font-medium",
                    saving > 0 ? "text-good" : "text-muted-foreground",
                  )}
                >
                  {saving > 0 ? `Saves ${ksh(saving)}` : "Pay month to month"}
                </p>
                <div className="mt-auto pt-8">
                  <a
                    href={`https://wa.me/${KEZPOS.whatsapp}?text=${encodeURIComponent(`Hi, I'd like the ${plan.months}-month KezPos plan at Ksh ${plan.price}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      best ? btn.primary : btn.ghost,
                      "h-11 w-full text-sm",
                    )}
                  >
                    Choose plan <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
