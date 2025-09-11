
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Minus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { linearAlgebraCourse } from '@/lib/courses/linear-algebra';
import ModulePage from './module-page';

const MatrixInput = ({ matrix, setMatrix, title }: { matrix: number[][], setMatrix: (matrix: number[][]) => void, title: string }) => {
  const { toast } = useToast();

  const handleMatrixChange = (rowIndex: number, colIndex: number, value: string) => {
    const newMatrix = matrix.map(row => [...row]);
    newMatrix[rowIndex][colIndex] = Number(value);
    setMatrix(newMatrix);
  };

  const addRow = () => {
    if (matrix.length >= 10) {
        toast({ title: "Maximum rows reached", variant: "destructive" });
        return;
    };
    setMatrix([...matrix, Array(matrix[0].length).fill(0)]);
  };

  const removeRow = () => {
    if (matrix.length > 1) {
      setMatrix(matrix.slice(0, -1));
    }
  };

  const addCol = () => {
    if (matrix[0].length >= 10) {
        toast({ title: "Maximum columns reached", variant: "destructive" });
        return;
    }
    setMatrix(matrix.map(row => [...row, 0]));
  };

  const removeCol = () => {
    if (matrix[0].length > 1) {
      setMatrix(matrix.map(row => row.slice(0, -1)));
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{title}</span>
        <div className="flex items-center gap-1">
          <Button aria-label="Add Row" variant="outline" size="icon" onClick={addRow}><Plus className="h-4 w-4" /></Button>
          <Button aria-label="Remove Row" variant="outline" size="icon" onClick={removeRow}><Minus className="h-4 w-4" /></Button>
          <Button aria-label="Add Column" variant="outline" size="icon" onClick={addCol}><Plus className="h-4 w-4" /></Button>
          <Button aria-label="Remove Column" variant="outline" size="icon" onClick={removeCol}><Minus className="h-4 w-4" /></Button>
        </div>
      </div>
      <div className="grid gap-2 p-2 rounded-lg border bg-muted/20" style={{ gridTemplateColumns: `repeat(${matrix[0]?.length || 1}, 1fr)`}}>
        {matrix.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Input
              key={`${rowIndex}-${colIndex}`}
              type="number"
              value={cell}
              onChange={(e) => handleMatrixChange(rowIndex, colIndex, e.target.value)}
              className="text-center"
            />
          ))
        )}
      </div>
    </div>
  )
}

const LinearAlgebraTools = () => {
  const [matrixA, setMatrixA] = useState([[1, 2], [3, 4]]);
  const [matrixB, setMatrixB] = useState([[5, 6], [7, 8]]);
  const [result, setResult] = useState<number[][] | string>('');

  const handleAdd = () => {
    if (matrixA.length !== matrixB.length || matrixA[0].length !== matrixB[0].length) {
      setResult('Matrices must have the same dimensions for addition.');
      return;
    }
    const newResult = matrixA.map((row, i) =>
      row.map((cell, j) => cell + matrixB[i][j])
    );
    setResult(newResult);
  };

  const handleSubtract = () => {
    if (matrixA.length !== matrixB.length || matrixA[0].length !== matrixB[0].length) {
      setResult('Matrices must have the same dimensions for subtraction.');
      return;
    }
    const newResult = matrixA.map((row, i) =>
      row.map((cell, j) => cell - matrixB[i][j])
    );
    setResult(newResult);
  };

  const handleMultiply = () => {
    if (matrixA[0].length !== matrixB.length) {
      setResult('The number of columns in Matrix A must equal the number of rows in Matrix B for multiplication.');
      return;
    }
    const newResult = Array(matrixA.length).fill(0).map(() => Array(matrixB[0].length).fill(0));
    for (let i = 0; i < matrixA.length; i++) {
      for (let j = 0; j < matrixB[0].length; j++) {
        for (let k = 0; k < matrixA[0].length; k++) {
          newResult[i][j] += matrixA[i][k] * matrixB[k][j];
        }
      }
    }
    setResult(newResult);
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Matrix Operations</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <MatrixInput matrix={matrixA} setMatrix={setMatrixA} title="Matrix A" />
          <MatrixInput matrix={matrixB} setMatrix={setMatrixB} title="Matrix B"/>
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-2">
        <Button onClick={handleAdd}>Add (A + B)</Button>
        <Button onClick={handleSubtract}>Subtract (A - B)</Button>
        <Button onClick={handleMultiply}>Multiply (A * B)</Button>
      </div>

       {result && (
        <Card>
          <CardHeader>
            <CardTitle>Result</CardTitle>
          </CardHeader>
          <CardContent>
            {typeof result === 'string' ? (
              <p className="text-destructive">{result}</p>
            ) : (
               <div className="grid gap-2 p-2 rounded-lg border bg-muted/20" style={{ gridTemplateColumns: `repeat(${result[0]?.length || 1}, 1fr)`}}>
                {result.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <Input
                      key={`${rowIndex}-${colIndex}`}
                      type="number"
                      value={cell.toFixed(2)}
                      readOnly
                      className="text-center bg-muted"
                    />
                  ))
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function LinearAlgebra() {
    return (
      <ModulePage
          title="Linear Algebra"
          tool={<LinearAlgebraTools />}
          course={linearAlgebraCourse}
          defaultTab='tools'
          toolTitle='Matrix Operations'
      />
    );
}
