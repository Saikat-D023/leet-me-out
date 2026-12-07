"use server";
import { db } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";
import { getDbUser, sessionUser } from "@/lib/auth";



export const onBoardUser = async () => {
    try {
        const existing = await getDbUser();
        if (existing) {
            return { success: true, user: existing, message: "User already onboarded" };
        }

        const user = await currentUser();

        if (!user) {
            return { success: false, error: "No authenticated user found" };
        }

        const { id, firstName, lastName, imageUrl, emailAddresses } = user;


        const newUser = await db.user.upsert({
            where: {
                clerkId: id
            },
            update: {
                firstName: firstName || null,
                lastName: lastName || null,
                imageUrl: imageUrl || null,
                email: emailAddresses[0]?.emailAddress || "",

            },
            create: {
                clerkId: id,
                firstName: firstName || null,
                lastName: lastName || null,
                imageUrl: imageUrl || null,
                email: emailAddresses[0]?.emailAddress || "",

            }
        });



        return {
            success: true,
            user: newUser,
            message: "User onboarded successfully"
        };

    } catch (error) {
        console.error("❌ Error onboarding user:", error);
        return {
            success: false,
            error: "Failed to onboard user"
        };
    }
};


export const currentUserRole = async () => {
    try {
        const dbUser = await getDbUser();
        if (!dbUser) {
            return { success: false, error: "User role not found" };
        }
        return dbUser.role;
    } catch (error) {
        console.error("❌ Error fetching user role:", error);
        return { success: false, error: "Failed to fetch user role" };
    }
};

export const getCurrentUserData = async () => {
    try {
        const user = await sessionUser();

        if (!user) {
            return { success: false, error: "No authenticated user found" };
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