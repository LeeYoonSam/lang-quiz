import { useEffect } from 'react';
import { CheckCircle, XCircle, RotateCcw, Home } from 'lucide-react';
import { TestResult as TestResultType } from '@/lib/schemas';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

interface TestResultProps {
    result: TestResultType;
    onRetry: () => void;
}

export function TestResult({ result, onRetry }: TestResultProps) {
    const addResult = useStore((state) => state.addResult);

    useEffect(() => {
        addResult(result);
    }, [result, addResult]);

    const percentage = Math.round((result.score / result.totalQuestions) * 100);

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <Card className="p-8 text-center">
                <h2 className="text-3xl font-bold mb-2">Test Complete!</h2>
                <div className="text-6xl font-bold text-blue-600 mb-4">{percentage}%</div>
                <p className="text-gray-600 text-lg mb-8">
                    You got {result.score} out of {result.totalQuestions} correct.
                </p>

                <div className="flex justify-center gap-4">
                    <Button onClick={onRetry} variant="outline">
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Try Again
                    </Button>
                    <Link href="/">
                        <Button>
                            <Home className="mr-2 h-4 w-4" />
                            Back to Library
                        </Button>
                    </Link>
                </div>
            </Card>

            {result.mistakes.length > 0 && (
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">Mistakes to Review</h3>
                    {result.mistakes.map((mistake, index) => (
                        <Card key={index} className="p-4 border-red-100 bg-red-50/50">
                            <div className="flex items-start gap-3">
                                <XCircle className="h-5 w-5 text-red-500 mt-0.5" />
                                <div className="flex-1">
                                    <div className="font-medium text-gray-900 mb-1">
                                        Question related to: <span className="font-bold">{mistake.wordId}</span>
                                        {/* Note: In a real app we'd look up the word term here, but for now we just show ID or need to pass words map */}
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-gray-500 block">Your Answer:</span>
                                            <span className="text-red-600 font-medium">{mistake.userAnswer}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500 block">Correct Answer:</span>
                                            <span className="text-green-600 font-medium">{mistake.correctAnswer}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
