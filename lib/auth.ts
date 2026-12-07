import { auth } from "@clerk/nextjs/server";
import { cache } from "react";
import { db } from "@/lib/db";

export async function sessionUser() {
    const { userId } = await auth();
    return userId ? { id: userId } : null;
}

export const getDbUser = cache(async () => {
    const user = await sessionUser();
    return user ? db.user.findUnique({ where: { clerkId: user.id } }) : null;
});
