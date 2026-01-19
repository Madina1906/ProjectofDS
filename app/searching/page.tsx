'use client';

import { useTranslation } from '@/hooks/use-translation';
import { SearchVisualizer } from '@/components/search-visualizer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Suspense } from 'react';
import Loading from './loading';

export default function SearchingPage() {
  const { t } = useTranslation();

  const linearSearch = async (array: number[], target: number, setComparing: (indices: number[]) => void, setFound: (index: number) => void) => {
    for (let i = 0; i < array.length; i++) {
      setComparing([i]);
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (array[i] === target) {
        setFound(i);
        setComparing([]);
        return;
      }
    }
    setComparing([]);
  };

  const binarySearch = async (array: number[], target: number, setComparing: (indices: number[]) => void, setFound: (index: number) => void) => {
    const sorted = [...array].sort((a, b) => a - b);
    let left = 0;
    let right = sorted.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      setComparing([mid]);
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (sorted[mid] === target) {
        const actualIndex = array.indexOf(target);
        setFound(actualIndex);
        setComparing([]);
        return;
      } else if (sorted[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    setComparing([]);
  };

  const jumpSearch = async (array: number[], target: number, setComparing: (indices: number[]) => void, setFound: (index: number) => void) => {
    const sorted = [...array].sort((a, b) => a - b);
    const n = sorted.length;
    let step = Math.floor(Math.sqrt(n));
    let prev = 0;

    while (sorted[Math.min(step, n) - 1] < target) {
      setComparing([Math.min(step, n) - 1]);
      await new Promise((resolve) => setTimeout(resolve, 300));
      prev = step;
      step += Math.floor(Math.sqrt(n));
      if (prev >= n) {
        setComparing([]);
        return;
      }
    }

    while (sorted[prev] < target) {
      setComparing([prev]);
      await new Promise((resolve) => setTimeout(resolve, 300));
      prev += 1;
      if (prev === Math.min(step, n)) {
        setComparing([]);
        return;
      }
    }

    if (sorted[prev] === target) {
      const actualIndex = array.indexOf(target);
      setFound(actualIndex);
    }
    setComparing([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Suspense fallback={<Loading />}>
        <Tabs defaultValue="linear" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="linear">{t('algorithms.linearSearch.title')}</TabsTrigger>
            <TabsTrigger value="binary">{t('algorithms.binarySearch.title')}</TabsTrigger>
            <TabsTrigger value="jump">{t('algorithms.jumpSearch.title')}</TabsTrigger>
          </TabsList>

          <TabsContent value="linear" className="space-y-6 mt-6">
            <SearchVisualizer
              title={t('algorithms.linearSearch.title')}
              description={t('algorithms.linearSearch.description')}
              code={t('algorithms.linearSearch.code')}
              complexity={{ time: 'O(n)', space: 'O(1)' }}
              onSearch={linearSearch}
            />
          </TabsContent>

          <TabsContent value="binary" className="space-y-6 mt-6">
            <SearchVisualizer
              title={t('algorithms.binarySearch.title')}
              description={t('algorithms.binarySearch.description')}
              code={t('algorithms.binarySearch.code')}
              complexity={{ time: 'O(log n)', space: 'O(1)' }}
              onSearch={binarySearch}
            />
          </TabsContent>

          <TabsContent value="jump" className="space-y-6 mt-6">
            <SearchVisualizer
              title={t('algorithms.jumpSearch.title')}
              description={t('algorithms.jumpSearch.description')}
              code={t('algorithms.jumpSearch.code')}
              complexity={{ time: 'O(√n)', space: 'O(1)' }}
              onSearch={jumpSearch}
            />
          </TabsContent>
        </Tabs>
      </Suspense>
    </div>
  );
}
