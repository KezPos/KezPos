import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { KEZPOS } from "./config";
import legal from "./legal-content.json";
import { SiteShell } from "./shell";
import { Page } from "./ui";

/** Fills {{email}} from config and links the address. */
function Text({ children }: { children: string }) {
  const parts = children
    .replaceAll("{{email}}", KEZPOS.email)
    .split(KEZPOS.email);
  return (
    <>
      {parts.map((part, i) =>
        i === 0 ? (
          part
        ) : (
          <span key={i}>
            <a
              href={`mailto:${KEZPOS.email}`}
              className="text-primary underline-offset-4 hover:underline"
            >
              {KEZPOS.email}
            </a>
            {part}
          </span>
        ),
      )}
    </>
  );
}

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const sections = legal[kind];
  return (
    <SiteShell>
      <Page className="border-t-0 pt-8 sm:pt-12">
        <h1 className="font-display text-4xl sm:text-5xl">
          {kind === "privacy" ? "Privacy Policy" : "Terms of Service"}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated December 2026 ·{" "}
          {kind === "privacy"
            ? "Prepared under the Kenya Data Protection Act, 2019"
            : "Governed by the laws of Kenya"}
        </p>
        <div className="mt-10 grid gap-10 md:grid-cols-[210px_minmax(0,1fr)]">
          <aside>
            <nav
              aria-label="On this page"
              className="space-y-3 md:sticky md:top-28"
            >
              {sections.map((section, i) => (
                <a
                  key={section.title}
                  href={`#section-${i + 1}`}
                  className="block text-sm leading-5 text-muted-foreground hover:text-primary"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>
          <div className="space-y-10">
            {sections.map((section, i) => (
              <section
                id={`section-${i + 1}`}
                key={section.title}
                className="scroll-mt-28"
              >
                <h2 className="mb-4 font-display text-2xl">{section.title}</h2>
                <div className="space-y-4 text-[15px] leading-7 text-foreground/75">
                  {section.blocks.map((block, j) =>
                    block.kind === "p" && "text" in block ? (
                      <p key={j}>
                        <Text>{block.text}</Text>
                      </p>
                    ) : "items" in block ? (
                      <ul key={j} className="list-disc space-y-2 pl-5">
                        {block.items?.map((item) => (
                          <li key={item}>
                            <Text>{item}</Text>
                          </li>
                        ))}
                      </ul>
                    ) : null,
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t pt-6 text-sm text-primary">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="size-4" /> Back home
          </Link>
          <Link
            to={kind === "privacy" ? "/terms" : "/privacy"}
            className="flex items-center gap-2"
          >
            {kind === "privacy" ? "Terms of Service" : "Privacy Policy"}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Page>
    </SiteShell>
  );
}
