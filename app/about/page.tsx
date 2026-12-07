import { currentUserRole } from "@/modules/auth/actions";
import Navbar from "@/modules/home/components/navbar";
import { Footer } from "@/modules/home/components/landing/footer";
import { GridBackground } from "@/modules/home/components/grid-background";
import { Code2, Database, Gauge, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About · LeetMeOut",
};

const pillars = [
    {
        icon: Code2,
        title: "Practice over theory",
        description: "Every problem is meant to be solved, not read. Write code, run it, and learn from the verdict.",
    },
    {
        icon: Gauge,
        title: "Fast feedback",
        description: "Solutions are judged remotely against every test case, so you know within seconds where you stand.",
    },
    {
        icon: ShieldCheck,
        title: "Fair judging",
        description: "Expected outputs never leave the server. A green checkmark means your code actually passed.",
    },
    {
        icon: Database,
        title: "Your history, kept",
        description: "Submissions, solved problems and playlists are saved to your profile so progress is never lost.",
    },
];

const stack = ["Next.js", "React", "Tailwind CSS", "Clerk", "Prisma", "Neon Postgres", "onlinecompiler.io", "Monaco Editor"];

export default async function AboutPage() {
    const role = await currentUserRole();

    return (
        <main className="relative min-h-screen overflow-x-hidden bg-background">
            <Navbar isAdmin={role === "ADMIN"} />

            <section className="relative px-4 pt-36 pb-16 md:pt-44">
                <GridBackground />
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-semibold tracking-wide text-amber-600 uppercase dark:text-amber-400">About</p>
                    <h1 className="mt-3 pb-2 leading-[1.05] bg-linear-to-b from-neutral-950 to-neutral-600 bg-clip-text text-4xl font-bold tracking-tighter text-balance text-transparent md:text-6xl dark:from-white dark:to-neutral-400">
                        We built the practice tool we wanted to use
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-balance text-neutral-600 dark:text-neutral-400">
                        LeetMeOut started as a side project to understand how online judges work, and grew into a place to
                        grind through problems without the noise. This page is a placeholder; the full story is coming soon.
                    </p>
                </div>
            </section>

            <section className="px-4 pb-24">
                <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2">
                    {pillars.map(({ icon: Icon, title, description }) => (
                        <div key={title} className="rounded-3xl border border-neutral-200 p-6 dark:border-white/10">
                            <Icon className="size-5 text-amber-500" />
                            <h2 className="mt-4 font-semibold text-neutral-900 dark:text-white">{title}</h2>
                            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>
                        </div>
                    ))}
                </div>

                <div className="mx-auto mt-16 max-w-6xl text-center">
                    <h2 className="text-sm font-semibold text-neutral-500">Built with</h2>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {stack.map((tech) => (
                            <span key={tech} className="rounded-full border border-neutral-200 px-4 py-1.5 text-sm text-neutral-700 dark:border-white/10 dark:text-neutral-300">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
