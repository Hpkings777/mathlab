
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { courseModules } from '@/lib/courses';
import { CourseCard } from './course-card';
import { Topic } from '@/lib/course';

export default function Courses() {
  const [activeModule, setActiveModule] = useState(courseModules[0]);
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);

  const handleTopicSelect = (topic: Topic) => {
    setActiveTopic(topic);
  };

  const handleBackToModules = () => {
    setActiveTopic(null);
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold">
            MathLab Courses
          </CardTitle>
          <CardDescription className="text-lg">
            Interactive, Gen-Z friendly courses for Grade 10 based on the CBSE
            syllabus.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courseModules.map((module) => (
              <CourseCard
                key={module.title}
                module={module}
                onTopicSelect={handleTopicSelect}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
