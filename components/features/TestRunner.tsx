import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Word, WordSet, TestResult as TestResultType } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { TestResult } from './TestResult';

interface TestRunnerProps {
    set: WordSet;
}

type QuestionType = 'multiple-choice' | 'subjective';

interface Question {
    word: Word;
    type: QuestionType;
    options?: string[]; // For multiple choice
}

export function TestRunner({ set }: TestRunnerProps) {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<string[]>([]);
    const [showResult, setShowResult] = useState(false);
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        generateQuestions();
    }, [set]);

    const generateQuestions = () => {
        const shuffledWords = [...set.words].sort(() => Math.random() - 0.5);
        const newQuestions: Question[] = shuffledWords.map((word) => {
            const type: QuestionType = Math.random() > 0.5 ? 'multiple-choice' : 'subjective';

            let options: string[] | undefined;
            if (type === 'multiple-choice') {
                const otherDefinitions = set.words
                    .filter((w) => w.id !== word.id)
                    .map((w) => w.definition)
                    .sort(() => Math.random() - 0.5)
                    .slice(0, 3);
                options = [...otherDefinitions, word.definition].sort(() => Math.random() - 0.5);
            }

            return { word, type, options };
        });
        setQuestions(newQuestions);
        setCurrentIndex(0);
        setAnswers([]);
        setShowResult(false);
        setInputValue('');
    };

    const handleAnswer = (answer: string) => {
        const newAnswers = [...answers, answer];
        setAnswers(newAnswers);

        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setInputValue('');
        } else {
            setShowResult(true);
        }
    };

    if (questions.length === 0) return <div>Loading...</div>;

    if (showResult) {
        const mistakes = questions.map((q, i) => {
            const isCorrect = q.word.definition.toLowerCase().trim() === answers[i].toLowerCase().trim();
            return isCorrect ? null : {
                wordId: q.word.term, // Using term for display purposes in this simple version
                userAnswer: answers[i],
                correctAnswer: q.word.definition,
            };
        }).filter((m): m is NonNullable<typeof m> => m !== null);

        const result: TestResultType = {
            id: uuidv4(),
            setId: set.id,
            date: Date.now(),
            score: questions.length - mistakes.length,
            totalQuestions: questions.length,
            type: 'mixed',
            mistakes,
        };

        return <TestResult result={result} onRetry={generateQuestions} />;
    }

    const currentQuestion = questions[currentIndex];

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8 flex justify-between items-center text-sm text-gray-500">
                <span>Question {currentIndex + 1} of {questions.length}</span>
                <span>{currentQuestion.type === 'multiple-choice' ? 'Multiple Choice' : 'Type the Answer'}</span>
            </div>

            <Card className="p-8 mb-8">
                <h2 className="text-2xl font-bold text-center mb-2">{currentQuestion.word.term}</h2>
                <p className="text-center text-gray-500">What is the definition?</p>
            </Card>

            {currentQuestion.type === 'multiple-choice' ? (
                <div className="grid grid-cols-1 gap-4">
                    {currentQuestion.options?.map((option, index) => (
                        <Button
                            key={index}
                            variant="outline"
                            className="h-auto py-4 px-6 justify-start text-left whitespace-normal"
                            onClick={() => handleAnswer(option)}
                        >
                            <span className="font-semibold mr-3 text-gray-400">{String.fromCharCode(65 + index)}.</span>
                            {option}
                        </Button>
                    ))}
                </div>
            ) : (
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleAnswer(inputValue);
                    }}
                    className="space-y-4"
                >
                    <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type your answer here..."
                        autoFocus
                        className="text-lg py-6"
                    />
                    <Button type="submit" className="w-full" disabled={!inputValue.trim()}>
                        Submit Answer
                    </Button>
                </form>
            )}
        </div>
    );
}
