
'use client';

import { useState, useTransition, ChangeEvent, DragEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Upload, X, CheckCircle, XCircle } from 'lucide-react';
import { findErrorInSolution } from '@/ai/flows/error-finder-flow';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';
import React from 'react';


interface AnalysisResult {
  hasError: boolean;
  explanation: string;
}

const MarkdownDisplay = ({ content }: { content: string }) => {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        components={{
          p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
          h1: ({ node, ...props }) => <h1 className="text-2xl font-bold my-4" {...props} />,
          h2: ({ node, ...props }) => <h2 className="text-xl font-bold my-3" {...props} />,
          h3: ({ node, ...props }) => <h3 className="text-lg font-semibold my-2" {...props} />,
          ul: ({ node, ...props }) => <ul className="list-disc pl-6 my-4" {...props} />,
          ol: ({ node, ...props }) => <ol className="list-decimal pl-6 my-4" {...props} />,
          li: ({ node, ...props }) => <li className="mb-2" {...props} />,
          math: ({ children }) => {
            const math = String(children);
            return <BlockMath math={String.raw`${math}`} />;
          },
          inlineMath: ({ children }) => {
            const math = String(children);
            return <InlineMath math={String.raw`${math}`} />;
          },
        }}
        className="prose prose-sm dark:prose-invert max-w-none"
      >
        {content}
      </ReactMarkdown>
    );
  };

export default function ErrorFinder() {
  const [image, setImage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    } else {
      setError('Please select a valid image file.');
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileChange(e.target.files ? e.target.files[0] : null);
  };
  
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files ? e.dataTransfer.files[0] : null);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };


  const handleFindError = () => {
    if (!image) {
      setError('Please upload an image first.');
      return;
    }
    setError(null);
    setAnalysisResult(null);
    startTransition(async () => {
      try {
        const result = await findErrorInSolution({ imageDataUri: image });
        setAnalysisResult(result);
      } catch (err) {
        setError('An unexpected error occurred while analyzing the image.');
        console.error(err);
      }
    });
  };

  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">AI Error Finder</h1>
      <p className="text-sm text-muted-foreground">
        Upload a picture of your math solution, and the AI will check it for errors.
      </p>

      {!image ? (
        <label
          htmlFor="image-upload"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-muted/20 py-12 text-center transition-colors dark:border-gray-600 ${isDragging ? 'border-primary bg-primary/10' : 'hover:border-gray-400 dark:hover:border-gray-500'}`}
        >
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-4 font-semibold text-gray-600 dark:text-gray-300">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, or GIF</p>
          <input id="image-upload" type="file" className="hidden" accept="image/*" onChange={handleInputChange} />
        </label>
      ) : (
        <div className="relative">
          <Image src={image} alt="Solution preview" width={500} height={500} className="w-full h-auto max-h-[500px] object-contain rounded-lg border" />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 rounded-full"
            onClick={() => setImage(null)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      <Button onClick={handleFindError} disabled={isPending || !image} size="lg" className="font-bold">
        {isPending ? 'Analyzing...' : 'Find Errors with AI'}
        {isPending && <Sparkles className="ml-2 h-4 w-4 animate-spin" />}
      </Button>

      {analysisResult && (
        <div>
          <h3 className="mb-4 text-lg font-semibold">Analysis Result</h3>
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className={`flex items-center gap-2 ${analysisResult.hasError ? 'text-destructive' : 'text-green-500'}`}>
                {analysisResult.hasError ? <XCircle /> : <CheckCircle />}
                {analysisResult.hasError ? 'Error Found' : 'Solution Correct'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                <MarkdownDisplay content={analysisResult.explanation} />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
