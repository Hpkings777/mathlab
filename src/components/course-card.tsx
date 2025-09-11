
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Course, Topic } from '@/lib/course';
import { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Lightbulb, CheckCircle, XCircle } from 'lucide-react';

export function CourseCard({
  module,
  onTopicSelect,
}: {
  module: Course;
  onTopicSelect: (topic: Topic) => void;
}) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{module.title}</CardTitle>
        <CardDescription>{module.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Accordion type="single" collapsible className="w-full">
          {module.topics.map((topic) => (
            <AccordionItem key={topic.title} value={topic.title}>
              <AccordionTrigger>{topic.title}</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">{topic.description}</p>
                  <div>
                    {topic.content.map((item, index) => {
                      if (typeof item === 'string') {
                        return <p key={index}>{item}</p>;
                      }
                      switch (item.type) {
                        case 'mnemonic':
                          return (
                            <div
                              key={index}
                              className="my-4 rounded-lg bg-yellow-100/20 p-4 dark:bg-yellow-900/20"
                            >
                              <h4 className="flex items-center font-bold text-yellow-600 dark:text-yellow-400">
                                <Lightbulb className="mr-2 h-5 w-5" />
                                {item.title}
                              </h4>
                              <p className="mt-2 text-center text-lg font-semibold italic">
                                &quot;{item.content}&quot;
                              </p>
                            </div>
                          );
                        case 'example':
                          return (
                            <div
                              key={index}
                              className="my-4 rounded-lg bg-muted/50 p-4"
                            >
                              <h4 className="font-bold">{item.title}</h4>
                              <div className="mt-2">
                                <BlockMath math={item.content} />
                              </div>
                            </div>
                          );
                        case 'tip':
                          return (
                            <div
                              key={index}
                              className="my-4 rounded-lg border border-blue-500/50 bg-blue-500/10 p-4"
                            >
                              <h4 className="font-bold text-blue-600 dark:text-blue-400">
                                {item.title}
                              </h4>
                              <p className="mt-2">{item.content}</p>
                            </div>
                          );
                        default:
                          return null;
                      }
                    })}
                  </div>

                  <div className="space-y-6">
                    {topic.questions.map((q, qIndex) => (
                      <QuestionCard key={qIndex} question={q} />
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}

function QuestionCard({ question }: { question: any }) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const isCorrect = selectedAnswer === question.correctAnswer;

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="rounded-lg border p-4">
      <div className="mb-4">
        <InlineMath math={question.questionText} />
      </div>
      <RadioGroup
        onValueChange={setSelectedAnswer}
        disabled={isSubmitted}
        className="space-y-2"
      >
        {question.options.map((option: string, index: number) => (
          <div key={index} className="flex items-center space-x-2">
            <RadioGroupItem value={option} id={`${question.questionText}-${index}`} />
            <Label htmlFor={`${question.questionText}-${index}`}>
              <InlineMath math={option} />
            </Label>
          </div>
        ))}
      </RadioGroup>
      <Button onClick={handleSubmit} disabled={isSubmitted || selectedAnswer === null} className="mt-4">
        Check Answer
      </Button>
      {isSubmitted && (
        <div className="mt-4">
          {isCorrect ? (
            <div className="flex items-center text-green-500">
              <CheckCircle className="mr-2" /> Correct!
            </div>
          ) : (
            <div className="flex items-center text-red-500">
              <XCircle className="mr-2" /> Incorrect.
            </div>
          )}
          <div className="mt-2 text-sm text-muted-foreground">
            <p><span className="font-bold">Explanation:</span> {question.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
