import { useState, useRef } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

interface AddWordFormProps {
    setId: string;
}

export function AddWordForm({ setId }: AddWordFormProps) {
    const addWord = useStore((state) => state.addWord);
    const [term, setTerm] = useState('');
    const [definition, setDefinition] = useState('');
    const termInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!term.trim() || !definition.trim()) return;

        addWord(setId, term, definition);
        setTerm('');
        setDefinition('');
        termInputRef.current?.focus();
    };

    return (
        <Card className="mb-6 border-dashed border-2 bg-gray-50/50">
            <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                        <label htmlFor="term" className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                            Term
                        </label>
                        <Input
                            id="term"
                            ref={termInputRef}
                            value={term}
                            onChange={(e) => setTerm(e.target.value)}
                            placeholder="Enter term"
                            className="bg-white"
                        />
                    </div>
                    <div className="flex-1 w-full">
                        <label htmlFor="definition" className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                            Definition
                        </label>
                        <Input
                            id="definition"
                            value={definition}
                            onChange={(e) => setDefinition(e.target.value)}
                            placeholder="Enter definition"
                            className="bg-white"
                        />
                    </div>
                    <Button type="submit" disabled={!term.trim() || !definition.trim()} className="w-full md:w-auto">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Word
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
