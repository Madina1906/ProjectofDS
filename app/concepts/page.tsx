'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RecursionVisualizer } from '@/components/recursion-visualizer';
import { ComplexityVisualizer } from '@/components/complexity-visualizer';
import { SpaceComplexityVisualizer } from '@/components/space-complexity-visualizer';
import { BigOVisualizer } from '@/components/big-o-visualizer';
import { ArrowRight } from 'lucide-react';

export default function ConceptsPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');

  const conceptRoutes: Record<string, string> = {
    'Recursion': '/concepts/recursion',
    'Time Complexity': '/concepts/time-complexity',
    'Space Complexity': '/concepts/space-complexity',
    'Big O Analysis': '/concepts/big-o-analysis',
  };

  const concepts = [
    {
      name: 'Recursion',
      desc: 'Function calling itself with base case',
      icon: '🔄',
      topics: ['Base Case', 'Recursive Case', 'Call Stack', 'Stack Overflow']
    },
    {
      name: 'Time Complexity',
      desc: 'Analyze algorithm efficiency over input size',
      icon: '⏱️',
      topics: ['Big O Notation', 'Worst Case', 'Average Case', 'Best Case']
    },
    {
      name: 'Space Complexity',
      desc: 'Measure memory usage of algorithms',
      icon: '💾',
      topics: ['Auxiliary Space', 'In-place', 'Memory Trade-offs']
    },
    {
      name: 'Big O Analysis',
      desc: 'Asymptotic analysis of algorithms',
      icon: '📈',
      topics: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)']
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="recursion">Recursion</TabsTrigger>
          <TabsTrigger value="time">Time Complexity</TabsTrigger>
          <TabsTrigger value="space">Space Complexity</TabsTrigger>
          <TabsTrigger value="bigo">Big O Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Core Concepts</h1>
              <p className="text-muted-foreground">
                Understand fundamental concepts that underpin all algorithms and data structures
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {concepts.map((concept) => (
                <Link
                  key={concept.name}
                  href={conceptRoutes[concept.name] || '#'}
                >
                  <Card className="h-full group hover:shadow-lg hover:border-primary transition-all cursor-pointer">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-3">
                          <div className="text-3xl">{concept.icon}</div>
                          <CardTitle className="text-lg">{concept.name}</CardTitle>
                        </div>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">{concept.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {concept.topics.map((topic) => (
                          <Badge key={topic} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Big O Cheat Sheet */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Big O Complexity Cheat Sheet</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Notation</th>
                      <th className="text-left py-3 px-4 font-semibold">Name</th>
                      <th className="text-left py-3 px-4 font-semibold">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { notation: 'O(1)', name: 'Constant', example: 'Accessing array element by index' },
                      { notation: 'O(log n)', name: 'Logarithmic', example: 'Binary search' },
                      { notation: 'O(n)', name: 'Linear', example: 'Linear search, array iteration' },
                      { notation: 'O(n log n)', name: 'Linearithmic', example: 'Merge sort, quick sort' },
                      { notation: 'O(n²)', name: 'Quadratic', example: 'Bubble sort, nested loops' },
                      { notation: 'O(2ⁿ)', name: 'Exponential', example: 'Recursive fibonacci' },
                      { notation: 'O(n!)', name: 'Factorial', example: 'Generating permutations' },
                    ].map((row) => (
                      <tr key={row.notation} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-mono font-semibold text-primary">{row.notation}</td>
                        <td className="py-3 px-4">{row.name}</td>
                        <td className="py-3 px-4 text-muted-foreground">{row.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recursion vs Iteration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">When to use Recursion</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Tree and graph traversals</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Divide and conquer algorithms</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Backtracking problems</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Dynamic programming</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">When to use Iteration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Simple loops through data</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Performance critical code</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Limited stack size</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Simple sequential processing</span>
                    </li>
                  </ul>
            </CardContent>
          </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="recursion" className="space-y-6 mt-6">
          <RecursionVisualizer />
        </TabsContent>

        <TabsContent value="time" className="space-y-6 mt-6">
          <ComplexityVisualizer />
        </TabsContent>

        <TabsContent value="space" className="space-y-6 mt-6">
          <SpaceComplexityVisualizer />
        </TabsContent>

        <TabsContent value="bigo" className="space-y-6 mt-6">
          <BigOVisualizer />
        </TabsContent>
      </Tabs>
    </div>
  );
}
