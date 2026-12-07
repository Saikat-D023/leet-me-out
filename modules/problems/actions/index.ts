"use server";

import { db } from "@/lib/db";
import { UserRole } from "@prisma/client";
import { getDbUser, sessionUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { isLanguage, LANGUAGES, runTests, type TestCase, type TestCaseOutcome } from "@/lib/compiler";

// Get all problems with solved status
export const getAllProblems = async () => {
    try {
        const data = await getDbUser();

        if (!data) {
            return { success: false, error: "User not found in database" };
        }

        const problems = await db.problem.findMany({
            include: {
                solvedBy: {
                    where: {
                        userId: data.id,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return { success: true, data: problems };
    } catch (error) {
        console.error("❌ Error fetching problems:", error);
        return { success: false, error: "Failed to fetch problems" };
    }
};

// Get a single problem by ID
export const getProblemById = async (id: string) => {
    try {
        const problem = await db.problem.findUnique({
            where: { id },
            select: {
                id: true,
                title: true,
                description: true,
                difficulty: true,
                tags: true,
                userId: true,
                examples: true,
                constraints: true,
                hints: true,
                editorial: true,
                testCases: true,
                codeSnippets: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        if (!problem) {
            return { success: false, error: "Problem not found" };
        }
        return { success: true, data: problem };
    } catch (error) {
        console.error("❌ Error fetching problem:", error);
        return { success: false, error: "Failed to fetch problem" };
    }
}

// Get all problems solved by the current user
export const getAllProblemSolvedByUser = async () => {
    try {
        const user = await sessionUser();

        if (!user) {
            return { success: false, error: "Unauthorized" };
        }

        const userId = await db.user.findUnique({
            where: {
                clerkId: user.id,
            },
            select: {
                id: true,
            },
        });

        if (!userId) {
            return { success: false, error: "User not found in database" };
        }

        const problems = await db.problem.findMany({
            include: {
                solvedBy: {
                    where: {
                        userId: userId.id,
                    },
                },
            },
        });
        return { success: true, data: problems };
    } catch (error) {
        console.error("❌ Error fetching solved problems:", error);
        return { success: false, error: "Failed to fetch solved problems" };
    }
}

// Delete a problem (admin only)
export const deleteProblem = async (problemId: string) => {
    try {
        const user = await sessionUser();

        if (!user) {
            throw new Error("Unauthorized");
        }

        // Verify if user is admin
        const dbUser = await db.user.findUnique({
            where: { clerkId: user.id },
            select: { role: true }
        });

        if (dbUser?.role !== UserRole.ADMIN) {
            throw new Error("Only admins can delete problems");
        }

        await db.problem.delete({
            where: { id: problemId }
        });

        revalidatePath("/problems");
        return { success: true, message: "Problem deleted successfully" };
    } catch (error) {
        console.error("Error deleting problem:", error);
        return { success: false, error: error instanceof Error ? error.message : "Failed to delete problem" };
    }
}

// Create a new playlist
export const createPlaylist = async (title: string, description: string) => {
    try {
        const user = await sessionUser();

        if (!user) {
            throw new Error("Unauthorized");
        }

        const dbUser = await db.user.findUnique({
            where: { clerkId: user.id }
        });

        if (!dbUser) {
            throw new Error("User not found");
        }

        const playlist = await db.playlist.create({
            data: {
                name: title,
                description,
                userId: dbUser.id
            }
        });

        revalidatePath("/problems");
        return { success: true, data: playlist };
    } catch (error) {
        console.error("Error creating playlist:", error);
        return { success: false, error: error instanceof Error ? error.message : "Failed to create playlist" };
    }
}

// Add a problem to a playlist
export const addProblemToPlaylist = async (problemId: string, playlistId: string) => {
    try {
        const user = await sessionUser();

        if (!user) {
            throw new Error("Unauthorized");
        }

        const dbUser = await db.user.findUnique({
            where: { clerkId: user.id }
        });

        if (!dbUser) {
            throw new Error("User not found");
        }

        // Verify playlist belongs to user
        const playlist = await db.playlist.findFirst({
            where: {
                id: playlistId,
                userId: dbUser.id
            }
        });

        if (!playlist) {
            throw new Error("Playlist not found or unauthorized");
        }

        await db.problemInPlaylist.create({
            data: {
                playlistId,
                problemId
            }
        });

        revalidatePath("/problems");
        return { success: true, message: "Problem added to playlist" };
    } catch (error) {
        console.error("Error adding problem to playlist:", error);
        return { success: false, error: error instanceof Error ? error.message : "Failed to add problem to playlist" };
    }
}


export const executeCode = async (sourceCode: string, language: string, problemId: string) => {
    const user = await sessionUser();
    if (!user) {
        return { success: false, error: "Unauthorized" } as const;
    }

    const dbUser = await db.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
        return { success: false, error: "User not found in database" } as const;
    }

    if (!isLanguage(language)) {
        return { success: false, error: `Unsupported language: ${language}` } as const;
    }

    const problem = await db.problem.findUnique({
        where: { id: problemId },
        select: { testCases: true },
    });
    if (!problem) {
        return { success: false, error: "Problem not found" } as const;
    }

    const testCases = problem.testCases as TestCase[];

    let result;
    try {
        result = await runTests(language, sourceCode, testCases);
    } catch (error) {
        console.error("Code execution failed:", error);
        return { success: false, error: error instanceof Error ? error.message : "Code execution failed" } as const;
    }

    const column = (pick: (t: TestCaseOutcome) => string | null) =>
        result.tests.some(pick) ? JSON.stringify(result.tests.map(pick)) : null;

    const submission = await db.submission.create({
        data: {
            userId: dbUser.id,
            problemId,
            sourceCode,
            language: LANGUAGES[language].label,
            stdin: testCases.map((t) => t.input).join("\n"),
            stdout: JSON.stringify(result.tests.map((t) => t.stdout)),
            stderr: column((t) => t.stderr),
            compileOutput: column((t) => t.compileOutput),
            status: result.status,
            memory: column((t) => t.memory),
            time: column((t) => t.time),
            testCases: {
                create: result.tests.map((t, i) => ({ testCase: i + 1, ...t })),
            },
        },
        include: { testCases: true },
    });

    if (result.accepted) {
        await db.problemSolved.upsert({
            where: { userId_problemId: { userId: dbUser.id, problemId } },
            update: {},
            create: { userId: dbUser.id, problemId },
        });
    }

    return { success: true, submission } as const;
}

export const getAllSubmissionByCurrentUserForProblem = async (problemId: string) => {
    const user = await sessionUser();

    if (!user) {
        return { success: false, error: "Unauthorized" };
    }
    const userId = await db.user.findUnique({
        where: {
            clerkId: user.id,
        },
        select: {
            id: true,
        },
    });

    if (!userId) {
        return { success: false, error: "User not found" };
    }

    const submissions = await db.submission.findMany({
        where: {
            problemId: problemId,
            userId: userId.id,
        },
    });
    return { success: true, data: submissions };
}