import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WordSet, TestResult, Word } from './schemas';
import { v4 as uuidv4 } from 'uuid';

interface AppState {
    sets: WordSet[];
    results: TestResult[];

    // Actions for Sets
    addSet: (name: string, description?: string) => void;
    updateSet: (id: string, data: Partial<Omit<WordSet, 'id' | 'createdAt' | 'words'>>) => void;
    deleteSet: (id: string) => void;

    // Actions for Words
    addWord: (setId: string, term: string, definition: string) => void;
    updateWord: (setId: string, wordId: string, data: Partial<Omit<Word, 'id' | 'createdAt'>>) => void;
    deleteWord: (setId: string, wordId: string) => void;
    toggleWordLearned: (setId: string, wordId: string) => void;

    // Actions for Results
    addResult: (result: TestResult) => void;
}

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            sets: [],
            results: [],

            addSet: (name, description) =>
                set((state) => ({
                    sets: [
                        ...state.sets,
                        {
                            id: uuidv4(),
                            name,
                            description,
                            words: [],
                            createdAt: Date.now(),
                        },
                    ],
                })),

            updateSet: (id, data) =>
                set((state) => ({
                    sets: state.sets.map((s) => (s.id === id ? { ...s, ...data } : s)),
                })),

            deleteSet: (id) =>
                set((state) => ({
                    sets: state.sets.filter((s) => s.id !== id),
                })),

            addWord: (setId, term, definition) =>
                set((state) => ({
                    sets: state.sets.map((s) =>
                        s.id === setId
                            ? {
                                ...s,
                                words: [
                                    ...s.words,
                                    {
                                        id: uuidv4(),
                                        term,
                                        definition,
                                        learned: false,
                                        createdAt: Date.now(),
                                    },
                                ],
                            }
                            : s
                    ),
                })),

            updateWord: (setId, wordId, data) =>
                set((state) => ({
                    sets: state.sets.map((s) =>
                        s.id === setId
                            ? {
                                ...s,
                                words: s.words.map((w) =>
                                    w.id === wordId ? { ...w, ...data } : w
                                ),
                            }
                            : s
                    ),
                })),

            deleteWord: (setId, wordId) =>
                set((state) => ({
                    sets: state.sets.map((s) =>
                        s.id === setId
                            ? {
                                ...s,
                                words: s.words.filter((w) => w.id !== wordId),
                            }
                            : s
                    ),
                })),

            toggleWordLearned: (setId, wordId) =>
                set((state) => ({
                    sets: state.sets.map((s) =>
                        s.id === setId
                            ? {
                                ...s,
                                words: s.words.map((w) =>
                                    w.id === wordId ? { ...w, learned: !w.learned } : w
                                ),
                            }
                            : s
                    ),
                })),

            addResult: (result) =>
                set((state) => ({
                    results: [...state.results, result],
                })),
        }),
        {
            name: 'lang-quiz-storage',
        }
    )
);
