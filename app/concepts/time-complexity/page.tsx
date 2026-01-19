'use client';

import { useTranslation } from '@/hooks/use-translation';
import { ComplexityVisualizer } from '@/components/complexity-visualizer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TimeComplexityPage() {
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
          <h1 className="text-4xl font-bold mb-2">Time Complexity Analysis</h1>
          <p className="text-lg text-muted-foreground">
            Understand how algorithm performance scales with input size
          </p>
        </div>

        <ComplexityVisualizer />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Case Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-semibold text-sm">Worst Case - O(n)</p>
                  <Badge variant="destructive" className="text-xs">Slowest</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Maximum time the algorithm could take. Most important for practical use.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-semibold text-sm">Average Case - Θ(n)</p>
                  <Badge variant="secondary" className="text-xs">Typical</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Expected time for random input. Gives realistic performance expectation.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-semibold text-sm">Best Case - Ω(n)</p>
                  <Badge variant="outline" className="text-xs">Fastest</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Minimum time the algorithm could take. Often not practical.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Common Complexities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { notation: 'O(1)', name: 'Constant', example: 'Array access by index' },
                { notation: 'O(log n)', name: 'Logarithmic', example: 'Binary search' },
                { notation: 'O(n)', name: 'Linear', example: 'Linear search' },
                { notation: 'O(n log n)', name: 'Linearithmic', example: 'Merge sort' },
                { notation: 'O(n²)', name: 'Quadratic', example: 'Bubble sort' },
                { notation: 'O(2ⁿ)', name: 'Exponential', example: 'Fibonacci recursive' },
              ].map((item) => (
                <div key={item.notation} className="py-2 border-b last:border-b-0">
                  <p className="font-semibold text-sm">{item.notation} - {item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.example}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">How to Calculate Time Complexity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-semibold text-sm mb-2">1. Count Operations</p>
              <p className="text-sm text-muted-foreground">
                Identify the number of basic operations (comparisons, assignments, arithmetic) executed.
              </p>
            </div>
            <div>
              <p className="font-semibold text-sm mb-2">2. Express as Function of n</p>
              <p className="text-sm text-muted-foreground">
                Express total operations as a function of input size n. Example: 3n² + 2n + 1
              </p>
            </div>
            <div>
              <p className="font-semibold text-sm mb-2">3. Drop Constants and Lower Terms</p>
              <p className="text-sm text-muted-foreground">
                Keep only the highest-order term: 3n² + 2n + 1 becomes O(n²)
              </p>
            </div>
            <div>
              <p className="font-semibold text-sm mb-2">4. Verify with Examples</p>
              <p className="text-sm text-muted-foreground">
                Test with different input sizes to confirm your analysis is correct.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
