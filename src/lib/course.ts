
import { LucideIcon } from "lucide-react";

export interface Question {
  questionText: string;
  questionType: 'multiple-choice' | 'fill-in-the-blank';
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
}

export interface Topic {
  title: string;
  icon: LucideIcon;
  description: string;
  content: (string | { type: 'mnemonic' | 'example' | 'tip'; content: string; title: string; })[];
  questions: Question[];
}

export interface Course {
  title: string;
  description: string;
  grade: number;
  topics: Topic[];
}
