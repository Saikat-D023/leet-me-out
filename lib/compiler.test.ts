import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { runTests } from "@/lib/compiler";

const fetchMock = vi.fn();

function respond(status: number, body: unknown) {
    fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(body), { status }));
}

const apiTest = (verdict: string, output: string, error = "") => ({
    verdict,
    hidden: false,
    time: "0.0348",
    memory: "14452",
    exit_code: 0,
    signal: null,
    output,
    error,
    truncated: false,
});

beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("ONLINECOMPILER_API_KEY", "test-key");
});

afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
});

describe("runTests", () => {
    test("judges every test case in one request with the language's compiler", async () => {
        respond(200, { verdict: "accepted", compile_error: null, tests: [apiTest("accepted", "5\n")] });

        await runTests("PYTHON", "print(5)", [{ input: "2 3", output: "5" }]);

        expect(fetchMock).toHaveBeenCalledOnce();
        const [url, init] = fetchMock.mock.calls[0];
        expect(url).toBe("https://api.onlinecompiler.io/api/run-tests/");
        expect(init.method).toBe("POST");
        expect(init.headers.Authorization).toBe("test-key");
        expect(JSON.parse(init.body)).toEqual({
            compiler: "python-3.14",
            code: "print(5)",
            tests: [{ input: "2 3", expected_output: "5" }],
            stop_on_failure: false,
        });
    });

    test("returns a result per test case with the expected output alongside", async () => {
        respond(200, {
            verdict: "wrong_answer",
            compile_error: null,
            tests: [apiTest("accepted", "5\n"), apiTest("wrong_answer", "6\n")],
        });

        const result = await runTests("JAVA", "class Main {}", [
            { input: "2 3", output: "5" },
            { input: "10 -4", output: "7" },
        ]);

        expect(result.accepted).toBe(false);
        expect(result.status).toBe("Wrong Answer");
        expect(result.tests).toEqual([
            { passed: true, status: "Accepted", stdout: "5", expected: "5", stderr: null, compileOutput: null, time: "0.0348 s", memory: "14452 KB" },
            { passed: false, status: "Wrong Answer", stdout: "6", expected: "7", stderr: null, compileOutput: null, time: "0.0348 s", memory: "14452 KB" },
        ]);
    });

    test("reports a compile error as compile output, not stderr", async () => {
        const message = "code.cc:1:20: error: 'x' was not declared in this scope";
        respond(200, {
            verdict: "compilation_error",
            compile_error: message,
            tests: [{ ...apiTest("compilation_error", "", message), time: "0.0000", memory: "0" }],
        });

        const result = await runTests("CPP", "int main(){ return x; }", [{ input: "", output: "0" }]);

        expect(result.status).toBe("Compilation Error");
        expect(result.tests[0]).toMatchObject({ passed: false, stdout: null, stderr: null, compileOutput: message });
    });

    test("tells the user to retry when the runner is busy", async () => {
        respond(429, {});
        await expect(runTests("PYTHON", "", [{ input: "", output: "" }])).rejects.toThrow(/busy/i);
    });

    test("passes the API's own message through for a rejected request", async () => {
        respond(400, { error: "too many tests for your plan" });
        await expect(runTests("PYTHON", "", [{ input: "", output: "" }])).rejects.toThrow("too many tests for your plan");
    });

    test("gives up with a clear error when the runner never answers", async () => {
        fetchMock.mockRejectedValueOnce(new DOMException("The operation timed out.", "TimeoutError"));
        await expect(runTests("PYTHON", "", [{ input: "", output: "" }])).rejects.toThrow(/took too long/i);
        expect(fetchMock.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
    });

    test("refuses to run without an API key", async () => {
        vi.stubEnv("ONLINECOMPILER_API_KEY", "");
        await expect(runTests("PYTHON", "", [{ input: "", output: "" }])).rejects.toThrow(/ONLINECOMPILER_API_KEY/);
        expect(fetchMock).not.toHaveBeenCalled();
    });
});
