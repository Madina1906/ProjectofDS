'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { line, circle, text } from 'react-native-svg'; // Declare JSX variables

interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function BinaryTreeVisualizer() {
  const [tree, setTree] = useState<TreeNode | null>(null);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');

  const insert = () => {
    const value = parseInt(input);
    if (isNaN(value)) {
      setMessage('Please enter a valid number');
      return;
    }

    const insertNode = (node: TreeNode | null, val: number): TreeNode => {
      if (node === null) {
        return { value: val, left: null, right: null };
      }

      if (val < node.value) {
        node.left = insertNode(node.left, val);
      } else {
        node.right = insertNode(node.right, val);
      }

      return node;
    };

    setTree(insertNode(tree, value));
    setInput('');
    setMessage(`Value ${value} inserted`);
  };

  const clear = () => {
    setTree(null);
    setMessage('Tree cleared');
  };

  const renderNode = (node: TreeNode | null, x: number, y: number, offset: number): JSX.Element[] => {
    if (!node) return [];

    const elements: JSX.Element[] = [];
    const radius = 25;

    // Draw lines to children
    if (node.left) {
      const leftX = x - offset;
      const leftY = y + 80;
      elements.push(
        <line
          key={`line-left-${x}-${y}`}
          x1={x}
          y1={y}
          x2={leftX}
          y2={leftY}
          stroke="#cbd5e1"
          strokeWidth="2"
        />
      );
    }

    if (node.right) {
      const rightX = x + offset;
      const rightY = y + 80;
      elements.push(
        <line
          key={`line-right-${x}-${y}`}
          x1={x}
          y1={y}
          x2={rightX}
          y2={rightY}
          stroke="#cbd5e1"
          strokeWidth="2"
        />
      );
    }

    // Draw current node
    elements.push(
      <circle
        key={`circle-${x}-${y}`}
        cx={x}
        cy={y}
        r={radius}
        fill="#3b82f6"
        stroke="#1e40af"
        strokeWidth="2"
      />
    );

    elements.push(
      <text
        key={`text-${x}-${y}`}
        x={x}
        y={y}
        textAnchor="middle"
        dy="0.3em"
        fill="white"
        fontSize="14"
        fontWeight="bold"
      >
        {node.value}
      </text>
    );

    // Render children
    if (node.left) {
      elements.push(
        ...renderNode(node.left, x - offset, y + 80, offset / 2)
      );
    }

    if (node.right) {
      elements.push(
        ...renderNode(node.right, x + offset, y + 80, offset / 2)
      );
    }

    return elements;
  };

  const countNodes = (node: TreeNode | null): number => {
    if (!node) return 0;
    return 1 + countNodes(node.left) + countNodes(node.right);
  };

  const getHeight = (node: TreeNode | null): number => {
    if (!node) return 0;
    return 1 + Math.max(getHeight(node.left), getHeight(node.right));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Binary Search Tree</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Controls */}
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Enter value"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && insert()}
            />
            <Button onClick={insert}>Insert</Button>
            <Button onClick={clear} variant="destructive">
              Clear
            </Button>
          </div>

          {message && <p className="text-sm text-blue-600">{message}</p>}

          {/* Visualization */}
          <div className="bg-slate-100 dark:bg-slate-900 rounded-lg overflow-auto min-h-96">
            {tree === null ? (
              <div className="flex items-center justify-center h-96 text-muted-foreground">
                Empty tree - Add values to start
              </div>
            ) : (
              <svg width="100%" height="500" className="w-full">
                {renderNode(tree, 250, 40, 120)}
              </svg>
            )}
          </div>

          {/* Info */}
          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg space-y-2">
            <p className="font-semibold">Tree Statistics</p>
            <p className="text-sm">Total Nodes: {countNodes(tree)}</p>
            <p className="text-sm">Height: {getHeight(tree)}</p>
            {tree && (
              <>
                <p className="text-sm">Root Value: {tree.value}</p>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
