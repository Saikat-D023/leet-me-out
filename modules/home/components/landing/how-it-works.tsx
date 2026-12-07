const steps = [
    {
        title: "Pick a problem",
        description: "Filter by difficulty or tag, or work through one of your playlists.",
    },
    {
        title: "Write and run",
        description: "Code in a full Monaco editor and run against the problem's test cases with one click.",
    },
    {
        title: "Get your verdict",
        description: "Each case comes back Accepted, Wrong Answer, or with the exact compile or runtime error.",
    },
];

export function HowItWorks({ stats }: { stats: { label: string; value: string }[] }) {
    return (
        <section id="how-it-works" className="scroll-mt-28 px-4 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold tracking-wide text-amber-600 uppercase dark:text-amber-400">How it works</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-neutral-900 md:text-5xl dark:text-white">
                        From blank editor to green checkmarks
                    </h2>
                </div>
                <ol className="mt-14 grid gap-4 md:grid-cols-3">
                    {steps.map((step, i) => (
                        <li key={step.title} className="relative rounded-3xl border border-neutral-200 p-6 dark:border-white/10">
                            <span className="flex size-9 items-center justify-center rounded-full bg-neutral-900 font-mono text-sm font-semibold text-white dark:bg-white dark:text-neutral-900">
                                {i + 1}
                            </span>
                            <h3 className="mt-5 font-semibold text-neutral-900 dark:text-white">{step.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{step.description}</p>
                        </li>
                    ))}
                </ol>
                <dl className="mt-4 grid grid-cols-1 divide-y divide-neutral-200 rounded-3xl border border-neutral-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-white/10 dark:border-white/10">
                    {stats.map((stat) => (
                        <div key={stat.label} className="p-6 text-center">
                            <dt className="text-sm text-neutral-500">{stat.label}</dt>
                            <dd className="mt-1 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">{stat.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
