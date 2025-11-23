import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface CreateSetModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CreateSetModal({ isOpen, onClose }: CreateSetModalProps) {
    const addSet = useStore((state) => state.addSet);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        addSet(name, description);
        setName('');
        setDescription('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Set">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700">
                        Set Name
                    </label>
                    <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., TOEFL Vocabulary"
                        autoFocus
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="description" className="text-sm font-medium text-gray-700">
                        Description (Optional)
                    </label>
                    <Input
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="e.g., Chapter 1-5"
                    />
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={!name.trim()}>
                        Create Set
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
