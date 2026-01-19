'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function BigOVisualizer() {
  const bigONotations = [
    {
      notation: 'O(1)',
      name: 'Constant',
      description: 'Execution time is constant, independent of input size',
      examples: ['Array indexing', 'Hash table lookup', 'Variable assignment'],
      scalability: 'Excellent',
      operations: 1,
      color: '#10b981',
    },
    {
      notation: 'O(log n)',
      name: 'Logarithmic',
      description: 'Execution time grows logarithmically with input size',
      examples: ['Binary search', 'Balanced tree search'],
      scalability: 'Excellent',
      operations: 3.32,
      color: '#3b82f6',
    },
    {
      notation: 'O(n)',
      name: 'Linear',
      description: 'Execution time grows linearly with input size',
      examples: ['Linear search', 'Array iteration', 'Simple loop'],
      scalability: 'Good',
      operations: 10,
      color: '#f59e0b',
    },
    {
      notation: 'O(n log n)',
      name: 'Linearithmic',
      description: 'Combination of linear and logarithmic growth',
      examples: ['Merge sort', 'Quick sort (average)', 'Heap sort'],
      scalability: 'Good',
      operations: 33.22,
      color: '#8b5cf6',
    },
    {
      notation: 'O(n²)',
      name: 'Quadratic',
      description: 'Execution time grows quadratically',
      examples: ['Bubble sort', 'Selection sort', 'Nested loops'],
      scalability: 'Fair',
      operations: 100,
      color: '#ef4444',
    },
    {
      notation: 'O(2ⁿ)',
      name: 'Exponential',
      description: 'Execution time doubles with each input addition',
      examples: ['Recursive fibonacci', 'Brute force algorithms'],
      scalability: 'Poor',
      operations: 1024,
      color: '#dc2626',
    },
    {
      notation: 'O(n!)',
      name: 'Factorial',
      description: 'Execution time grows factorially',
      examples: ['Generating permutations', 'Brute force TSP'],
      scalability: 'Terrible',
      operations: 3628800,
      color: '#991b1b',
    },
  ];

  const comparisonData = [
    { n: 10, 'O(1)': 1, 'O(log n)': 3.32, 'O(n)': 10, 'O(n log n)': 33.22, 'O(n²)': 100 },
    { n: 100, 'O(1)': 1, 'O(log n)': 6.64, 'O(n)': 100, 'O(n log n)': 664, 'O(n²)': 10000 },
    { n: 1000, 'O(1)': 1, 'O(log n)': 9.97, 'O(n)': 1000, 'O(n log n)': 9970, 'O(n²)': 1000000 },
    { n: 10000, 'O(1)': 1, 'O(log n)': 13.29, 'O(n)': 10000, 'O(n log n)': 132900, 'O(n²)': 100000000 },
  ];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Big O Notation Comparison (n=10)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bigONotations}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="notation" />
              <YAxis scale="log" />
              <Tooltip formatter={(value) => value.toFixed(2)} />
              <Bar dataKey="operations" fill="#3b82f6" name="Operations" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {bigONotations.map((notation) => (
          <Card key={notation.notation} className="border-l-4" style={{ borderLeftColor: notation.color }}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-lg" style={{ color: notation.color }}>
                      {notation.notation}
                    </span>
                    <span className="font-semibold">{notation.name}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{notation.description}</p>
                </div>
                <Badge variant="outline">{notation.scalability}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold mb-2">Examples:</p>
                  <ul className="text-xs space-y-1">
                    {notation.examples.map((example) => (
                      <li key={example} className="flex gap-2">
                        <span>•</span>
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold">Growth Rate:</p>
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${(notation.operations / 3628800) * 100}%`,
                      backgroundColor: notation.color,
                    }}
                  ></div>
                  <p className="text-xs text-muted-foreground">{notation.operations.toFixed(0)} ops (n=10)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle>Practical Performance Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={comparisonData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" scale="log" />
              <YAxis dataKey="n" type="category" />
              <Tooltip />
              <Legend />
              <Bar dataKey="O(1)" fill="#10b981" />
              <Bar dataKey="O(log n)" fill="#3b82f6" />
              <Bar dataKey="O(n)" fill="#f59e0b" />
              <Bar dataKey="O(n log n)" fill="#8b5cf6" />
              <Bar dataKey="O(n²)" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-4">
            Chart uses logarithmic scale to show differences between exponential and polynomial algorithms
          </p>
        </CardContent>
      </Card>

      <Card className="bg-amber-50 border-amber-200">
        <CardHeader>
          <CardTitle className="text-amber-900">Big O Rules</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Drop Constants</h4>
              <p className="text-xs text-muted-foreground">O(2n) → O(n), O(n²/2) → O(n²)</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Drop Non-Dominant Terms</h4>
              <p className="text-xs text-muted-foreground">O(n² + n) → O(n²), O(n + log n) → O(n)</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Different Variables</h4>
              <p className="text-xs text-muted-foreground">O(n + m) for loops over different inputs</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Nested Operations</h4>
              <p className="text-xs text-muted-foreground">Nested loops multiply: O(n * m)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
