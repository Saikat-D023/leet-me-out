import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Cta() {
    return (
        <section className="px-4 pb-24">
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-neutral-950 px-6 py-20 text-center dark:border dark:border-white/10">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-gradient(ellipse_60%_80%_at_50%_100%,#000_40%,transparent_100%)]" />
                <div className="absolute -bottom-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl" />
                <div className="relative">
                    <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance text-white md:text-5xl">
                        Your next accepted solution is one run away
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-neutral-400">Pick a problem, write some code, and let the judge tell you how you did.</p>
                    <Button asChild size="lg" className="mt-8 h-12 rounded-full bg-white px-7 text-base text-neutral-950 hover:bg-neutral-200">
                        <Link href="/problems">
                            Start solving <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
