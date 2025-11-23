'use client';

import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { SetCard } from '@/components/features/SetCard';
import { CreateSetModal } from '@/components/features/CreateSetModal';

export default function Home() {
    const sets = useStore((state) => state.sets);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Hydration fix for Zustand persist
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">My Library</h1>
                    <p className="text-gray-500 mt-1">Manage your vocabulary sets</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Set
                </Button>
            </div>

            {sets.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">No sets yet</h3>
                    <p className="text-gray-500 mt-2 mb-6">Create your first vocabulary set to get started.</p>
                    <Button onClick={() => setIsModalOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Set
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sets.map((set) => (
                        <SetCard key={set.id} set={set} />
                    ))}
                </div>
            )}

            <CreateSetModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
