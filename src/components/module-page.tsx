
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Learn from './learn';
import { Course } from '@/lib/course';
import React from 'react';

interface ModulePageProps {
    title: string;
    tool: React.ReactNode;
    course: Course;
    defaultTab?: 'tools' | 'learn';
    toolTitle?: string;
}

export default function ModulePage({ title, tool, course, defaultTab = 'learn', toolTitle="Tools" }: ModulePageProps) {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <Tabs defaultValue={defaultTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tools">{toolTitle}</TabsTrigger>
          <TabsTrigger value="learn">Learn</TabsTrigger>
        </TabsList>
        <TabsContent value="tools">
          {tool}
        </TabsContent>
        <TabsContent value="learn">
            <Learn module={course} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
