'use client';

import { useTheme } from 'next-themes';
import Editor from '@monaco-editor/react';
import { executeCode, getAllSubmissionByCurrentUserForProblem, getProblemById } from '@/modules/problems/actions';
import React, { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TestCaseTable } from '@/modules/problems/components/test-case-table';
import { SubmissionDetails } from '@/modules/problems/components/submission-details';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Play, Send, Code, FileText, Lightbulb, Trophy, ArrowLeft, Loader2 } from 'lucide-react';

import { cn, DIFFICULTY_STYLES } from '@/lib/utils';
import type { Problem, Submission } from '@prisma/client';
import type { TestCase } from '@/lib/compiler';
import { toast } from 'sonner';
import { SubmissionHistory } from '@/modules/problems/components/submission-history';
import Link from 'next/link';


const getDifficultyColor = (difficulty: string) => DIFFICULTY_STYLES[difficulty] ?? '';

type ProblemView = Omit<Problem, 'examples' | 'testCases' | 'codeSnippets' | 'referenceSolutions'> & {
    examples: Record<string, { input: string; output: string; explanation?: string }>;
    testCases: TestCase[];
    codeSnippets: Record<string, string>;
};

interface ProblemIdPageProps {
    params: Promise<{ id: string }>;
}

const ProblemIdPage = ({ params }: ProblemIdPageProps) => {
    const [problem, setProblem] = useState<ProblemView | null>(null);
    const [selectedLanguage, setSelectedLanguage] = useState('JAVASCRIPT');
    const [code, setCode] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [submissionHistory, setSubmissionHistory] = useState<Submission[]>([]);
    const [executionResponse, setExecutionResponse] = useState<Awaited<ReturnType<typeof executeCode>> | null>(null);
    const { theme } = useTheme();

    const [loadError, setLoadError] = useState<string | null>(null);

    const loadHistory = async (problemId: string) => {
        const history = await getAllSubmissionByCurrentUserForProblem(problemId);
        if (history.success) {
            setSubmissionHistory(history.data ?? []);
        }
    };

    useEffect(() => {
        const load = async () => {
            const { id } = await params;
            const [problemData] = await Promise.all([getProblemById(id), loadHistory(id)]);
            if (problemData.success && problemData.data) {
                setProblem(problemData.data as ProblemView);
            } else {
                setLoadError(problemData.error ?? 'Problem not found');
            }
        };
        load().catch(() => setLoadError('Could not load this problem. Refresh to try again.'));
    }, [params]);

    useEffect(() => {
        if (problem && problem.codeSnippets[selectedLanguage]) {
            setCode(problem.codeSnippets[selectedLanguage]);
        }
    }, [selectedLanguage, problem]);

    const judge = async () => {
        if (!problem || isRunning) return;
        setIsRunning(true);
        try {
            const res = await executeCode(code, selectedLanguage, problem.id);
            setExecutionResponse(res);
            if (res.success) {
                toast.success(res.submission.status);
                await loadHistory(problem.id);
            } else {
                toast.error(res.error);
            }
        } catch (error) {
            console.error("Error executing code", error);
            toast.error("Could not reach the judge. Try again.");
        } finally {
            setIsRunning(false);
        }
    };

    if (loadError) {
        return (
            <div className='flex flex-col items-center justify-center gap-4 py-32 text-center'>
                <p className='text-muted-foreground'>{loadError}</p>
                <Button asChild variant='outline' className='rounded-full'>
                    <Link href='/problems'>Back to problems</Link>
                </Button>
            </div>
        )
    }

    if (!problem) {
        return (
            <div className='flex flex-col items-center justify-center py-32'>
                <Loader2 className='animate-spin size-5 text-amber-500' />
            </div>
        )
    }


    return (
        <div>
            <div>
                {/* Header */}
                <div className="mb-6 flex items-start justify-between">
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <Button asChild variant="outline" size="icon" className="rounded-full">
                                <Link href="/problems" aria-label="Back to problems">
                                    <ArrowLeft className="size-4" />
                                </Link>
                            </Button>
                            <h1 className="bg-linear-to-b from-neutral-950 to-neutral-600 bg-clip-text pb-1 text-3xl font-bold tracking-tighter text-transparent md:text-4xl dark:from-white dark:to-neutral-400">{problem?.title}</h1>
                            <Badge className={cn('font-medium', getDifficultyColor(problem?.difficulty))}>
                                {problem?.difficulty}
                            </Badge>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {problem?.tags.map((tag: string) => (
                                <Badge key={tag} variant="outline" className="font-normal">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Left Panel - Problem Description */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    Problem Description
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    <p className="text-foreground leading-relaxed">{problem?.description}</p>

                                    {/* Examples */}
                                    <div>
                                        <h3 className="font-semibold text-lg mb-3">Example:</h3>
                                        {problem?.examples[selectedLanguage] && (
                                            <div className="bg-muted p-4 rounded-lg space-y-2">
                                                <div>
                                                    <span className="font-medium text-amber-600 dark:text-amber-400">Input: </span>
                                                    <code className="text-sm bg-background border px-2 py-1 rounded-md">
                                                        {problem?.examples[selectedLanguage].input}
                                                    </code>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-amber-600 dark:text-amber-400">Output: </span>
                                                    <code className="text-sm bg-background border px-2 py-1 rounded-md">
                                                        {problem?.examples[selectedLanguage].output}
                                                    </code>
                                                </div>
                                                <div>
                                                    <span className="font-medium">Explanation: </span>
                                                    <span className="text-sm">{problem?.examples[selectedLanguage]?.explanation}</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Constraints */}
                                    <div>
                                        <h3 className="font-semibold text-lg mb-3">Constraints:</h3>
                                        <div className="bg-muted p-4 rounded-lg">
                                            <pre className="text-sm text-muted-foreground whitespace-pre-wrap">{problem?.constraints}</pre>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Tabs for Submissions, Editorial, Hints */}
                        <Card>
                            <CardContent className="p-3">
                                <Tabs defaultValue="submissions" className="w-full">
                                    <TabsList className="grid w-full grid-cols-3">
                                        <TabsTrigger value="submissions" className="flex items-center gap-2">
                                            <Trophy className="h-4 w-4" />
                                            Submissions
                                        </TabsTrigger>
                                        <TabsTrigger value="editorial" className="flex items-center gap-2">
                                            <FileText className="h-4 w-4" />
                                            Editorial
                                        </TabsTrigger>
                                        <TabsTrigger value="hints" className="flex items-center gap-2">
                                            <Lightbulb className="h-4 w-4" />
                                            Hints
                                        </TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="submissions" className="p-6">
                                        <div className="text-center py-8 text-muted-foreground">
                                            <SubmissionHistory submissions={submissionHistory} />
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="editorial" className="p-6">
                                        <div className="text-center py-8 text-muted-foreground">
                                            {problem.editorial ? problem.editorial : 'Editorial not available yet.'}
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="hints" className="p-6">
                                        <div className="text-center py-8 text-muted-foreground">
                                            {problem.hints ? problem.hints : 'No hints available for this problem.'}
                                        </div>
                                    </TabsContent>
                                </Tabs>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Panel - Code Editor and Test Cases */}
                    <div className="space-y-6">
                        {/* Code Editor */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="flex items-center gap-2">
                                        <Code className="h-5 w-5" />
                                        Code Editor
                                    </CardTitle>
                                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                                        <SelectTrigger className="w-32">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="JAVASCRIPT">JavaScript</SelectItem>
                                            <SelectItem value="PYTHON">Python</SelectItem>
                                            <SelectItem value="JAVA">Java</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="border rounded-lg overflow-hidden">
                                    <Editor
                                        height="400px"
                                        language={selectedLanguage.toLowerCase() === 'javascript' ? 'javascript' : selectedLanguage.toLowerCase()}
                                        value={code}
                                        onChange={(value) => setCode(value || '')}
                                        theme={theme === 'dark' ? 'vs-dark' : 'light'}
                                        options={{
                                            minimap: { enabled: false },
                                            fontSize: 16,
                                            lineNumbers: 'on',
                                            roundedSelection: false,
                                            scrollBeyondLastLine: false,
                                            automaticLayout: true,
                                            tabSize: 2,
                                            wordWrap: 'on',
                                        }}
                                    />
                                </div>
                                <div className="flex gap-3 mt-4">
                                    <Button
                                        onClick={judge}
                                        disabled={isRunning}
                                        variant="outline"
                                        className="flex items-center gap-2"
                                    >
                                        <Play className="h-4 w-4" />
                                        {isRunning ? 'Judging...' : 'Run'}
                                    </Button>
                                    <Button
                                        onClick={judge}
                                        disabled={isRunning}
                                        className="flex items-center gap-2"
                                    >
                                        <Send className="h-4 w-4" />
                                        {isRunning ? 'Judging...' : 'Submit'}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Test Cases */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Test Cases</CardTitle>
                                <CardDescription>
                                    Run your code against these test cases
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ScrollArea className="h-48">
                                    <div className="space-y-4">
                                        {problem.testCases.map((testCase, index) => (
                                            <div key={index} className="border rounded-lg p-3">
                                                <div className="text-sm font-medium mb-2">Test Case {index + 1}</div>
                                                <div className="space-y-1 text-sm">
                                                    <div>
                                                        <span className="text-muted-foreground">Input: </span>
                                                        <code className="bg-muted px-2 py-1 rounded text-xs">
                                                            {testCase.input}
                                                        </code>
                                                    </div>
                                                    <div>
                                                        <span className="text-muted-foreground">Expected: </span>
                                                        <code className="bg-muted px-2 py-1 rounded text-xs">
                                                            {testCase.output}
                                                        </code>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                        </Card>

                        {/* Test Results and Submission Details */}
                        {executionResponse?.success && (
                            <div className="space-y-4 mt-4">
                                <SubmissionDetails submission={executionResponse.submission} />
                                <TestCaseTable testCases={executionResponse.submission.testCases} />
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProblemIdPage;