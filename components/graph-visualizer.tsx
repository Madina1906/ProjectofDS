'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface GraphNode {
  id: number;
  x: number;
  y: number;
}

interface Edge {
  from: number;
  to: number;
}

export function GraphVisualizer() {
  const [nodes, setNodes] = useState<GraphNode[]>([
    { id: 0, x: 150, y: 100 },
    { id: 1, x: 300, y: 100 },
    { id: 2, x: 450, y: 100 },
    { id: 3, x: 100, y: 250 },
    { id: 4, x: 300, y: 250 },
    { id: 5, x: 500, y: 250 },
  ]);

  const [edges] = useState<Edge[]>([
    { from: 0, to: 1 },
    { from: 0, to: 3 },
    { from: 1, to: 2 },
    { from: 1, to: 4 },
    { from: 2, to: 5 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
  ]);

  const [visited, setVisited] = useState<number[]>([]);
  const [traversalOrder, setTraversalOrder] = useState<number[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const dfs = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setVisited([]);
    setTraversalOrder([]);

    const adjacencyList: Record<number, number[]> = {};
    nodes.forEach((node) => {
      adjacencyList[node.id] = [];
    });

    edges.forEach((edge) => {
      adjacencyList[edge.from].push(edge.to);
    });

    const visited: number[] = [];
    const order: number[] = [];

    const dfsHelper = async (nodeId: number) => {
      visited.push(nodeId);
      order.push(nodeId);
      setVisited([...visited]);
      setTraversalOrder([...order]);
      await new Promise((resolve) => setTimeout(resolve, 600));

      for (const neighbor of adjacencyList[nodeId]) {
        if (!visited.includes(neighbor)) {
          await dfsHelper(neighbor);
        }
      }
    };

    await dfsHelper(0);
    setIsAnimating(false);
  };

  const bfs = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setVisited([]);
    setTraversalOrder([]);

    const adjacencyList: Record<number, number[]> = {};
    nodes.forEach((node) => {
      adjacencyList[node.id] = [];
    });

    edges.forEach((edge) => {
      adjacencyList[edge.from].push(edge.to);
    });

    const visited: number[] = [0];
    const queue: number[] = [0];
    const order: number[] = [];

    while (queue.length > 0) {
      const nodeId = queue.shift()!;
      order.push(nodeId);
      setVisited([...visited]);
      setTraversalOrder([...order]);
      await new Promise((resolve) => setTimeout(resolve, 600));

      for (const neighbor of adjacencyList[nodeId]) {
        if (!visited.includes(neighbor)) {
          visited.push(neighbor);
          queue.push(neighbor);
        }
      }
    }

    setIsAnimating(false);
  };

  const reset = () => {
    setVisited([]);
    setTraversalOrder([]);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Graph Traversal Visualization</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs defaultValue="dfs" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="dfs">Depth First Search (DFS)</TabsTrigger>
              <TabsTrigger value="bfs">Breadth First Search (BFS)</TabsTrigger>
            </TabsList>

            <TabsContent value="dfs" className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">
                DFS explores as far as possible along each branch before backtracking.
              </p>
              <div className="flex gap-2">
                <Button onClick={dfs} disabled={isAnimating}>
                  Start DFS
                </Button>
                <Button onClick={reset} variant="outline">
                  Reset
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="bfs" className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">
                BFS explores all neighbors of a node before moving to the next level.
              </p>
              <div className="flex gap-2">
                <Button onClick={bfs} disabled={isAnimating}>
                  Start BFS
                </Button>
                <Button onClick={reset} variant="outline">
                  Reset
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          {/* Graph Visualization */}
          <div className="bg-slate-100 dark:bg-slate-900 rounded-lg overflow-auto">
            <svg width="600" height="350" className="w-full">
              {/* Draw edges */}
              {edges.map((edge, idx) => {
                const fromNode = nodes.find((n) => n.id === edge.from)!;
                const toNode = nodes.find((n) => n.id === edge.to)!;
                return (
                  <line
                    key={idx}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="#cbd5e1"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Draw nodes */}
              {nodes.map((node) => {
                const nodeIndex = traversalOrder.indexOf(node.id);
                const isVisited = visited.includes(node.id);
                const color = isVisited ? '#3b82f6' : '#e2e8f0';
                const textColor = isVisited ? 'white' : '#1e293b';

                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="30"
                      fill={color}
                      stroke="#1e40af"
                      strokeWidth="2"
                    />
                    <text
                      x={node.x}
                      y={node.y}
                      textAnchor="middle"
                      dy="0.3em"
                      fill={textColor}
                      fontSize="16"
                      fontWeight="bold"
                    >
                      {node.id}
                    </text>
                    {nodeIndex >= 0 && (
                      <text
                        x={node.x}
                        y={node.y + 50}
                        textAnchor="middle"
                        fill="#3b82f6"
                        fontSize="12"
                        fontWeight="bold"
                      >
                        Step {nodeIndex + 1}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Info */}
          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg space-y-2">
            <p className="font-semibold">Traversal Information</p>
            <p className="text-sm">Nodes visited: {visited.length}</p>
            <p className="text-sm">
              Visit order:{' '}
              {traversalOrder.length > 0 ? traversalOrder.join(' → ') : 'Not started'}
            </p>
            <p className="text-sm">
              Time Complexity: O(V + E) where V = vertices, E = edges
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
