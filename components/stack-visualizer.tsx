'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowUp, ArrowDown, Trash2 } from 'lucide-react';

export function StackVisualizer() {
  const [stack, setStack] = useState<number[]>([]);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');

  const push = () => {
    const num = parseInt(input);
    if (!isNaN(num)) {
      setStack([...stack, num]);
      setInput('');
      setMessage(`Pushed ${num}`);
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const pop = () => {
    if (stack.length > 0) {
      const popped = stack[stack.length - 1];
      setStack(stack.slice(0, -1));
      setMessage(`Popped ${popped}`);
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const clear = () => {
    setStack([]);
    setMessage('Stack cleared');
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Stack Visualizer</h2>
        <p className="text-muted-foreground">Last In, First Out (LIFO) data structure</p>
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
                  onKeyPress={(e) => e.key === 'Enter' && push()}
                />
                <Button onClick={push} className="gap-2">
                  <ArrowUp className="w-4 h-4" />
                  Push
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={pop} variant="outline" className="flex-1 gap-2 bg-transparent">
                <ArrowDown className="w-4 h-4" />
                Pop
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
              <p><strong>Push:</strong> Add element to top - O(1)</p>
              <p><strong>Pop:</strong> Remove top element - O(1)</p>
              <p><strong>Peek:</strong> View top element - O(1)</p>
            </div>
          </CardContent>
        </Card>

        {/* Visualization */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Stack Contents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col-reverse h-96 bg-muted/50 rounded-lg p-4 relative">
              {stack.length === 0 ? (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  Empty Stack
                </div>
              ) : (
                <div className="space-y-2">
                  {stack.map((item, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg text-center font-semibold ${
                        index === stack.length - 1
                          ? 'bg-primary text-primary-foreground ring-2 ring-primary'
                          : 'bg-secondary text-secondary-foreground'
                      }`}
                    >
                      {item}
                      {index === stack.length - 1 && <div className="text-xs mt-1">← Top</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="text-xs text-muted-foreground mt-4">
              Size: {stack.length}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
