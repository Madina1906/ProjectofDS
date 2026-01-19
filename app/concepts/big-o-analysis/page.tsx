'use client';

import { useTranslation } from '@/hooks/use-translation';
import { BigOVisualizer } from '@/components/big-o-visualizer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BigOAnalysisPage() {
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
          <h1 className="text-4xl font-bold mb-2">Big O Analysis</h1>
          <p className="text-lg text-muted-foreground">
            Master asymptotic analysis to compare algorithm efficiency
          </p>
        </div>

        <BigOVisualizer />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Big O Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-sm mb-2">Drop Constants</p>
                <p className="text-xs text-muted-foreground">
                  O(2n) = O(n), O(3n²) = O(n²). Constants don't affect growth rate.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Drop Lower Order Terms</p>
                <p className="text-xs text-muted-foreground">
                  O(n² + n) = O(n²), O(n + log n) = O(n). Higher order dominates.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Multiplication Rule</p>
                <p className="text-xs text-muted-foreground">
                  Nested loops multiply: O(n) × O(n) = O(n²). Sequential multiplies.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Addition Rule</p>
                <p className="text-xs text-muted-foreground">
                  Sequential operations add: O(n) + O(m) = O(n + m).
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">O Notation Variants</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { symbol: 'O (Big O)', desc: 'Upper bound (worst case)' },
                { symbol: 'Ω (Omega)', desc: 'Lower bound (best case)' },
                { symbol: 'Θ (Theta)', desc: 'Tight bound (average case)' },
                { symbol: 'o (Little o)', desc: 'Strictly upper bound' },
                { symbol: 'ω (Little omega)', desc: 'Strictly lower bound' },
              ].map((item) => (
                <div key={item.symbol} className="py-2 border-b last:border-b-0">
                  <p className="font-semibold text-sm">{item.symbol}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Big O Hierarchy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              From fastest to slowest growth:
            </p>
            <div className="space-y-2">
              {[
                { notation: 'O(1)', name: 'Constant', speed: 'Excellent' },
                { notation: 'O(log n)', name: 'Logarithmic', speed: 'Excellent' },
                { notation: 'O(√n)', name: 'Square Root', speed: 'Very Good' },
                { notation: 'O(n)', name: 'Linear', speed: 'Good' },
                { notation: 'O(n log n)', name: 'Linearithmic', speed: 'Good' },
                { notation: 'O(n²)', name: 'Quadratic', speed: 'Poor' },
                { notation: 'O(n³)', name: 'Cubic', speed: 'Very Poor' },
                { notation: 'O(2ⁿ)', name: 'Exponential', speed: 'Terrible' },
                { notation: 'O(n!)', name: 'Factorial', speed: 'Extremely Terrible' },
              ].map((item) => (
                <div key={item.notation} className="flex items-center justify-between py-2 px-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-semibold text-sm">{item.notation}</p>
                    <p className="text-xs text-muted-foreground">{item.name}</p>
                  </div>
                  <span className="text-xs font-medium">{item.speed}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Practical Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { algo: 'Linear Search', time: 'O(n)', space: 'O(1)' },
                { algo: 'Binary Search', time: 'O(log n)', space: 'O(1)' },
                { algo: 'Bubble Sort', time: 'O(n²)', space: 'O(1)' },
                { algo: 'Merge Sort', time: 'O(n log n)', space: 'O(n)' },
                { algo: 'Hash Table Lookup', time: 'O(1) avg', space: 'O(n)' },
                { algo: 'Tree Search (BST)', time: 'O(log n) avg', space: 'O(1)' },
              ].map((item) => (
                <div key={item.algo} className="border rounded-lg p-3">
                  <p className="font-semibold text-sm">{item.algo}</p>
                  <p className="text-xs text-muted-foreground mt-1">Time: {item.time}</p>
                  <p className="text-xs text-muted-foreground">Space: {item.space}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
