import { currentUserRole } from "@/modules/auth/actions";
import { GridBackground } from "@/modules/home/components/grid-background";
import { Footer } from "@/modules/home/components/landing/footer";
import Navbar from "@/modules/home/components/navbar";
import React from "react";

const AppLayout = async ({ children }: { children: React.ReactNode }) => {
    const isAdmin = (await currentUserRole()) === "ADMIN";

    return (
        <main className="relative flex min-h-screen flex-col overflow-x-hidden bg-background">
            <Navbar isAdmin={isAdmin} />
            <GridBackground />
            <div className="mx-auto w-full max-w-7xl flex-1 px-4 pt-32 pb-20">{children}</div>
            <Footer />
        </main>
    );
};

export default AppLayout;
