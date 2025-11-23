'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Play, GraduationCap, MoreHorizontal, Trash2 } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { AddWordForm } from '@/components/features/AddWordForm';
import { WordList } from '@/components/features/WordList';
import Link from 'next/link';

export default function SetDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const { sets, deleteSet } = useStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const set = sets.find((s) => s.id === id);

    if (!set) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Set not found</h2>
                <Button onClick={() => router.push('/')} className="mt-4">
                    Go Home
                </Button>
            </div>
        );
    }

    const handleDeleteSet = () => {
        if (confirm('Are you sure you want to delete this set? This action cannot be undone.')) {
            deleteSet(id);
            router.push('/');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <div className="mb-8">
                <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors">
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Back to Library
                </Link>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{set.name}</h1>
                        {set.description && (
                            <p className="text-gray-600 text-lg">{set.description}</p>
                        )}
                        <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                            <span>{set.words.length} terms</span>
                            <span>•</span>
                            <span>Created {new Date(set.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href={`/sets/${id}/learn`}>
                            <Button variant="secondary" className="w-full md:w-auto" disabled={set.words.length === 0}>
                                <GraduationCap className="mr-2 h-4 w-4" />
                                Learn
                            </Button>
                        </Link>
                        <Link href={`/sets/${id}/test`}>
                            <Button className="w-full md:w-auto" disabled={set.words.length === 0}>
                                <Play className="mr-2 h-4 w-4" />
                                Test
                            </Button>
                        </Link>
                        <Button variant="ghost" size="md" onClick={handleDeleteSet} className="text-red-600 hover:bg-red-50 hover:text-red-700">
                            <Trash2 className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                <section>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Words</h2>
                    <AddWordForm setId={id} />
                </section>

                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-gray-900">Terms in this set ({set.words.length})</h2>
                    </div>
                    <WordList setId={id} words={set.words} />
                </section>
            </div>
        </div>
    );
}
