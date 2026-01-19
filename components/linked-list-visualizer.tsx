'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ListNode {
  value: number;
  id: string;
}

interface LinkedListVisualizerProps {
  type: 'singly' | 'doubly' | 'circular';
}

export function LinkedListVisualizer({ type }: LinkedListVisualizerProps) {
  const [list, setList] = useState<ListNode[]>([]);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');

  const insert = () => {
    const value = parseInt(input);
    if (isNaN(value)) {
      setMessage('Please enter a valid number');
      return;
    }
    setList([...list, { value, id: Math.random().toString() }]);
    setInput('');
    setMessage('Element inserted');
  };

  const remove = () => {
    if (list.length === 0) {
      setMessage('List is empty');
      return;
    }
    setList(list.slice(0, -1));
    setMessage('Element removed');
  };

  const clear = () => {
    setList([]);
    setMessage('List cleared');
  };

  const getTypeLabel = () => {
    switch (type) {
      case 'singly':
        return 'Singly Linked List';
      case 'doubly':
        return 'Doubly Linked List';
      case 'circular':
        return 'Circular Linked List';
    }
  };

  const getArrow = (index: number) => {
    if (type === 'circular' && index === list.length - 1) {
      return ' ↩️ ';
    }
    if (type === 'doubly') {
      return ' ⇄ ';
    }
    return ' → ';
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{getTypeLabel()}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Controls */}
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Enter value"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && insert()}
            />
            <Button onClick={insert}>Insert</Button>
            <Button onClick={remove} variant="destructive">
              Remove
            </Button>
            <Button onClick={clear} variant="outline">
              Clear
            </Button>
          </div>

          {message && <p className="text-sm text-blue-600">{message}</p>}

          {/* Visualization */}
          <div className="bg-slate-100 dark:bg-slate-900 rounded-lg p-8 overflow-x-auto">
            {list.length === 0 ? (
              <p className="text-center text-muted-foreground">Empty list - Add elements to start</p>
            ) : (
              <div className="flex items-center gap-2 justify-start min-w-min">
                {list.map((node, index) => (
                  <div key={node.id} className="flex items-center">
                    {/* Node */}
                    <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xl border-2 border-blue-600 shadow-lg">
                      {node.value}
                    </div>

                    {/* Arrow */}
                    {index < list.length - 1 || type === 'circular' ? (
                      <span className="text-3xl mx-2 font-bold text-blue-500">{getArrow(index)}</span>
                    ) : (
                      <span className="text-2xl mx-2 text-gray-400">∅</span>
                    )}
                  </div>
                ))}

                {/* Null terminator for non-circular */}
                {type !== 'circular' && list.length > 0 && (
                  <div className="text-center">
                    <div className="text-2xl text-gray-400">∅</div>
                    <p className="text-xs text-gray-500 mt-1">null</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg space-y-2">
            <p className="font-semibold">Info</p>
            <p className="text-sm">Length: {list.length}</p>
            <p className="text-sm">Type: {getTypeLabel()}</p>
            {type === 'circular' && list.length > 0 && (
              <p className="text-sm text-blue-600">Last node points back to first node</p>
            )}
            {type === 'doubly' && list.length > 0 && (
              <p className="text-sm text-blue-600">Nodes have both forward and backward pointers</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
