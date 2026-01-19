'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StackVisualizer } from '@/components/stack-visualizer';
import { QueueVisualizer } from '@/components/queue-visualizer';
import { LinkedListVisualizer } from '@/components/linked-list-visualizer';
import { BinaryTreeVisualizer } from '@/components/binary-tree-visualizer';
import { HeapVisualizer } from '@/components/heap-visualizer';
import { ArrowRight } from 'lucide-react';

export default function DataStructuresPage() {
  const { t } = useTranslation();
  const [activeStructure, setActiveStructure] = useState('overview');

  const structures = [
    { name: 'Stack', desc: 'LIFO data structure', icon: '📚', id: 'stack' },
    { name: 'Queue', desc: 'FIFO data structure', icon: '🎫', id: 'queue' },
    { name: 'Singly Linked List', desc: 'Linear data structure', icon: '🔗', id: 'sll' },
    { name: 'Doubly Linked List', desc: 'Bidirectional links', icon: '🔀', id: 'dll' },
    { name: 'Circular Linked List', desc: 'Circular reference', icon: '⭕', id: 'cll' },
    { name: 'Binary Tree', desc: 'Two children per node', icon: '🌳', id: 'bt' },
    { name: 'Binary Search Tree', desc: 'Ordered binary tree', icon: '📊', id: 'bst' },
    { name: 'Heap', desc: 'Complete binary tree', icon: '⚙️', id: 'heap' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Tabs value={activeStructure} onValueChange={setActiveStructure} className="w-full">
        <TabsList className="grid w-full grid-cols-5 lg:grid-cols-9 w-max mb-8">
          <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
          <TabsTrigger value="stack" className="text-xs">Stack</TabsTrigger>
          <TabsTrigger value="queue" className="text-xs">Queue</TabsTrigger>
          <TabsTrigger value="sll" className="text-xs">Singly LL</TabsTrigger>
          <TabsTrigger value="dll" className="text-xs">Doubly LL</TabsTrigger>
          <TabsTrigger value="cll" className="text-xs">Circular LL</TabsTrigger>
          <TabsTrigger value="bst" className="text-xs">BST</TabsTrigger>
          <TabsTrigger value="heap" className="text-xs">Heap</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">{t('navbar.dataStructures')}</h1>
              <p className="text-muted-foreground">
                Explore and understand fundamental data structures with interactive visualizations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {structures.map((structure) => (
                <button
                  key={structure.name}
                  onClick={() => setActiveStructure(structure.id)}
                  className="cursor-pointer hover:shadow-lg transition-shadow text-left"
                >
                  <Card className="h-full group hover:border-primary transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="text-3xl">{structure.icon}</div>
                          <CardTitle className="text-lg">{structure.name}</CardTitle>
                        </div>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">{structure.desc}</p>
                      <Badge variant="outline" className="w-fit">View</Badge>
                    </CardContent>
                  </Card>
                </button>
              ))}
            </div>

            {/* Quick Reference */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Quick Reference</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Linear Structures</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="font-semibold text-sm">Stack</p>
                      <p className="text-xs text-muted-foreground">Push: O(1), Pop: O(1)</p>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Queue</p>
                      <p className="text-xs text-muted-foreground">Enqueue: O(1), Dequeue: O(1)</p>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Linked List</p>
                      <p className="text-xs text-muted-foreground">Insert: O(n), Delete: O(n)</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Tree Structures</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="font-semibold text-sm">Binary Tree</p>
                      <p className="text-xs text-muted-foreground">Search: O(log n) avg</p>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Binary Search Tree</p>
                      <p className="text-xs text-muted-foreground">Balanced: O(log n)</p>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Heap</p>
                      <p className="text-xs text-muted-foreground">Insert: O(log n), Delete: O(log n)</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="stack" className="space-y-6 mt-6">
          <StackVisualizer />
        </TabsContent>

        <TabsContent value="queue" className="space-y-6 mt-6">
          <QueueVisualizer />
        </TabsContent>

        <TabsContent value="sll" className="space-y-6 mt-6">
          <LinkedListVisualizer type="singly" />
        </TabsContent>

        <TabsContent value="dll" className="space-y-6 mt-6">
          <LinkedListVisualizer type="doubly" />
        </TabsContent>

        <TabsContent value="cll" className="space-y-6 mt-6">
          <LinkedListVisualizer type="circular" />
        </TabsContent>

        <TabsContent value="bst" className="space-y-6 mt-6">
          <BinaryTreeVisualizer />
        </TabsContent>

        <TabsContent value="heap" className="space-y-6 mt-6">
          <HeapVisualizer />
        </TabsContent>
      </Tabs>
    </div>
  );
}
