'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Flashcard } from '@/components/features/Flashcard';
import Link from 'next/link';

export default function LearnPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const set = useStore((state) => state.sets.find((s) => s.id === id));

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);

    useEffect(() => {
        setMounted(true);
        if (set) {
            setShuffledIndices(Array.from({ length: set.words.length }, (_, i) => i));
        }
    }, [set]);

    if (!mounted) return null;

    if (!set || set.words.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Set is empty or not found</h2>
                <Button onClick={() => router.back()} className="mt-4">
                    Go Back
                </Button>
            </div>
        );
    }

    const handleNext = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % set.words.length);
        }, 150);
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + set.words.length) % set.words.length);
        }, 150);
    };

    const handleShuffle = () => {
        const newIndices = [...shuffledIndices].sort(() => Math.random() - 0.5);
        setShuffledIndices(newIndices);
        setCurrentIndex(0);
        setIsFlipped(false);
    };

    const currentWord = set.words[shuffledIndices[currentIndex]];

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex flex-col">
            <div className="container mx-auto px-4 py-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-8">
                    <Link href={`/sets/${id}`} className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                        <ArrowLeft className="mr-1 h-4 w-4" />
                        Back to Set
                    </Link>
                    <div className="text-sm font-medium text-gray-500">
                        {currentIndex + 1} / {set.words.length}
                    </div>
                    <Button variant="ghost" size="sm" onClick={handleShuffle} title="Shuffle cards">
                        <Shuffle className="h-4 w-4" />
                    </Button>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center pb-12">
                    <Flashcard
                        word={currentWord}
                        isFlipped={isFlipped}
                        onFlip={() => setIsFlipped(!isFlipped)}
                    />

                    <div className="flex items-center gap-4 mt-12">
                        <Button
                            variant="secondary"
                            size="lg"
                            onClick={handlePrev}
                            className="w-14 h-14 rounded-full p-0"
                            disabled={set.words.length <= 1}
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </Button>
                        <Button
                            variant="secondary"
                            size="lg"
                            onClick={handleNext}
                            className="w-14 h-14 rounded-full p-0"
                            disabled={set.words.length <= 1}
                        >
                            <ChevronRight className="h-6 w-6" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Progress bar */}
            <div className="h-1 bg-gray-200">
                <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / set.words.length) * 100}%` }}
                />
            </div>
        </div>
    );
}
