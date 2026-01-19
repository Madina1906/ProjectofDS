'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ComplexityData {
  n: number;
  constant: number;
  logarithmic: number;
  linear: number;
  linearithmic: number;
  quadratic: number;
  exponential: number;
}

export function ComplexityVisualizer() {
  const [maxN, setMaxN] = useState(20);

  const generateData = (): ComplexityData[] => {
    const data: ComplexityData[] = [];
    for (let n = 1; n <= maxN; n++) {
      data.push({
        n,
        constant: 1,
        logarithmic: Math.log2(n),
        linear: n,
        linearithmic: n * Math.log2(n),
        quadratic: n * n,
        exponential: Math.min(Math.pow(2, n), 10000),
      });
    }
    return data;
  };

  const data = generateData();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Time Complexity Comparison</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="text-sm font-medium">Input Size (n): {maxN}</label>
            <input
              type="range"
              min="1"
              max="100"
              value={maxN}
              onChange={(e) => setMaxN(parseInt(e.target.value))}
              className="w-full mt-2"
            />
          </div>

          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="n" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="constant" stroke="#10b981" name="O(1) - Constant" strokeWidth={2} />
              <Line type="monotone" dataKey="logarithmic" stroke="#3b82f6" name="O(log n) - Logarithmic" strokeWidth={2} />
              <Line type="monotone" dataKey="linear" stroke="#f59e0b" name="O(n) - Linear" strokeWidth={2} />
              <Line type="monotone" dataKey="linearithmic" stroke="#8b5cf6" name="O(n log n) - Linearithmic" strokeWidth={2} />
              <Line type="monotone" dataKey="quadratic" stroke="#ef4444" name="O(n²) - Quadratic" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-muted">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Best Complexities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm">O(1): Hash table lookup</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm">O(log n): Binary search</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Worst Complexities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-sm">O(n): Linear search</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm">O(n²): Bubble sort</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
