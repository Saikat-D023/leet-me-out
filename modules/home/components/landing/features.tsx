import { cn } from "@/lib/utils";
import { CheckCircle2, ListMusic, XCircle } from "lucide-react";
import type { ReactNode } from "react";

function FeatureCard({ title, description, className, children }: { title: string; description: string; className?: string; children: ReactNode }) {
    return (
        <div className={cn("group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-900/50", className)}>
            <div className="relative flex min-h-56 flex-1 items-center justify-center overflow-hidden bg-neutral-50 p-6 dark:bg-white/2">
                {children}
            </div>
            <div className="border-t border-neutral-200 p-6 dark:border-white/10">
                <h3 className="font-semibold text-neutral-900 dark:text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>
            </div>
        </div>
    );
}

const verdicts = [
    { label: "Accepted", ok: true },
    { label: "Accepted", ok: true },
    { label: "Wrong Answer", ok: false, detail: "expected 7, got 6" },
    { label: "Accepted", ok: true },
];

function VerdictMock() {
    return (
        <div className="w-full max-w-sm space-y-2 transition-transform duration-500 group-hover:-translate-y-1">
            {verdicts.map((v, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm dark:border-white/10 dark:bg-neutral-900">
                    <span className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                        {v.ok ? <CheckCircle2 className="size-4 text-emerald-500" /> : <XCircle className="size-4 text-red-500" />}
                        Test {i + 1}
                    </span>
                    <span className={cn("text-xs font-medium", v.ok ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400")}>
                        {v.label}
                        {v.detail && <span className="ml-1.5 font-mono font-normal text-neutral-400">{v.detail}</span>}
                    </span>
                </div>
            ))}
        </div>
    );
}

const languages = ["JavaScript", "Python", "Java", "C++", "Go"];

function LanguageMock() {
    return (
        <div className="flex flex-wrap justify-center gap-2">
            {languages.map((lang, i) => (
                <span
                    key={lang}
                    className={cn(
                        "rounded-lg border px-3 py-1.5 font-mono text-sm shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5",
                        i === 1
                            ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300"
                            : "border-neutral-200 bg-white text-neutral-700 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-300"
                    )}
                >
                    {lang}
                </span>
            ))}
        </div>
    );
}

const bars = [
    { label: "Easy", value: 72, color: "bg-emerald-500" },
    { label: "Medium", value: 45, color: "bg-amber-500" },
    { label: "Hard", value: 18, color: "bg-red-500" },
];

function ProgressMock() {
    return (
        <div className="w-full max-w-xs space-y-3">
            {bars.map((bar) => (
                <div key={bar.label}>
                    <div className="mb-1 flex justify-between text-xs text-neutral-500">
                        <span>{bar.label}</span>
                        <span className="font-mono">{bar.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-white/10">
                        <div className={cn("h-full rounded-full transition-all duration-700 group-hover:opacity-80", bar.color)} style={{ width: `${bar.value}%` }} />
                    </div>
                </div>
            ))}
        </div>
    );
}

function PlaylistMock() {
    return (
        <div className="w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-neutral-900">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-neutral-900 dark:text-white">
                <ListMusic className="size-4 text-amber-500" /> Interview week
            </div>
            {["Two Sum", "Valid Parentheses", "Merge Intervals"].map((p, i) => (
                <div key={p} className="flex items-center justify-between border-t border-neutral-100 py-2 text-sm first-of-type:border-t-0 dark:border-white/5">
                    <span className="text-neutral-700 dark:text-neutral-300">{p}</span>
                    {i < 2 ? <CheckCircle2 className="size-4 text-emerald-500" /> : <span className="size-4 rounded-full border border-neutral-300 dark:border-neutral-600" />}
                </div>
            ))}
        </div>
    );
}

export function Features() {
    return (
        <section id="features" className="scroll-mt-28 px-4 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold tracking-wide text-amber-600 uppercase dark:text-amber-400">Features</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-neutral-900 md:text-5xl dark:text-white">
                        Everything between your idea and an accepted solution
                    </h2>
                </div>
                <div className="mt-14 grid gap-4 md:grid-cols-3">
                    <FeatureCard
                        className="md:col-span-2"
                        title="A real judge, per test case"
                        description="Every run is compiled and executed remotely. You see the verdict, runtime and memory for each case, not just pass or fail."
                    >
                        <VerdictMock />
                    </FeatureCard>
                    <FeatureCard title="Five languages" description="Switch languages from the editor. Each problem ships starter code for every language it supports.">
                        <LanguageMock />
                    </FeatureCard>
                    <FeatureCard title="Progress you can see" description="Solved counts by difficulty and your full submission history live on your profile.">
                        <ProgressMock />
                    </FeatureCard>
                    <FeatureCard
                        className="md:col-span-2"
                        title="Playlists for focused practice"
                        description="Group problems into your own lists, such as a week of interview prep or a topic you keep getting wrong, and work through them in order."
                    >
                        <PlaylistMock />
                    </FeatureCard>
                </div>
            </div>
        </section>
    );
}
