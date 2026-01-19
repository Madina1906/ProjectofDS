'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface HeapNode {
  value: number;
  level: number;
  position: number;
}

export function HeapVisualizer() {
  const [heap, setHeap] = useState<number[]>([50, 30, 20, 15, 10, 8, 16]);
  const [inputValue, setInputValue] = useState('');
  const [highlightedIndices, setHighlightedIndices] = useState<number[]>([]);

  const insertIntoHeap = async () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) return;

    const newHeap = [...heap, value];
    let currentIndex = newHeap.length - 1;

    while (currentIndex > 0) {
      const parentIndex = Math.floor((currentIndex - 1) / 2);
      setHighlightedIndices([currentIndex, parentIndex]);
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (newHeap[currentIndex] > newHeap[parentIndex]) {
        [newHeap[currentIndex], newHeap[parentIndex]] = [
          newHeap[parentIndex],
          newHeap[currentIndex],
        ];
        currentIndex = parentIndex;
      } else {
        break;
      }
    }

    setHeap(newHeap);
    setHighlightedIndices([]);
    setInputValue('');
  };

  const deleteMaxElement = async () => {
    if (heap.length === 0) return;

    const newHeap = [...heap];
    const lastElement = newHeap.pop();

    if (newHeap.length === 0) {
      setHeap(newHeap);
      return;
    }

    newHeap[0] = lastElement!;
    let currentIndex = 0;

    while (true) {
      let largestIndex = currentIndex;
      const leftChildIndex = 2 * currentIndex + 1;
      const rightChildIndex = 2 * currentIndex + 2;

      if (leftChildIndex < newHeap.length && newHeap[leftChildIndex] > newHeap[largestIndex]) {
        largestIndex = leftChildIndex;
      }

      if (rightChildIndex < newHeap.length && newHeap[rightChildIndex] > newHeap[largestIndex]) {
        largestIndex = rightChildIndex;
      }

      if (largestIndex !== currentIndex) {
        setHighlightedIndices([currentIndex, largestIndex]);
        await new Promise((resolve) => setTimeout(resolve, 500));

        [newHeap[currentIndex], newHeap[largestIndex]] = [
          newHeap[largestIndex],
          newHeap[currentIndex],
        ];
        currentIndex = largestIndex;
      } else {
        break;
      }
    }

    setHeap(newHeap);
    setHighlightedIndices([]);
  };

  const resetHeap = () => {
    setHeap([50, 30, 20, 15, 10, 8, 16]);
    setHighlightedIndices([]);
    setInputValue('');
  };

  const getNodePosition = (index: number) => {
    const level = Math.floor(Math.log2(index + 1));
    const position = index - (Math.pow(2, level) - 1);
    const totalInLevel = Math.pow(2, level);
    const leftOffset = (position + 0.5) * (100 / totalInLevel);

    return {
      left: `${leftOffset}%`,
      top: `${level * 100 + 50}px`,
    };
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Max Heap Visualizer</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Heap Visualization */}
          <div className="relative w-full h-96 bg-muted rounded-lg p-8 border-2 border-dashed">
            {heap.length === 0 ? (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                Heap is empty
              </div>
            ) : (
              <>
                {/* Draw edges */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {heap.map((_, index) => {
                    const leftChildIndex = 2 * index + 1;
                    const rightChildIndex = 2 * index + 2;
                    const parentPos = getNodePosition(index);

                    return (
                      <g key={`edges-${index}`}>
                        {leftChildIndex < heap.length && (
                          <>
                            {(() => {
                              const childPos = getNodePosition(leftChildIndex);
                              return (
                                <line
                                  x1={`calc(${parentPos.left} + 20px)`}
                                  y1={`calc(${parentPos.top} + 20px)`}
                                  x2={`calc(${childPos.left} + 20px)`}
                                  y2={`calc(${childPos.top} + 20px)`}
                                  stroke="#cbd5e1"
                                  strokeWidth="2"
                                />
                              );
                            })()}
                          </>
                        )}
                        {rightChildIndex < heap.length && (
                          <>
                            {(() => {
                              const childPos = getNodePosition(rightChildIndex);
                              return (
                                <line
                                  x1={`calc(${parentPos.left} + 20px)`}
                                  y1={`calc(${parentPos.top} + 20px)`}
                                  x2={`calc(${childPos.left} + 20px)`}
                                  y2={`calc(${childPos.top} + 20px)`}
                                  stroke="#cbd5e1"
                                  strokeWidth="2"
                                />
                              );
                            })()}
                          </>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Draw nodes */}
                {heap.map((value, index) => {
                  const pos = getNodePosition(index);
                  const isHighlighted = highlightedIndices.includes(index);

                  return (
                    <div
                      key={index}
                      className="absolute w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer transition-colors"
                      style={{
                        left: pos.left,
                        top: pos.top,
                        transform: 'translate(-50%, -50%)',
                        backgroundColor: isHighlighted ? '#ef4444' : '#3b82f6',
                        color: 'white',
                      }}
                    >
                      {value}
                    </div>
                  );
                })}
              </>
            )}
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Enter value to insert"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && insertIntoHeap()}
              />
              <Button onClick={insertIntoHeap}>Insert</Button>
            </div>

            <div className="flex gap-2">
              <Button onClick={deleteMaxElement} variant="destructive">
                Delete Max
              </Button>
              <Button onClick={resetHeap} variant="outline">
                Reset
              </Button>
            </div>
          </div>

          {/* Heap Array View */}
          <div>
            <p className="text-sm font-semibold mb-2">Heap Array:</p>
            <div className="flex gap-2 flex-wrap p-3 bg-muted rounded">
              {heap.map((value, index) => (
                <div
                  key={index}
                  className={`w-8 h-8 rounded flex items-center justify-center text-xs font-semibold transition-colors ${
                    highlightedIndices.includes(index)
                      ? 'bg-red-500 text-white'
                      : 'bg-blue-500 text-white'
                  }`}
                >
                  {value}
                </div>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-muted">
              <CardContent className="pt-4">
                <p className="text-xs text-muted-foreground">Size</p>
                <p className="text-lg font-bold">{heap.length}</p>
              </CardContent>
            </Card>
            <Card className="bg-muted">
              <CardContent className="pt-4">
                <p className="text-xs text-muted-foreground">Max Element</p>
                <p className="text-lg font-bold">{heap.length > 0 ? heap[0] : 'N/A'}</p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
