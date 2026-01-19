'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraphVisualizer } from '@/components/graph-visualizer';
import { ArrowRight } from 'lucide-react';

export default function GraphsPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');

  const algorithms = [
    { name: 'Graph Representation', desc: 'Adjacency list & matrix', icon: '📐', category: 'Basics', id: 'graph-representation' },
    { name: 'Depth First Search', desc: 'DFS traversal', icon: '🔍', category: 'Traversal', id: 'dfs' },
    { name: 'Breadth First Search', desc: 'BFS traversal', icon: '🌊', category: 'Traversal', id: 'bfs' },
    { name: 'Topological Sort', desc: 'DAG ordering', icon: '🗂️', category: 'Ordering', id: 'topological-sort' },
    { name: 'Kahn\'s Algorithm', desc: 'Topological sorting', icon: '⚡', category: 'Ordering', id: 'kahn' },
    { name: 'Dijkstra\'s Algorithm', desc: 'Shortest path', icon: '📍', category: 'Shortest Path', id: 'dijkstra' },
    { name: 'Bellman-Ford', desc: 'Negative weights', icon: '⚙️', category: 'Shortest Path', id: 'bellman-ford' },
    { name: 'A* Algorithm', desc: 'Heuristic pathfinding', icon: '🎯', category: 'Shortest Path', id: 'astar' },
    { name: 'Prim\'s Algorithm', desc: 'Minimum spanning tree', icon: '🌲', category: 'Spanning Tree', id: 'prim' },
    { name: 'Kruskal\'s Algorithm', desc: 'MST with edges', icon: '🔗', category: 'Spanning Tree', id: 'kruskal' },
  ];

  const categories = ['Basics', 'Traversal', 'Ordering', 'Shortest Path', 'Spanning Tree'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="traversal">Graph Traversal</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">{t('navbar.graphs')}</h1>
              <p className="text-muted-foreground">
                Master graph algorithms and learn how to solve complex graph problems
              </p>
            </div>

            {categories.map((category) => (
              <div key={category} className="space-y-4">
                <h2 className="text-xl font-semibold">{category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {algorithms.filter((algo) => algo.category === category).map((algorithm) => (
                    <Link key={algorithm.name} href={`/graphs/${algorithm.id}`}>
                      <Card className="cursor-pointer hover:shadow-lg transition-shadow group h-full">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <div className="text-3xl">{algorithm.icon}</div>
                              <CardTitle className="text-lg">{algorithm.name}</CardTitle>
                            </div>
                            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-muted-foreground">{algorithm.desc}</p>
                          <Badge variant="outline" className="w-fit">Learn More</Badge>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="traversal" className="space-y-8">
          {/* Content for Graph Traversal tab */}
          <GraphVisualizer />
        </TabsContent>

        {/* Complexity Reference */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Complexity Reference</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Traversal Algorithms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="font-semibold text-sm">DFS / BFS</p>
                  <p className="text-xs text-muted-foreground">Time: O(V + E), Space: O(V)</p>
                </div>
                <div>
                  <p className="font-semibold text-sm">Topological Sort</p>
                  <p className="text-xs text-muted-foreground">Time: O(V + E), Space: O(V)</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Path & Tree Algorithms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="font-semibold text-sm">Dijkstra</p>
                  <p className="text-xs text-muted-foreground">Time: O((V + E) log V), Space: O(V)</p>
                </div>
                <div>
                  <p className="font-semibold text-sm">Prim / Kruskal</p>
                  <p className="text-xs text-muted-foreground">Time: O(E log V), Space: O(V)</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
