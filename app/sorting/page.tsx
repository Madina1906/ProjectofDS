'use client';

import { useTranslation } from '@/hooks/use-translation';
import { AlgorithmVisualizer } from '@/components/algorithm-visualizer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function SortingPage() {
  const { t } = useTranslation();

  const bubbleSort = async (array: number[], setComparing: (indices: number[]) => void) => {
    const arr = [...array];
    const n = arr.length;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparing([j, j + 1]);
        await new Promise((resolve) => setTimeout(resolve, 300));
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
    setComparing([]);
  };

  const selectionSort = async (array: number[], setComparing: (indices: number[]) => void) => {
    const arr = [...array];
    const n = arr.length;
    for (let i = 0; i < n; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        setComparing([i, j]);
        await new Promise((resolve) => setTimeout(resolve, 300));
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    setComparing([]);
  };

  const insertionSort = async (array: number[], setComparing: (indices: number[]) => void) => {
    const arr = [...array];
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > key) {
        setComparing([j, j + 1]);
        await new Promise((resolve) => setTimeout(resolve, 300));
        arr[j + 1] = arr[j];
        j--;
      }
      arr[j + 1] = key;
    }
    setComparing([]);
  };

  const mergeSort = async (array: number[], setComparing: (indices: number[]) => void) => {
    const arr = [...array];

    const merge = async (left: number, mid: number, right: number) => {
      const leftArr = arr.slice(left, mid + 1);
      const rightArr = arr.slice(mid + 1, right + 1);
      let i = 0, j = 0, k = left;

      while (i < leftArr.length && j < rightArr.length) {
        setComparing([left + i, mid + 1 + j]);
        await new Promise((resolve) => setTimeout(resolve, 300));
        if (leftArr[i] <= rightArr[j]) {
          arr[k++] = leftArr[i++];
        } else {
          arr[k++] = rightArr[j++];
        }
      }
      while (i < leftArr.length) arr[k++] = leftArr[i++];
      while (j < rightArr.length) arr[k++] = rightArr[j++];
    };

    const mergeSort = async (left: number, right: number) => {
      if (left < right) {
        const mid = Math.floor((left + right) / 2);
        await mergeSort(left, mid);
        await mergeSort(mid + 1, right);
        await merge(left, mid, right);
      }
    };

    await mergeSort(0, arr.length - 1);
    setComparing([]);
  };

  const quickSort = async (array: number[], setComparing: (indices: number[]) => void) => {
    const arr = [...array];

    const partition = async (low: number, high: number): Promise<number> => {
      const pivot = arr[high];
      let i = low - 1;
      for (let j = low; j < high; j++) {
        setComparing([j, high]);
        await new Promise((resolve) => setTimeout(resolve, 300));
        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
      }
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      return i + 1;
    };

    const quickSortHelper = async (low: number, high: number): Promise<void> => {
      if (low < high) {
        const pi = await partition(low, high);
        await quickSortHelper(low, pi - 1);
        await quickSortHelper(pi + 1, high);
      }
    };

    await quickSortHelper(0, arr.length - 1);
    setComparing([]);
  };

  const heapSort = async (array: number[], setComparing: (indices: number[]) => void) => {
    const arr = [...array];

    const heapify = async (n: number, i: number) => {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n && arr[left] > arr[largest]) {
        largest = left;
      }
      if (right < n && arr[right] > arr[largest]) {
        largest = right;
      }

      if (largest !== i) {
        setComparing([i, largest]);
        await new Promise((resolve) => setTimeout(resolve, 300));
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        await heapify(n, largest);
      }
    };

    const n = arr.length;
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      await heapify(n, i);
    }

    for (let i = n - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      await heapify(i, 0);
    }
    setComparing([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Tabs defaultValue="bubble" className="w-full">
        <ScrollArea className="w-full">
          <TabsList className="grid w-full grid-cols-6 w-max">
            <TabsTrigger value="bubble">{t('algorithms.bubbleSort.title')}</TabsTrigger>
            <TabsTrigger value="selection">{t('algorithms.selectionSort.title')}</TabsTrigger>
            <TabsTrigger value="insertion">{t('algorithms.insertionSort.title')}</TabsTrigger>
            <TabsTrigger value="merge">{t('algorithms.mergeSort.title')}</TabsTrigger>
            <TabsTrigger value="quick">{t('algorithms.quickSort.title')}</TabsTrigger>
            <TabsTrigger value="heap">{t('algorithms.heapSort.title')}</TabsTrigger>
          </TabsList>
        </ScrollArea>

        <TabsContent value="bubble" className="space-y-6 mt-6">
          <AlgorithmVisualizer
            title={t('algorithms.bubbleSort.title')}
            description={t('algorithms.bubbleSort.description')}
            code={t('algorithms.bubbleSort.code')}
            complexity={{ time: 'O(n²)', space: 'O(1)' }}
            onVisualize={bubbleSort}
          />
        </TabsContent>

        <TabsContent value="selection" className="space-y-6 mt-6">
          <AlgorithmVisualizer
            title={t('algorithms.selectionSort.title')}
            description={t('algorithms.selectionSort.description')}
            code={t('algorithms.selectionSort.code')}
            complexity={{ time: 'O(n²)', space: 'O(1)' }}
            onVisualize={selectionSort}
          />
        </TabsContent>

        <TabsContent value="insertion" className="space-y-6 mt-6">
          <AlgorithmVisualizer
            title={t('algorithms.insertionSort.title')}
            description={t('algorithms.insertionSort.description')}
            code={t('algorithms.insertionSort.code')}
            complexity={{ time: 'O(n²)', space: 'O(1)' }}
            onVisualize={insertionSort}
          />
        </TabsContent>

        <TabsContent value="merge" className="space-y-6 mt-6">
          <AlgorithmVisualizer
            title={t('algorithms.mergeSort.title')}
            description={t('algorithms.mergeSort.description')}
            code={t('algorithms.mergeSort.code')}
            complexity={{ time: 'O(n log n)', space: 'O(n)' }}
            onVisualize={mergeSort}
          />
        </TabsContent>

        <TabsContent value="quick" className="space-y-6 mt-6">
          <AlgorithmVisualizer
            title={t('algorithms.quickSort.title')}
            description={t('algorithms.quickSort.description')}
            code={t('algorithms.quickSort.code')}
            complexity={{ time: 'O(n log n)', space: 'O(log n)' }}
            onVisualize={quickSort}
          />
        </TabsContent>

        <TabsContent value="heap" className="space-y-6 mt-6">
          <AlgorithmVisualizer
            title={t('algorithms.heapSort.title')}
            description={t('algorithms.heapSort.description')}
            code={t('algorithms.heapSort.code')}
            complexity={{ time: 'O(n log n)', space: 'O(1)' }}
            onVisualize={heapSort}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
