import { GridBackground } from "@/modules/home/components/grid-background";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden bg-background px-4 py-16">
            <GridBackground />
            <div className="absolute top-1/3 left-1/2 -z-10 h-64 w-2/3 max-w-xl -translate-x-1/2 rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-500/10" />
            <Link href="/" className="flex items-center gap-2">
                <Image src="/logo.svg" alt="LeetMeOut" width={32} height={32} />
                <span className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">LeetMeOut</span>
            </Link>
            {children}
        </main>
    );
};

export default AuthLayout;
