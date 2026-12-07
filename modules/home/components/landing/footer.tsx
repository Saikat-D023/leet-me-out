import Image from "next/image";
import Link from "next/link";

const columns = [
    {
        title: "Product",
        links: [
            { href: "/problems", label: "Problems" },
            { href: "/#features", label: "Features" },
            { href: "/#faq", label: "FAQ" },
        ],
    },
    {
        title: "Account",
        links: [
            { href: "/profile", label: "Profile" },
            { href: "/sign-in", label: "Sign in" },
            { href: "/sign-up", label: "Sign up" },
        ],
    },
    {
        title: "Company",
        links: [{ href: "/about", label: "About" }],
    },
];

export function Footer() {
    return (
        <footer className="overflow-hidden border-t border-neutral-200 px-4 pt-16 dark:border-white/10">
            <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
                <div className="md:col-span-2">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.svg" alt="LeetMeOut" width={28} height={28} />
                        <span className="font-bold tracking-tight text-neutral-900 dark:text-white">LeetMeOut</span>
                    </Link>
                    <p className="mt-3 max-w-xs text-sm text-neutral-600 dark:text-neutral-400">
                        Coding practice with a real judge. Built with Next.js, Clerk, Prisma and Neon.
                    </p>
                </div>
                {columns.map((col) => (
                    <div key={col.title}>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">{col.title}</h3>
                        <ul className="mt-3 space-y-2">
                            {col.links.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="mx-auto mt-14 flex max-w-6xl justify-between border-t border-neutral-200 py-6 text-xs text-neutral-500 dark:border-white/10">
                <span>© {new Date().getFullYear()} LeetMeOut</span>
                <span>Made for practice, not for grades.</span>
            </div>
            <div
                aria-hidden
                className="pointer-events-none -mb-6 text-center text-[18vw] leading-none font-black tracking-tighter text-neutral-100 select-none md:-mb-10 dark:text-white/3"
            >
                LeetMeOut
            </div>
        </footer>
    );
}
