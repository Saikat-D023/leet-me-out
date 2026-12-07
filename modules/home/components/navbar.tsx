import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

const links = [
    { href: "/problems", label: "Problems" },
    { href: "/#features", label: "Features" },
    { href: "/about", label: "About" },
    { href: "/profile", label: "Profile" },
];

const Navbar = ({ isAdmin }: { isAdmin: boolean }) => {
    return (
        <nav className="fixed top-4 left-1/2 z-50 w-full max-w-5xl -translate-x-1/2 px-4">
            <div className="rounded-full border border-neutral-200/70 bg-white/70 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md dark:border-white/10 dark:bg-neutral-950/60">
                <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-4">
                    <Link href="/" className="flex shrink-0 items-center gap-2">
                        <Image src="/logo.svg" alt="LeetMeOut" width={30} height={30} />
                        <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                            LeetMeOut
                        </span>
                    </Link>

                    <div className="hidden items-center gap-1 md:flex">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="rounded-full px-3 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <ModeToggle />
                        <SignedIn>
                            {isAdmin && (
                                <Button asChild variant="outline" size="sm" className="hidden rounded-full sm:inline-flex">
                                    <Link href="/create-problem">Create Problem</Link>
                                </Button>
                            )}
                            <UserButton />
                        </SignedIn>
                        <SignedOut>
                            <SignInButton>
                                <Button variant="ghost" size="sm" className="rounded-full">
                                    Sign in
                                </Button>
                            </SignInButton>
                            <SignUpButton>
                                <Button size="sm" className="rounded-full">
                                    Get started
                                </Button>
                            </SignUpButton>
                        </SignedOut>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
