"use server";

import { db } from "@/lib/db";
import { sessionUser } from "@/lib/auth";


export const getCurrentUser = async () => {
    try {
        const user = await sessionUser();

        if (!user) {
            return { success: false, error: "User not authenticated" };
        }
        const data = await db.user.findUnique({
            where: {
                clerkId: user.id
            },
            include: {
                submissions: true,
                solvedProblems: true,
                playlists: true
            }

        })
        return data;
    } catch (error) {
        console.error("❌ Error fetching user:", error);
        return { success: false, error: "Failed to fetch user" };
    }
};