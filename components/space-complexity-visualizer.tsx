'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function SpaceComplexityVisualizer() {
  const spaceComplexities = [
    {
      name: 'O(1) - Constant Space',
      description: 'Uses fixed amount of memory regardless of input size',
      examples: ['Variable assignment', 'Simple arithmetic operations', 'Hash table lookup'],
      color: 'bg-green-100 border-green-300',
      textColor: 'text-green-900',
    },
    {
      name: 'O(n) - Linear Space',
      description: 'Memory usage grows linearly with input size',
      examples: ['Array storage', 'Queue or Stack', 'Recursion depth (worst case)'],
      color: 'bg-blue-100 border-blue-300',
      textColor: 'text-blue-900',
    },
    {
      name: 'O(log n) - Logarithmic Space',
      description: 'Memory usage grows logarithmically',
      examples: ['Binary search recursion', 'Balanced tree operations'],
      color: 'bg-purple-100 border-purple-300',
      textColor: 'text-purple-900',
    },
    {
      name: 'O(n²) - Quadratic Space',
      description: 'Memory usage grows quadratically',
      examples: ['2D matrix storage', 'Adjacency matrix for graphs'],
      color: 'bg-red-100 border-red-300',
      textColor: 'text-red-900',
    },
  ];

  const techniques = [
    {
      name: 'In-place Algorithm',
      description: 'Modifies input without using extra space',
      example: 'Bubble sort (O(1) extra space)',
      badge: 'Efficient',
    },
    {
      name: 'Auxiliary Space',
      description: 'Extra space needed for algorithm execution',
      example: 'Merge sort (O(n) extra space)',
      badge: 'Trade-off',
    },
    {
      name: 'Memory Trade-offs',
      description: 'Choosing between time and space efficiency',
      example: 'Memoization uses O(n) space to save time',
      badge: 'Strategic',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Space Complexity Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {spaceComplexities.map((complexity) => (
            <Card key={complexity.name} className={`border-2 ${complexity.color}`}>
              <CardHeader>
                <CardTitle className={`text-lg ${complexity.textColor}`}>{complexity.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm">{complexity.description}</p>
                <div className="space-y-2">
                  <p className="text-xs font-semibold">Examples:</p>
                  <ul className="text-xs space-y-1">
                    {complexity.examples.map((example) => (
                      <li key={example} className="flex gap-2">
                        <span>•</span>
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">Space Optimization Techniques</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {techniques.map((technique) => (
            <Card key={technique.name}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{technique.name}</CardTitle>
                  <Badge>{technique.badge}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{technique.description}</p>
                <div className="p-3 bg-muted rounded">
                  <p className="text-xs font-mono">{technique.example}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle>Space vs Time Trade-offs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-sm mb-2">Optimize for Time</h4>
              <ul className="text-sm space-y-1">
                <li>• Use hash tables for O(1) lookup</li>
                <li>• Precompute and store results (memoization)</li>
                <li>• Trade space for speed</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-2">Optimize for Space</h4>
              <ul className="text-sm space-y-1">
                <li>• Use in-place algorithms</li>
                <li>• Avoid temporary data structures</li>
                <li>• Process data stream-style</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
