import { isLanguage, runTests } from "@/lib/compiler";
import { currentUserRole, getCurrentUserData } from "@/modules/auth/actions/index"; // Corrected import path and function name

import { UserRole, Difficulty } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server"; // Added NextRequest
import { db } from "@/lib/db";

// Define interfaces for the request body
interface ReferenceSolutions {
    [language: string]: string;
}

interface TestCase {
    input: string;
    output: string;
}

interface CreateProblemBody {
    title: string;
    description: string;
    difficulty: Difficulty;
    tags: string[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    examples: any[]; // You might want to define a stricter type for examples if possible
    constraints: string; // Changed from string[] to match frontend
    testCases: TestCase[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    codeSnippets: any; // Define strict type if available
    referenceSolutions: ReferenceSolutions;
}

export async function POST(request: NextRequest) {
    try {
        const userRole = await currentUserRole();
        const user = await getCurrentUserData();

        // Check if userRole is NOT admin (handling potential error object from action)
        if (userRole !== UserRole.ADMIN) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // Check if user is valid and not an error object
        if (!user || (typeof user === 'object' && 'error' in user)) {
            return NextResponse.json({ error: "Unauthorized - User not found" }, { status: 401 });
        }

        // We know user is valid now, but Typescript might need a cast if the return type of action is complex.
        // Assuming getCurrentUserData returns strict User object on success for now, 
        // or we access it safely. The 'error' check handles the failure case.
        // However, standard Prisma User type usage is safer.
        // Let's aliasing user to avoid TS warnings if the action return type is loose.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const currentUser = user as any;


        const body = (await request.json()) as CreateProblemBody;

        const {
            title,
            description,
            difficulty,
            tags,
            examples,
            constraints,
            testCases,
            codeSnippets,
            referenceSolutions,
        } = body;

        // Basic validation
        if (!title || !description || !difficulty || !testCases || !codeSnippets || !referenceSolutions) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Validate test cases
        if (!Array.isArray(testCases) || testCases.length === 0) {
            return NextResponse.json(
                { error: "At least one test case is required" },
                { status: 400 }
            );
        }

        // Validate reference solutions
        if (!referenceSolutions || typeof referenceSolutions !== 'object') {
            return NextResponse.json(
                { error: "Reference solutions must be provided for all supported languages" },
                { status: 400 }
            );
        }

        for (const [language, solutionCode] of Object.entries(referenceSolutions)) {
            if (!isLanguage(language)) {
                return NextResponse.json(
                    { error: `Unsupported language: ${language}` },
                    { status: 400 }
                );
            }

            let result;
            try {
                result = await runTests(language, solutionCode, testCases);
            } catch (error) {
                console.error(`Reference solution check failed to run for ${language}:`, error);
                return NextResponse.json(
                    { error: `Could not check the ${language} reference solution: ${error instanceof Error ? error.message : "code runner error"}` },
                    { status: 502 }
                );
            }

            const failedIndex = result.tests.findIndex((t) => !t.passed);
            if (failedIndex !== -1) {
                const failed = result.tests[failedIndex];
                return NextResponse.json(
                    {
                        error: `Validation failed for ${language}: test case ${failedIndex + 1} got ${failed.status}`,
                        testCase: {
                            input: testCases[failedIndex].input,
                            expectedOutput: failed.expected,
                            actualOutput: failed.stdout,
                            error: failed.stderr ?? failed.compileOutput,
                        },
                    },
                    { status: 400 }
                );
            }
        }

        // Step 3: Save the problem in the database after all validations pass
        const newProblem = await db.problem.create({
            data: {
                title,
                description,
                difficulty,
                tags,
                examples,
                constraints,
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                testCases: testCases as any, // Prisma json field
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                codeSnippets: codeSnippets as any, // Prisma json field
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                referenceSolutions: referenceSolutions as any, // Prisma json field
                userId: currentUser.id,
            },
        });

        return NextResponse.json({
            success: true,
            message: "Problem created successfully",
            data: newProblem,
        }, { status: 201 });
    } catch (dbError) {
        console.error("Database error:", dbError);
        return NextResponse.json(
            { error: "Failed to save problem to database" },
            { status: 500 }
        );
    }
}
