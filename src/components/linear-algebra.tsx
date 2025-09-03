"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Minus, X } from 'lucide-react';

const MatrixInput = ({ matrix, setMatrix }: { matrix: number[][], setMatrix: (matrix: number[][]) => void }) => {
  const handleMatrixChange = (rowIndex: number, colIndex: number, value: string) => {
    const newMatrix = matrix.map(row => [...row]);
    newMatrix[rowIndex][colIndex] = Number(value);
    setMatrix(newMatrix);
  };

  const addRow = () => {
    setMatrix([...matrix, Array(matrix[0].length).fill(0)]);
  };

  const removeRow = () => {
    if (matrix.length > 1) {
      setMatrix(matrix.slice(0, -1));
    }
  };

  const addCol = () => {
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
        <span className="text-sm font-medium">Matrix</span>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" onClick={addRow}><Plus className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon" onClick={removeRow}><Minus className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon" onClick={addCol}><Plus className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon" onClick={removeCol}><Minus className="h-4 w-4" /></Button>
        </div>
      </div>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${matrix[0]?.length || 1}, 1fr)`}}>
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

export default function LinearAlgebra() {
  const [matrixA, setMatrixA] = useState([[1, 2], [3, 4]]);
  const [matrixB, setMatrixB] = useState([[5, 6], [7, 8]]);
  const [result, setResult] = useState<number[][] | string>('');

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Matrix Operations</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <MatrixInput matrix={matrixA} setMatrix={setMatrixA} />
          <MatrixInput matrix={matrixB} setMatrix={setMatrixB} />
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-2">
        <Button>Add</Button>
        <Button>Subtract</Button>
        <Button>Multiply</Button>
      </div>

       {result && (
        <Card>
          <CardHeader>
            <CardTitle>Result</CardTitle>
          </CardHeader>
          <CardContent>
            {typeof result === 'string' ? (
              <p>{result}</p>
            ) : (
               <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${result[0]?.length || 1}, 1fr)`}}>
                {result.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <Input
                      key={`${rowIndex}-${colIndex}`}
                      type="number"
                      value={cell}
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
  );
}
