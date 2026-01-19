'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface CallFrame {
  functionName: string;
  n: number;
  status: 'active' | 'waiting' | 'complete';
  depth: number;
}

export function RecursionVisualizer() {
  const [callStack, setCallStack] = useState<CallFrame[]>([]);
  const [input, setInput] = useState('5');
  const [result, setResult] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const animateFactorial = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCallStack([]);
    setResult('');

    const n = parseInt(input);
    if (isNaN(n) || n < 0 || n > 10) {
      setResult('Please enter a number between 0 and 10');
      setIsAnimating(false);
      return;
    }

    const stack: CallFrame[] = [];
    let maxDepth = 0;

    const factorial = async (num: number, depth: number): Promise<number> => {
      maxDepth = Math.max(maxDepth, depth);

      const frame: CallFrame = {
        functionName: `factorial(${num})`,
        n: num,
        status: 'active',
        depth,
      };

      stack.push(frame);
      setCallStack([...stack]);
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (num <= 1) {
        frame.status = 'complete';
        setCallStack([...stack]);
        await new Promise((resolve) => setTimeout(resolve, 600));
        stack.pop();
        setCallStack([...stack]);
        return 1;
      }

      frame.status = 'waiting';
      setCallStack([...stack]);
      await new Promise((resolve) => setTimeout(resolve, 400));

      const result = num * (await factorial(num - 1, depth + 1));

      frame.status = 'complete';
      setCallStack([...stack]);
      await new Promise((resolve) => setTimeout(resolve, 600));

      stack.pop();
      setCallStack([...stack]);

      return result;
    };

    const result = await factorial(n, 0);
    setResult(`Result: ${n}! = ${result}`);
    setIsAnimating(false);
  };

  const animateFibonacci = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCallStack([]);
    setResult('');

    const n = parseInt(input);
    if (isNaN(n) || n < 0 || n > 8) {
      setResult('Please enter a number between 0 and 8 for Fibonacci');
      setIsAnimating(false);
      return;
    }

    const stack: CallFrame[] = [];

    const fibonacci = async (num: number, depth: number): Promise<number> => {
      const frame: CallFrame = {
        functionName: `fib(${num})`,
        n: num,
        status: 'active',
        depth,
      };

      stack.push(frame);
      setCallStack([...stack]);
      await new Promise((resolve) => setTimeout(resolve, 600));

      if (num <= 1) {
        frame.status = 'complete';
        setCallStack([...stack]);
        await new Promise((resolve) => setTimeout(resolve, 400));
        stack.pop();
        setCallStack([...stack]);
        return num;
      }

      frame.status = 'waiting';
      setCallStack([...stack]);
      await new Promise((resolve) => setTimeout(resolve, 300));

      const result =
        (await fibonacci(num - 1, depth + 1)) +
        (await fibonacci(num - 2, depth + 1));

      frame.status = 'complete';
      setCallStack([...stack]);
      await new Promise((resolve) => setTimeout(resolve, 400));

      stack.pop();
      setCallStack([...stack]);

      return result;
    };

    const result = await fibonacci(n, 0);
    setResult(`Result: F(${n}) = ${result}`);
    setIsAnimating(false);
  };

  const getColor = (status: 'active' | 'waiting' | 'complete') => {
    switch (status) {
      case 'active':
        return 'bg-blue-500 text-white';
      case 'waiting':
        return 'bg-yellow-500 text-white';
      case 'complete':
        return 'bg-green-500 text-white';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Recursion Call Stack Visualizer</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs defaultValue="factorial" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="factorial">Factorial</TabsTrigger>
              <TabsTrigger value="fibonacci">Fibonacci</TabsTrigger>
            </TabsList>

            <TabsContent value="factorial" className="space-y-4 mt-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Enter a number (0-10):</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="5"
                    disabled={isAnimating}
                    min="0"
                    max="10"
                  />
                  <Button onClick={animateFactorial} disabled={isAnimating}>
                    Visualize factorial
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="fibonacci" className="space-y-4 mt-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Enter a number (0-8):</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="5"
                    disabled={isAnimating}
                    min="0"
                    max="8"
                  />
                  <Button onClick={animateFibonacci} disabled={isAnimating}>
                    Visualize fibonacci
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Call Stack Visualization */}
          <div className="bg-slate-100 dark:bg-slate-900 rounded-lg p-6 space-y-3 min-h-64">
            {callStack.length === 0 ? (
              <p className="text-center text-muted-foreground">
                Click visualize to see the call stack
              </p>
            ) : (
              <div className="space-y-2">
                {callStack
                  .slice()
                  .reverse()
                  .map((frame, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg ${getColor(frame.status)} font-mono text-sm font-semibold transition-all`}
                      style={{ marginLeft: `${frame.depth * 20}px` }}
                    >
                      <div className="flex justify-between items-center">
                        <span>{frame.functionName}</span>
                        <span className="text-xs opacity-75">
                          {frame.status === 'active'
                            ? 'Executing'
                            : frame.status === 'waiting'
                              ? 'Waiting'
                              : 'Returned'}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Result */}
          {result && (
            <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
              <p className="font-semibold text-green-900 dark:text-green-100">
                {result}
              </p>
            </div>
          )}

          {/* Info */}
          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg space-y-2">
            <p className="font-semibold">How Recursion Works</p>
            <ul className="text-sm space-y-1 list-disc list-inside">
              <li>Each function call is pushed onto the call stack</li>
              <li>Active (blue) calls are currently executing</li>
              <li>Waiting (yellow) calls are paused, waiting for nested calls</li>
              <li>Complete (green) calls have returned their values</li>
              <li>Stack grows downward as recursion deepens</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
