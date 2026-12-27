import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { btn } from "./ui";

export function ClosingCTA() {
  return (
    <section className="mx-auto w-full max-w-5xl border-t px-5 py-16 text-center sm:py-24">
      <h2 className="font-display text-3xl font-medium sm:text-5xl">Try KezPos free for 7 days.</h2>
      <p className="mt-4 text-base text-foreground/75">No card needed. From Ksh 750 a month. Works offline.</p>
      <div className="mt-8 flex justify-center">
        <Link to="/install" className={btn.primary}><Download className="size-4" /> Download KezPos</Link>
      </div>
    </section>
  );
}
