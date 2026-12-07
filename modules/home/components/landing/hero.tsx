import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Clock, Cpu } from "lucide-react";
import Link from "next/link";
import { GridBackground } from "@/modules/home/components/grid-background";

const code = [
    [{ t: "def ", c: "text-violet-500" }, { t: "two_sum", c: "text-sky-500" }, { t: "(nums, target):", c: "" }],
    [{ t: "    seen = {}", c: "" }],
    [{ t: "    for ", c: "text-violet-500" }, { t: "i, n ", c: "" }, { t: "in ", c: "text-violet-500" }, { t: "enumerate", c: "text-sky-500" }, { t: "(nums):", c: "" }],
    [{ t: "        if ", c: "text-violet-500" }, { t: "target - n ", c: "" }, { t: "in ", c: "text-violet-500" }, { t: "seen:", c: "" }],
    [{ t: "            return ", c: "text-violet-500" }, { t: "[seen[target - n], i]", c: "" }],
    [{ t: "        seen[n] = i", c: "" }],
];

const results = [
    { name: "Case 1", time: "0.031 s" },
    { name: "Case 2", time: "0.029 s" },
    { name: "Case 3", time: "0.034 s" },
];

function ProductPreview() {
    return (
        <div className="relative mx-auto mt-16 w-full max-w-5xl">
            <div className="absolute inset-x-10 -top-10 -z-10 h-40 rounded-full bg-amber-400/20 blur-3xl dark:bg-amber-500/10" />
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50/80 p-2 shadow-2xl shadow-neutral-900/10 ring-1 ring-black/5 dark:border-white/10 dark:bg-neutral-900/60 dark:ring-white/5">
                <div className="grid overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left md:grid-cols-5 dark:border-white/10 dark:bg-neutral-950">
                    <div className="border-b border-neutral-200 md:col-span-3 md:border-r md:border-b-0 dark:border-white/10">
                        <div className="flex items-center gap-2 border-b border-neutral-200 px-4 py-3 dark:border-white/10">
                            <span className="size-2.5 rounded-full bg-red-400" />
                            <span className="size-2.5 rounded-full bg-amber-400" />
                            <span className="size-2.5 rounded-full bg-green-400" />
                            <span className="ml-3 rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-xs text-neutral-500 dark:bg-white/5 dark:text-neutral-400">
                                two_sum.py
                            </span>
                        </div>
                        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-neutral-800 dark:text-neutral-200">
                            {code.map((line, i) => (
                                <div key={i} className="flex">
                                    <span className="mr-5 w-4 shrink-0 text-right text-neutral-300 select-none dark:text-neutral-600">{i + 1}</span>
                                    <span>
                                        {line.map((token, j) => (
                                            <span key={j} className={token.c}>{token.t}</span>
                                        ))}
                                    </span>
                                </div>
                            ))}
                        </pre>
                    </div>
                    <div className="flex flex-col gap-3 p-5 md:col-span-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Result</span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="size-3.5" /> Accepted
                            </span>
                        </div>
                        {results.map((r) => (
                            <div key={r.name} className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2.5 text-sm dark:border-white/10">
                                <span className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                                    <CheckCircle2 className="size-4 text-emerald-500" /> {r.name}
                                </span>
                                <span className="font-mono text-xs text-neutral-400">{r.time}</span>
                            </div>
                        ))}
                        <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
                            <div className="rounded-xl bg-neutral-100 p-3 dark:bg-white/5">
                                <Clock className="mb-1 size-4 text-neutral-400" />
                                <div className="font-mono text-sm font-semibold text-neutral-900 dark:text-white">0.031 s</div>
                                <div className="text-xs text-neutral-500">avg runtime</div>
                            </div>
                            <div className="rounded-xl bg-neutral-100 p-3 dark:bg-white/5">
                                <Cpu className="mb-1 size-4 text-neutral-400" />
                                <div className="font-mono text-sm font-semibold text-neutral-900 dark:text-white">14.1 MB</div>
                                <div className="text-xs text-neutral-500">memory</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function Hero() {
    return (
        <section className="relative px-4 pt-36 pb-20 md:pt-44">
            <GridBackground />
            <div className="mx-auto max-w-4xl text-center">
                <Link
                    href="/problems"
                    className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-600 shadow-sm transition-colors hover:border-neutral-300 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300"
                >
                    <span className="size-1.5 rounded-full bg-amber-500" />
                    Judging in JavaScript, Python, Java, C++ and Go
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <h1 className="mt-8 pb-2 leading-[1.05] bg-linear-to-b from-neutral-950 to-neutral-600 bg-clip-text text-5xl font-bold tracking-tighter text-balance text-transparent md:text-7xl dark:from-white dark:to-neutral-400">
                    Solve problems. Get judged in seconds.
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-balance text-neutral-600 md:text-xl dark:text-neutral-400">
                    Write your solution in the browser, run it against every test case on a real judge,
                    and watch your progress add up, one accepted submission at a time.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button asChild size="lg" className="h-12 rounded-full px-7 text-base">
                        <Link href="/problems">
                            Start solving <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7 text-base">
                        <Link href="/#how-it-works">See how it works</Link>
                    </Button>
                </div>
            </div>
            <ProductPreview />
        </section>
    );
}
