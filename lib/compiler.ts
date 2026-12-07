const RUN_TESTS_URL = "https://api.onlinecompiler.io/api/run-tests/";
const REQUEST_TIMEOUT_MS = 60_000;

export const LANGUAGES = {
    JAVASCRIPT: { compiler: "nodejs-24", label: "JavaScript" },
    PYTHON: { compiler: "python-3.14", label: "Python" },
    JAVA: { compiler: "openjdk-25", label: "Java" },
    CPP: { compiler: "g++-15", label: "C++" },
    GO: { compiler: "go-1.26", label: "Go" },
} as const;

export type Language = keyof typeof LANGUAGES;

export function isLanguage(value: string): value is Language {
    return Object.hasOwn(LANGUAGES, value);
}

export type TestCase = { input: string; output: string };

export type TestCaseOutcome = {
    passed: boolean;
    status: string;
    stdout: string | null;
    expected: string;
    stderr: string | null;
    compileOutput: string | null;
    time: string | null;
    memory: string | null;
};

export type JudgeResult = {
    accepted: boolean;
    status: string;
    tests: TestCaseOutcome[];
};

type ApiTest = {
    verdict: string;
    output?: string;
    error?: string;
    time?: string;
    memory?: string;
};

type ApiResponse = {
    verdict: string;
    compile_error: string | null;
    tests: ApiTest[];
};

const VERDICT_LABELS: Record<string, string> = {
    accepted: "Accepted",
    wrong_answer: "Wrong Answer",
    time_limit_exceeded: "Time Limit Exceeded",
    compilation_error: "Compilation Error",
    runtime_error: "Runtime Error",
    memory_limit_exceeded: "Memory Limit Exceeded",
    output_limit_exceeded: "Output Limit Exceeded",
    internal_error: "Internal Error",
    skipped: "Skipped",
    incomplete: "Incomplete",
};

const label = (verdict: string) => VERDICT_LABELS[verdict] ?? verdict;
const orNull = (value: string | undefined) => value?.trim() || null;

export async function runTests(language: Language, code: string, testCases: TestCase[]): Promise<JudgeResult> {
    const apiKey = process.env.ONLINECOMPILER_API_KEY;
    if (!apiKey) {
        throw new Error("ONLINECOMPILER_API_KEY is not set");
    }

    const response = await fetch(RUN_TESTS_URL, {
        method: "POST",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        headers: { Authorization: apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
            compiler: LANGUAGES[language].compiler,
            code,
            tests: testCases.map(({ input, output }) => ({ input, expected_output: output })),
            stop_on_failure: false,
        }),
    }).catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "TimeoutError") {
            throw new Error("The code runner took too long to respond. Try again.");
        }
        throw error;
    });

    if (response.status === 429) {
        throw new Error("The code runner is busy. Try again in a few seconds.");
    }
    if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? `Code runner request failed with HTTP ${response.status}`);
    }

    const data = (await response.json()) as ApiResponse;

    return {
        accepted: data.verdict === "accepted",
        status: label(data.verdict),
        tests: data.tests.map((test, i) => {
            const compileFailed = test.verdict === "compilation_error";
            return {
                passed: test.verdict === "accepted",
                status: label(test.verdict),
                stdout: orNull(test.output),
                expected: testCases[i].output.trim(),
                stderr: compileFailed ? null : orNull(test.error),
                compileOutput: compileFailed ? (data.compile_error ?? orNull(test.error)) : null,
                time: test.time ? `${test.time} s` : null,
                memory: test.memory ? `${test.memory} KB` : null,
            };
        }),
    };
}
