'use client';

import { useTranslation } from '@/hooks/use-translation';
import { SpaceComplexityVisualizer } from '@/components/space-complexity-visualizer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SpaceComplexityPage() {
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
          <h1 className="text-4xl font-bold mb-2">Space Complexity Analysis</h1>
          <p className="text-lg text-muted-foreground">
            Learn how much extra memory your algorithm uses relative to input size
          </p>
        </div>

        <SpaceComplexityVisualizer />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Types of Space</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-sm mb-2">Input Space</p>
                <p className="text-sm text-muted-foreground">
                  Space used by the input itself. Usually not counted in space complexity.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Auxiliary Space</p>
                <p className="text-sm text-muted-foreground">
                  Extra space used by the algorithm (variables, data structures, recursion stack).
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Total Space</p>
                <p className="text-sm text-muted-foreground">
                  Input space + Auxiliary space. Usually we refer to auxiliary space.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Space Optimization Techniques</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-sm mb-2">In-Place Algorithms</p>
                <p className="text-sm text-muted-foreground">
                  Modify the input directly instead of creating new data structures. Example: in-place sorting.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Variable Reuse</p>
                <p className="text-sm text-muted-foreground">
                  Reuse variables instead of creating new ones for temporary calculations.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-2">Memoization</p>
                <p className="text-sm text-muted-foreground">
                  Cache results to avoid recomputation. Uses more space for faster time.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Common Space Complexities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b">
                  <tr>
                    <th className="text-left py-2 px-4">Notation</th>
                    <th className="text-left py-2 px-4">Name</th>
                    <th className="text-left py-2 px-4">Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 px-4">O(1)</td>
                    <td className="py-2 px-4">Constant Space</td>
                    <td className="py-2 px-4">Single variable, swap operation</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4">O(log n)</td>
                    <td className="py-2 px-4">Logarithmic Space</td>
                    <td className="py-2 px-4">Binary search recursion depth</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4">O(n)</td>
                    <td className="py-2 px-4">Linear Space</td>
                    <td className="py-2 px-4">Array copy, queue/stack storage</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4">O(n²)</td>
                    <td className="py-2 px-4">Quadratic Space</td>
                    <td className="py-2 px-4">2D matrix, graph adjacency matrix</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Time vs Space Trade-off</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Often you can trade space for time (faster execution but more memory) or time for space (slower but less memory).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <p className="font-semibold text-sm mb-2">Memoization (Space for Speed)</p>
                <p className="text-xs text-muted-foreground">
                  Store computed results to avoid recalculation. Uses O(n) space but reduces time complexity.
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <p className="font-semibold text-sm mb-2">Stream Processing (Speed for Space)</p>
                <p className="text-xs text-muted-foreground">
                  Process data in chunks without storing everything. Uses O(1) space but may be slower.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
