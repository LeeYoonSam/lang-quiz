
import { useState } from 'react';
import { Trash2, Volume2, Star, Pencil, Check, X } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Word } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/components/ui/button';

interface WordListProps {
    setId: string;
    words: Word[];
}

export function WordList({ setId, words }: WordListProps) {
    const { deleteWord, toggleWordLearned, updateWord } = useStore();
    const [speakingId, setSpeakingId] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editTerm, setEditTerm] = useState('');
    const [editDefinition, setEditDefinition] = useState('');

    const handleSpeak = (word: Word) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word.term);
            utterance.lang = 'en-US';
            utterance.onstart = () => setSpeakingId(word.id);
            utterance.onend = () => setSpeakingId(null);
            window.speechSynthesis.speak(utterance);
        }
    };

    const startEditing = (word: Word) => {
        setEditingId(word.id);
        setEditTerm(word.term);
        setEditDefinition(word.definition);
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditTerm('');
        setEditDefinition('');
    };

    const saveEditing = (wordId: string) => {
        if (editTerm.trim() && editDefinition.trim()) {
            updateWord(setId, wordId, { term: editTerm, definition: editDefinition });
            setEditingId(null);
        }
    };

    if (words.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500">
                No words added yet. Add some words to get started!
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {words.map((word) => (
                <Card key={word.id} className="group hover:border-blue-200 transition-colors">
                    <div className="p-4 flex items-center justify-between">
                        {editingId === word.id ? (
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                                <Input
                                    value={editTerm}
                                    onChange={(e) => setEditTerm(e.target.value)}
                                    placeholder="Term"
                                    autoFocus
                                />
                                <Input
                                    value={editDefinition}
                                    onChange={(e) => setEditDefinition(e.target.value)}
                                    placeholder="Definition"
                                />
                            </div>
                        ) : (
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-center space-x-3">
                                    <button
                                        onClick={() => handleSpeak(word)}
                                        className={cn(
                                            "p-2 rounded-full hover:bg-gray-100 transition-colors",
                                            speakingId === word.id ? "text-blue-600 bg-blue-50" : "text-gray-400"
                                        )}
                                    >
                                        <Volume2 className="h-5 w-5" />
                                    </button>
                                    <span className="text-lg font-medium text-gray-900">{word.term}</span>
                                </div>
                                <div className="flex items-center text-gray-600 border-t md:border-t-0 md:border-l border-gray-100 pt-2 md:pt-0 md:pl-4">
                                    {word.definition}
                                </div>
                            </div>
                        )}

                        <div className="flex items-center space-x-2 ml-4">
                            {editingId === word.id ? (
                                <>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => saveEditing(word.id)}
                                        className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                                    >
                                        <Check className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={cancelEditing}
                                        className="h-8 w-8 p-0 text-gray-400 hover:text-gray-600"
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                </>
                            ) : (
                                <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => toggleWordLearned(setId, word.id)}
                                        className={cn(
                                            "h-8 w-8 p-0",
                                            word.learned ? "text-yellow-500 hover:text-yellow-600" : "text-gray-400 hover:text-yellow-500"
                                        )}
                                    >
                                        <Star className={cn("h-4 w-4", word.learned && "fill-current")} />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => startEditing(word)}
                                        className="h-8 w-8 p-0 text-gray-400 hover:text-blue-600"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => deleteWord(setId, word.id)}
                                        className="h-8 w-8 p-0 text-gray-400 hover:text-red-600"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
}
