import { useState, useEffect } from 'react';
import { Volume2, RotateCw } from 'lucide-react';
import { Word } from '@/lib/schemas';
import { Card } from '@/components/ui/card';
import { cn } from '@/components/ui/button';

interface FlashcardProps {
    word: Word;
    isFlipped: boolean;
    onFlip: () => void;
}

export function Flashcard({ word, isFlipped, onFlip }: FlashcardProps) {
    const handleSpeak = (e: React.MouseEvent) => {
        e.stopPropagation();
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word.term);
            utterance.lang = 'en-US';
            window.speechSynthesis.speak(utterance);
        }
    };

    return (
        <div
            className="relative w-full max-w-2xl h-96 cursor-pointer perspective-1000"
            onClick={onFlip}
        >
            <div className={cn(
                "relative w-full h-full transition-all duration-500 transform-style-3d",
                isFlipped ? "rotate-y-180" : ""
            )}>
                {/* Front */}
                <Card className="absolute w-full h-full backface-hidden flex flex-col items-center justify-center p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-100">
                    <div className="absolute top-4 right-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Term
                    </div>
                    <div className="text-4xl font-bold text-gray-900 text-center mb-8">
                        {word.term}
                    </div>
                    <button
                        onClick={handleSpeak}
                        className="absolute bottom-6 p-3 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                    >
                        <Volume2 className="h-6 w-6" />
                    </button>
                </Card>

                {/* Back */}
                <Card className="absolute w-full h-full backface-hidden rotate-y-180 flex flex-col items-center justify-center p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-100">
                    <div className="absolute top-4 right-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Definition
                    </div>
                    <div className="text-2xl text-gray-700 text-center leading-relaxed">
                        {word.definition}
                    </div>
                </Card>
            </div>

            <div className="mt-8 text-center text-gray-500 text-sm animate-pulse">
                Click card to flip
            </div>
        </div>
    );
}
