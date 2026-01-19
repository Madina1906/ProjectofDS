'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GraphVisualizer } from '@/components/graph-visualizer';
import { ChevronLeft } from 'lucide-react';

const algorithmDetails: Record<string, any> = {
  'graph-representation': {
    title: 'Graph Representation',
    description: 'Different ways to represent graphs in memory: adjacency matrix and adjacency list are the most common representations.',
    complexity: { time: 'O(1) or O(V)', space: 'O(V²) or O(V + E)' },
    code: `# Adjacency List
graph = {
    0: [1, 2],
    1: [0, 3],
    2: [0, 3],
    3: [1, 2]
}

# Adjacency Matrix
graph_matrix = [
    [0, 1, 1, 0],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
    [0, 1, 1, 0]
]`,
    useCases: ['Graph storage', 'Memory optimization', 'Edge lookup', 'Graph traversal preparation'],
  },
  'dfs': {
    title: 'Depth First Search',
    description: 'DFS is a graph traversal algorithm that explores as far as possible along each branch before backtracking.',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    code: `def dfs(graph, start):
    visited = set()
    stack = [start]
    
    while stack:
        vertex = stack.pop()
        if vertex not in visited:
            visited.add(vertex)
            print(vertex)
            for neighbor in graph[vertex]:
                if neighbor not in visited:
                    stack.append(neighbor)`,
    useCases: ['Cycle detection', 'Topological sorting', 'Connected components', 'Pathfinding'],
  },
  'bfs': {
    title: 'Breadth First Search',
    description: 'BFS is a graph traversal algorithm that explores all vertices at the present depth level before moving to vertices at the next depth level.',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    code: `from collections import deque

def bfs(graph, start):
    visited = set()
    queue = deque([start])
    visited.add(start)
    
    while queue:
        vertex = queue.popleft()
        print(vertex)
        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)`,
    useCases: ['Shortest path', 'Level order traversal', 'Connected components', 'Bipartiteness check'],
  },
  'topological-sort': {
    title: 'Topological Sort',
    description: 'Topological sorting is used to order vertices of a directed acyclic graph (DAG) in a linear manner such that vertex u appears before v if there is a directed edge from u to v.',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    code: `def topological_sort(graph):
    visited = set()
    stack = []
    
    def dfs(vertex):
        visited.add(vertex)
        for neighbor in graph.get(vertex, []):
            if neighbor not in visited:
                dfs(neighbor)
        stack.append(vertex)
    
    for vertex in graph:
        if vertex not in visited:
            dfs(vertex)
    
    return stack[::-1]`,
    useCases: ['Task scheduling', 'Dependency resolution', 'Build systems', 'Course prerequisites'],
  },
  'kahn': {
    title: 'Kahn\'s Algorithm',
    description: 'Kahn\'s algorithm finds a topological ordering of a directed acyclic graph using the concept of in-degrees.',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    code: `def kahn_algorithm(vertices, edges):
    in_degree = {v: 0 for v in vertices}
    graph = {v: [] for v in vertices}
    
    for u, v in edges:
        graph[u].append(v)
        in_degree[v] += 1
    
    queue = [v for v in vertices if in_degree[v] == 0]
    result = []
    
    while queue:
        vertex = queue.pop(0)
        result.append(vertex)
        for neighbor in graph[vertex]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    return result`,
    useCases: ['Deadlock detection', 'Resource scheduling', 'Build order', 'Curriculum ordering'],
  },
  'dijkstra': {
    title: 'Dijkstra\'s Algorithm',
    description: 'Dijkstra\'s algorithm finds the shortest path between nodes in a weighted graph with non-negative weights.',
    complexity: { time: 'O((V + E) log V)', space: 'O(V)' },
    code: `import heapq

def dijkstra(graph, start):
    distances = {node: float('inf') for node in graph}
    distances[start] = 0
    pq = [(0, start)]
    
    while pq:
        current_dist, current_node = heapq.heappop(pq)
        
        if current_dist > distances[current_node]:
            continue
            
        for neighbor, weight in graph[current_node]:
            distance = current_dist + weight
            
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                heapq.heappush(pq, (distance, neighbor))
    
    return distances`,
    useCases: ['GPS navigation', 'Network routing', 'Social networks', 'Game AI pathfinding'],
  },
  'bellman-ford': {
    title: 'Bellman-Ford Algorithm',
    description: 'Bellman-Ford algorithm finds the shortest path between nodes and can handle negative weights. It can also detect negative cycles.',
    complexity: { time: 'O(V * E)', space: 'O(V)' },
    code: `def bellman_ford(vertices, edges, start):
    distances = {v: float('inf') for v in vertices}
    distances[start] = 0
    
    for _ in range(len(vertices) - 1):
        for u, v, weight in edges:
            if distances[u] != float('inf') and distances[u] + weight < distances[v]:
                distances[v] = distances[u] + weight
    
    for u, v, weight in edges:
        if distances[u] != float('inf') and distances[u] + weight < distances[v]:
            print("Negative cycle detected")
            return None
    
    return distances`,
    useCases: ['Network routing with negative weights', 'Arbitrage detection', 'Currency exchange', 'Flight booking'],
  },
  'astar': {
    title: 'A* Algorithm',
    description: 'A* is a pathfinding algorithm that uses heuristics to find the optimal path more efficiently than Dijkstra\'s algorithm.',
    complexity: { time: 'O(E) with good heuristic', space: 'O(V)' },
    code: `import heapq

def astar(graph, start, goal, heuristic):
    open_set = [(0, start)]
    came_from = {}
    g_score = {node: float('inf') for node in graph}
    g_score[start] = 0
    
    while open_set:
        _, current = heapq.heappop(open_set)
        
        if current == goal:
            return reconstruct_path(came_from, current)
        
        for neighbor, cost in graph[current]:
            tentative_g = g_score[current] + cost
            
            if tentative_g < g_score[neighbor]:
                came_from[neighbor] = current
                g_score[neighbor] = tentative_g
                f_score = g_score[neighbor] + heuristic(neighbor, goal)
                heapq.heappush(open_set, (f_score, neighbor))
    
    return None`,
    useCases: ['Game pathfinding', 'Robot navigation', 'Maze solving', 'Route optimization'],
  },
  'prim': {
    title: 'Prim\'s Algorithm',
    description: 'Prim\'s algorithm finds the minimum spanning tree of a weighted undirected graph by greedily selecting edges.',
    complexity: { time: 'O(E log V)', space: 'O(V)' },
    code: `import heapq

def prims_algorithm(graph, start):
    mst = []
    visited = set([start])
    edges = [(weight, start, neighbor) for neighbor, weight in graph[start]]
    heapq.heapify(edges)
    
    while edges:
        weight, u, v = heapq.heappop(edges)
        
        if v not in visited:
            visited.add(v)
            mst.append((u, v, weight))
            
            for neighbor, w in graph[v]:
                if neighbor not in visited:
                    heapq.heappush(edges, (w, v, neighbor))
    
    return mst`,
    useCases: ['Network design', 'Circuit design', 'Transportation networks', 'Telecommunications'],
  },
  'kruskal': {
    title: 'Kruskal\'s Algorithm',
    description: 'Kruskal\'s algorithm finds the minimum spanning tree by sorting edges and using union-find to avoid cycles.',
    complexity: { time: 'O(E log E)', space: 'O(V)' },
    code: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
    
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]
    
    def union(self, x, y):
        self.parent[self.find(x)] = self.find(y)

def kruskals_algorithm(vertices, edges):
    uf = UnionFind(len(vertices))
    edges.sort(key=lambda x: x[2])
    mst = []
    
    for u, v, weight in edges:
        if uf.find(u) != uf.find(v):
            mst.append((u, v, weight))
            uf.union(u, v)
    
    return mst`,
    useCases: ['Network design', 'Circuit design', 'Clustering', 'Image processing'],
  },
};

export default function AlgorithmPage() {
  const params = useParams();
  const [details, setDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    if (params && params.algorithm) {
      const algorithmId = Array.isArray(params.algorithm) ? params.algorithm[0] : params.algorithm;
      const algorithmDetail = algorithmDetails[algorithmId];
      setDetails(algorithmDetail);
      setIsLoading(false);
    }
  }, [params]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-muted-foreground">Loading algorithm...</p>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/graphs">
          <Button variant="ghost" className="mb-6">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Graphs
          </Button>
        </Link>
        <p className="text-muted-foreground">Algorithm not found. Please select an algorithm from the Graphs page.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/graphs">
        <Button variant="ghost" className="mb-6">
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Graphs
        </Button>
      </Link>

      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">{details.title}</h1>
          <p className="text-lg text-muted-foreground">{details.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Interactive Visualizer</CardTitle>
            </CardHeader>
            <CardContent>
              <GraphVisualizer />
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Complexity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">Time Complexity</p>
                  <p className="font-mono font-bold">{details.complexity.time}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Space Complexity</p>
                  <p className="font-mono font-bold">{details.complexity.space}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Use Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {details.useCases.map((useCase: string) => (
                    <li key={useCase} className="text-sm flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Implementation</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
              <code>{details.code}</code>
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
