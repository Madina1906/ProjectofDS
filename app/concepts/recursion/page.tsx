'use client';

import { useTranslation } from '@/hooks/use-translation';
import { RecursionVisualizer } from '@/components/recursion-visualizer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function RecursionPage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link href="/concepts">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Concepts
          </Button>
        </Link>
      </div>

      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Recursion</h1>
          <p className="text-lg text-muted-foreground">
            Master the art of functions calling themselves with base cases and recursive cases
          </p>
        </div>

        <RecursionVisualizer />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Key Components</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-sm mb-2">Base Case</p>
                <p className="text-sm text-muted-foreground">
                  The condition that stops the recursion. Without it, the function will call itself indefinitely.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Recursive Case</p>
                <p className="text-sm text-muted-foreground">
                  The logic where the function calls itself with modified parameters to move toward the base case.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Call Stack</p>
                <p className="text-sm text-muted-foreground">
                  Each recursive call is pushed onto the stack. When base case is reached, calls are popped off.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">When to Use Recursion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-sm mb-2">Tree Traversal</p>
                <p className="text-sm text-muted-foreground">
                  Naturally fits tree/graph structures where each subtree is the same problem.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Divide and Conquer</p>
                <p className="text-sm text-muted-foreground">
                  Problems that can be broken into smaller similar subproblems (merge sort, quick sort).
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Dynamic Programming</p>
                <p className="text-sm text-muted-foreground">
                  Optimal substructure problems like Fibonacci and coin change.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recursion vs Iteration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b">
                  <tr>
                    <th className="text-left py-2 px-4">Aspect</th>
                    <th className="text-left py-2 px-4">Recursion</th>
                    <th className="text-left py-2 px-4">Iteration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 px-4">Code Clarity</td>
                    <td className="py-2 px-4">Elegant, natural for hierarchical problems</td>
                    <td className="py-2 px-4">May be verbose but straightforward</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4">Memory</td>
                    <td className="py-2 px-4">O(n) stack space for depth n</td>
                    <td className="py-2 px-4">O(1) space typically</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4">Speed</td>
                    <td className="py-2 px-4">Slower due to function calls</td>
                    <td className="py-2 px-4">Faster execution</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4">Stack Overflow Risk</td>
                    <td className="py-2 px-4">Yes, with deep recursion</td>
                    <td className="py-2 px-4">No</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
