const topics = [
    "Arrays",
    "Hash Maps",
    "Two Pointers",
    "Sliding Window",
    "Binary Search",
    "Linked Lists",
    "Stacks",
    "Trees",
    "Graphs",
    "Heaps",
    "Dynamic Programming",
    "Backtracking",
    "Greedy",
    "Strings",
];

export function TopicMarquee() {
    return (
        <section className="border-y border-neutral-200 py-10 dark:border-white/10">
            <p className="mb-6 text-center text-sm font-medium text-neutral-500">
                Practice the patterns that come up in every interview
            </p>
            <div className="relative overflow-hidden mask-[linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
                <div className="flex w-max animate-marquee gap-3 motion-reduce:animate-none">
                    {[...topics, ...topics].map((topic, i) => (
                        <span
                            key={i}
                            aria-hidden={i >= topics.length}
                            className="rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-sm whitespace-nowrap text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300"
                        >
                            {topic}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
