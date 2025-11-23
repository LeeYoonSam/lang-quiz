import { z } from 'zod';

export const WordSchema = z.object({
  id: z.string().uuid(),
  term: z.string().min(1, "Term is required"),
  definition: z.string().min(1, "Definition is required"),
  learned: z.boolean().default(false),
  createdAt: z.number(),
});

export type Word = z.infer<typeof WordSchema>;

export const WordSetSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  words: z.array(WordSchema).default([]),
  createdAt: z.number(),
});

export type WordSet = z.infer<typeof WordSetSchema>;

export const TestMistakeSchema = z.object({
  wordId: z.string(),
  userAnswer: z.string(),
  correctAnswer: z.string(),
});

export const TestResultSchema = z.object({
  id: z.string().uuid(),
  setId: z.string(),
  date: z.number(),
  score: z.number(),
  totalQuestions: z.number(),
  type: z.enum(['multiple-choice', 'subjective', 'mixed']),
  mistakes: z.array(TestMistakeSchema),
});

export type TestResult = z.infer<typeof TestResultSchema>;
