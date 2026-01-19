'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Minus, Trash2 } from 'lucide-react';

export function QueueVisualizer() {
  const [queue, setQueue] = useState<number[]>([]);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');

  const enqueue = () => {
    const num = parseInt(input);
    if (!isNaN(num)) {
      setQueue([...queue, num]);
      setInput('');
      setMessage(`Enqueued ${num}`);
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const dequeue = () => {
    if (queue.length > 0) {
      const dequeued = queue[0];
      setQueue(queue.slice(1));
      setMessage(`Dequeued ${dequeued}`);
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const clear = () => {
    setQueue([]);
    setMessage('Queue cleared');
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Queue Visualizer</h2>
        <p className="text-muted-foreground">First In, First Out (FIFO) data structure</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Operations */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Operations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Enter a number:</label>
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter number"
                  type="number"
                  onKeyPress={(e) => e.key === 'Enter' && enqueue()}
                />
                <Button onClick={enqueue} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Enqueue
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={dequeue} variant="outline" className="flex-1 gap-2 bg-transparent">
                <Minus className="w-4 h-4" />
                Dequeue
              </Button>
              <Button onClick={clear} variant="destructive" className="flex-1 gap-2">
                <Trash2 className="w-4 h-4" />
                Clear
              </Button>
            </div>

            {message && (
              <div className="bg-primary/10 border border-primary p-3 rounded-lg">
                <p className="text-sm text-primary font-medium">{message}</p>
              </div>
            )}

            <div className="text-sm text-muted-foreground mt-4">
              <p><strong>Enqueue:</strong> Add to rear - O(1)</p>
              <p><strong>Dequeue:</strong> Remove from front - O(1)</p>
              <p><strong>Peek:</strong> View front element - O(1)</p>
            </div>
          </CardContent>
        </Card>

        {/* Visualization */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Queue Contents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 rounded-lg p-4">
              {queue.length === 0 ? (
                <div className="flex items-center justify-center h-32 text-muted-foreground">
                  Empty Queue
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex gap-2 overflow-x-auto pb-4">
                    {queue.map((item, index) => (
                      <div
                        key={index}
                        className="flex-shrink-0 w-20 h-20 rounded-lg flex items-center justify-center font-semibold text-center relative"
                        style={{
                          background: index === 0
                            ? 'hsl(var(--primary))'
                            : 'hsl(var(--secondary))',
                          color: index === 0
                            ? 'hsl(var(--primary-foreground))'
                            : 'hsl(var(--secondary-foreground))',
                        }}
                      >
                        <div>
                          <div>{item}</div>
                          {index === 0 && (
                            <div className="text-xs mt-1">Front</div>
                          )}
                          {index === queue.length - 1 && queue.length > 1 && (
                            <div className="text-xs mt-1">Rear</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="text-xs text-muted-foreground mt-4">
              Size: {queue.length}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
