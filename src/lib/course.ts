
import { LucideIcon } from "lucide-react";

export interface Question {
  questionText: string;
  questionType: 'multiple-choice' | 'fill-in-the-blank';
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
}

export type ContentItem = string | { type: 'mnemonic' | 'example' | 'tip'; content: string; title: string; } | { type: 'question', question: Question};


export interface Topic {
  title: string;
  icon: LucideIcon;
  description: string;
  content: ContentItem[];
}

export interface Course {
  title: string;
  description: string;
  grade: number;
  topics: Topic[];
}
