'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StackVisualizer } from '@/components/stack-visualizer';
import { QueueVisualizer } from '@/components/queue-visualizer';
import { LinkedListVisualizer } from '@/components/linked-list-visualizer';
import { BinaryTreeVisualizer } from '@/components/binary-tree-visualizer';
import { HeapVisualizer } from '@/components/heap-visualizer';
import { ChevronLeft } from 'lucide-react';

const structureDetails: Record<string, any> = {
  'stack': {
    title: 'Stack',
    description: 'A stack is a Last-In-First-Out (LIFO) data structure where elements are added and removed from the same end called the top.',
    complexity: { push: 'O(1)', pop: 'O(1)', peek: 'O(1)', space: 'O(n)' },
    code: `class Stack:
    def __init__(self):
        self.items = []
    
    def push(self, item):
        self.items.append(item)
    
    def pop(self):
        if not self.is_empty():
            return self.items.pop()
    
    def peek(self):
        if not self.is_empty():
            return self.items[-1]
    
    def is_empty(self):
        return len(self.items) == 0`,
    useCases: ['Undo/Redo functionality', 'Expression evaluation', 'Backtracking', 'Function call stack'],
    visualizer: StackVisualizer,
  },
  'queue': {
    title: 'Queue',
    description: 'A queue is a First-In-First-Out (FIFO) data structure where elements are added at the rear and removed from the front.',
    complexity: { enqueue: 'O(1)', dequeue: 'O(1)', peek: 'O(1)', space: 'O(n)' },
    code: `from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()
    
    def enqueue(self, item):
        self.items.append(item)
    
    def dequeue(self):
        if not self.is_empty():
            return self.items.popleft()
    
    def peek(self):
        if not self.is_empty():
            return self.items[0]
    
    def is_empty(self):
        return len(self.items) == 0`,
    useCases: ['BFS traversal', 'Task scheduling', 'Print queue', 'Load balancing'],
    visualizer: QueueVisualizer,
  },
  'sll': {
    title: 'Singly Linked List',
    description: 'A singly linked list is a linear data structure where each element (node) points to the next node in the sequence.',
    complexity: { insert: 'O(n)', delete: 'O(n)', search: 'O(n)', space: 'O(n)' },
    code: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class SinglyLinkedList:
    def __init__(self):
        self.head = None
    
    def insert(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
        else:
            current = self.head
            while current.next:
                current = current.next
            current.next = new_node
    
    def delete(self, data):
        if not self.head:
            return
        if self.head.data == data:
            self.head = self.head.next
        else:
            current = self.head
            while current.next:
                if current.next.data == data:
                    current.next = current.next.next
                    return
                current = current.next`,
    useCases: ['Memory-efficient linear storage', 'Sparse matrices', 'Polynomial representation', 'Adjacency lists'],
    visualizer: LinkedListVisualizer,
  },
  'dll': {
    title: 'Doubly Linked List',
    description: 'A doubly linked list is a linear data structure where each node has pointers to both the next and previous nodes.',
    complexity: { insert: 'O(n)', delete: 'O(n)', search: 'O(n)', space: 'O(n)' },
    code: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
        self.prev = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None
    
    def insert(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
        else:
            current = self.head
            while current.next:
                current = current.next
            current.next = new_node
            new_node.prev = current`,
    useCases: ['Music player playlist', 'Browser history', 'Deque implementation', 'LRU cache'],
    visualizer: LinkedListVisualizer,
  },
  'cll': {
    title: 'Circular Linked List',
    description: 'A circular linked list is a linked list where the last node points back to the first node, forming a circle.',
    complexity: { insert: 'O(n)', delete: 'O(n)', search: 'O(n)', space: 'O(n)' },
    code: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class CircularLinkedList:
    def __init__(self):
        self.head = None
    
    def insert(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            new_node.next = self.head
        else:
            current = self.head
            while current.next != self.head:
                current = current.next
            current.next = new_node
            new_node.next = self.head`,
    useCases: ['Round-robin scheduling', 'Circular queues', 'Game loops', 'Josephus problem'],
    visualizer: LinkedListVisualizer,
  },
  'bst': {
    title: 'Binary Search Tree',
    description: 'A BST is a binary tree where the left subtree contains values less than the node and the right subtree contains greater values.',
    complexity: { insert: 'O(log n) avg', delete: 'O(log n) avg', search: 'O(log n) avg', space: 'O(n)' },
    code: `class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

class BinarySearchTree:
    def __init__(self):
        self.root = None
    
    def insert(self, data):
        if not self.root:
            self.root = Node(data)
        else:
            self._insert_recursive(self.root, data)
    
    def _insert_recursive(self, node, data):
        if data < node.data:
            if node.left is None:
                node.left = Node(data)
            else:
                self._insert_recursive(node.left, data)
        else:
            if node.right is None:
                node.right = Node(data)
            else:
                self._insert_recursive(node.right, data)`,
    useCases: ['Efficient searching', 'Database indexing', 'Expression trees', 'Auto-complete systems'],
    visualizer: BinaryTreeVisualizer,
  },
  'heap': {
    title: 'Heap',
    description: 'A heap is a complete binary tree where each parent node is either greater (max heap) or smaller (min heap) than its children.',
    complexity: { insert: 'O(log n)', delete: 'O(log n)', peek: 'O(1)', space: 'O(n)' },
    code: `class MinHeap:
    def __init__(self):
        self.heap = []
    
    def insert(self, val):
        self.heap.append(val)
        self._bubble_up(len(self.heap) - 1)
    
    def _bubble_up(self, idx):
        while idx > 0:
            parent_idx = (idx - 1) // 2
            if self.heap[idx] < self.heap[parent_idx]:
                self.heap[idx], self.heap[parent_idx] = self.heap[parent_idx], self.heap[idx]
                idx = parent_idx
            else:
                break
    
    def delete_min(self):
        if not self.heap:
            return None
        self.heap[0] = self.heap.pop()
        self._bubble_down(0)
        return self.heap[0]`,
    useCases: ['Priority queues', 'Heap sort', 'Dijkstra\'s algorithm', 'Huffman coding'],
    visualizer: HeapVisualizer,
  },
};

export default function StructurePage() {
  const params = useParams();
  const structureId = params.structure as string;
  const details = structureDetails[structureId];

  if (!details) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-muted-foreground">Data structure not found</p>
      </div>
    );
  }

  const Visualizer = details.visualizer;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/data-structures">
        <Button variant="ghost" className="mb-6">
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Data Structures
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
              {structureId === 'sll' && <LinkedListVisualizer type="singly" />}
              {structureId === 'dll' && <LinkedListVisualizer type="doubly" />}
              {structureId === 'cll' && <LinkedListVisualizer type="circular" />}
              {structureId === 'stack' && <StackVisualizer />}
              {structureId === 'queue' && <QueueVisualizer />}
              {structureId === 'bst' && <BinaryTreeVisualizer />}
              {structureId === 'heap' && <HeapVisualizer />}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Operations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                          {Object.entries(details.complexity as Record<string, string>).map(([op, complexity]) => (
            <div key={op}>
              <p className="text-xs text-muted-foreground capitalize">{op}</p>
              <p className="font-mono font-bold">{complexity}</p>
            </div>
          ))}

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
