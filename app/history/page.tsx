'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { CheckCircle, XCircle, Calendar, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function HistoryPage() {
    const { results, sets } = useStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    // Sort results by date descending
    const sortedResults = [...results].sort((a, b) => b.date - a.date);

    const getSetName = (setId: string) => {
        return sets.find((s) => s.id === setId)?.name || 'Unknown Set';
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Test History</h1>

            {sortedResults.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">No history yet</h3>
                    <p className="text-gray-500 mt-2">Take a test to see your results here.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {sortedResults.map((result) => {
                        const percentage = Math.round((result.score / result.totalQuestions) * 100);
                        const isPassing = percentage >= 70;

                        return (
                            <Card key={result.id} className="p-6 hover:shadow-md transition-shadow">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-gray-900 font-semibold text-lg">
                                            <BookOpen className="h-5 w-5 text-blue-600" />
                                            <Link href={`/sets/${result.setId}`} className="hover:underline">
                                                {getSetName(result.setId)}
                                            </Link>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4" />
                                                {new Date(result.date).toLocaleDateString()} {new Date(result.date).toLocaleTimeString()}
                                            </span>
                                            <span>•</span>
                                            <span className="capitalize">{result.type} Test</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <div className="text-sm text-gray-500">Score</div>
                                            <div className={`text-2xl font-bold ${isPassing ? 'text-green-600' : 'text-orange-500'}`}>
                                                {percentage}%
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm text-gray-500">Correct</div>
                                            <div className="text-lg font-medium text-gray-900">
                                                {result.score}/{result.totalQuestions}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
