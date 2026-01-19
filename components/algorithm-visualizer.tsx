'use client';

import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react';

interface VisualizerProps {
  title: string;
  description: string;
  code: string;
  onVisualize: (array: number[], setComparing: (indices: number[]) => void) => void;
  complexity: {
    time: string;
    space: string;
  };
}

export function AlgorithmVisualizer({
  title,
  description,
  code,
  onVisualize,
  complexity,
}: VisualizerProps) {
  const { t } = useTranslation();
  const [array, setArray] = useState<number[]>([]);
  const [input, setInput] = useState('5,2,8,1,9,3');
  const [isPlaying, setIsPlaying] = useState(false);
  const [comparing, setComparing] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);

  const handleInitialize = () => {
    const arr = input.split(',').map((n) => parseInt(n.trim())).filter((n) => !isNaN(n));
    if (arr.length > 0) {
      setArray(arr);
      setSorted([]);
      setComparing([]);
      setIsPlaying(false);
    }
  };

  const handleStart = useCallback(() => {
    if (array.length === 0) {
      handleInitialize();
      return;
    }
    setIsPlaying(true);
    onVisualize([...array], setComparing);
  }, [array, onVisualize]);

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleReset = () => {
    setArray([]);
    setComparing([]);
    setSorted([]);
    setIsPlaying(false);
  };

  useEffect(() => {
    handleInitialize();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>

      {/* Complexity Info */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-card/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{t('common.timeComplexity')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">{complexity.time}</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{t('common.spaceComplexity')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">{complexity.space}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Explanation & Code */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('common.code')}</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-auto text-xs sm:text-sm font-mono">
                <code>{code}</code>
              </pre>
            </CardContent>
          </Card>
        </div>

        {/* Visualization */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('common.visualization')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium">{t('common.inputArray')}</label>
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="e.g., 5,2,8,1,9"
                    className="text-sm"
                  />
                  <Button onClick={handleInitialize} variant="outline" size="sm">
                    Set
                  </Button>
                </div>
              </div>

              {/* Visualization Area */}
              <div className="bg-muted/50 rounded-lg p-6 min-h-[200px] flex flex-col justify-end">
                <div className="flex items-end justify-center gap-1 h-32">
                  {array.length > 0 ? (
                    array.map((num, idx) => (
                      <div
                        key={idx}
                        className={`flex-1 rounded-t transition-all duration-200 flex items-end justify-center text-xs font-bold text-white ${
                          comparing.includes(idx)
                            ? 'bg-red-500'
                            : sorted.includes(idx)
                              ? 'bg-green-500'
                              : 'bg-primary'
                        }`}
                        style={{
                          height: `${(num / Math.max(...array, 1)) * 100}%`,
                          minHeight: '8px',
                        }}
                      >
                        <span className="hidden sm:inline">{num}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-muted-foreground text-sm">
                      Enter numbers above to start
                    </div>
                  )}
                </div>
              </div>

              {/* Controls */}
              <div className="flex gap-2">
                <Button
                  onClick={handleStart}
                  disabled={isPlaying}
                  className="gap-2"
                  size="sm"
                >
                  <Play className="w-4 h-4" />
                  {t('common.start')}
                </Button>
                <Button
                  onClick={handlePause}
                  disabled={!isPlaying}
                  variant="outline"
                  className="gap-2 bg-transparent"
                  size="sm"
                >
                  <Pause className="w-4 h-4" />
                  {t('common.pause')}
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="gap-2 bg-transparent"
                  size="sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t('common.reset')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
