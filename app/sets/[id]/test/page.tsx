'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { TestRunner } from '@/components/features/TestRunner';
import Link from 'next/link';

export default function TestPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const set = useStore((state) => state.sets.find((s) => s.id === id));
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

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

    return (
        <div className="container mx-auto px-4 py-8">
            <Link href={`/sets/${id}`} className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors">
                <ArrowLeft className="mr-1 h-4 w-4" />
                Quit Test
            </Link>

            <TestRunner set={set} />
        </div>
    );
}
