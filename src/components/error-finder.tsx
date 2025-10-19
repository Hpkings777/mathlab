
'use client';

import { useState, useTransition, ChangeEvent, DragEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Upload, X, CheckCircle, XCircle } from 'lucide-react';
import { findErrorInSolution } from '@/ai/flows/error-finder-flow';
import Image from 'next/image';
import { InlineMath, BlockMath } from 'react-katex';
import React from 'react';
import MathConverterInline from './math-converter-inline';


interface AnalysisResult {
  hasError: boolean;
  explanation: string;
}

const MarkdownDisplay = ({ content }: { content: string }) => {
    const parts = content.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$)/g);
  
    return (
      <div className="prose prose-sm dark:prose-invert max-w-none leading-relaxed">
        {parts.map((part, index) => {
          if (part.startsWith('$$') && part.endsWith('$$')) {
            return <BlockMath key={index} math={part.slice(2, -2)} />;
          }
          if (part.startsWith('$') && part.endsWith('$')) {
            return <InlineMath key={index} math={part.slice(1, -1)} />;
          }
          // Basic markdown handling for lists and bold text
          const lines = part.split('\n').map((line, lineIndex) => {
              if (line.startsWith('* ')) {
                  return <li key={lineIndex}>{line.substring(2)}</li>;
              }
              return <React.Fragment key={lineIndex}>{line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}<br/></React.Fragment>;
          });
          
          if (lines.some(l => l.type === 'li')) {
              return <ul key={index} className="list-disc pl-5 my-4">{lines}</ul>
          }
  
          return <p key={index}>{lines}</p>;
        })}
      </div>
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
        <div className="space-y-6">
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
          <MathConverterInline />
        </div>
      )}
    </div>
  );
}
