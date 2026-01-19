'use client';

import { useTranslation } from '@/hooks/use-translation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Zap, Eye, BookOpen } from 'lucide-react';

const categories = [
  {
    id: 'searching',
    icon: '🔍',
    titleKey: 'navbar.searching',
    descriptionKey: 'home.description',
  },
  {
    id: 'sorting',
    icon: '📊',
    titleKey: 'navbar.sorting',
    descriptionKey: 'home.description',
  },
  {
    id: 'data-structures',
    icon: '🏗️',
    titleKey: 'navbar.dataStructures',
    descriptionKey: 'home.description',
  },
  {
    id: 'graphs',
    icon: '🔗',
    titleKey: 'navbar.graphs',
    descriptionKey: 'home.description',
  },
  {
    id: 'concepts',
    icon: '💡',
    titleKey: 'navbar.concepts',
    descriptionKey: 'home.description',
  },
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Interactive Learning
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-bold text-balance">
              {t('home.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              {t('home.description')}
            </p>
          </div>

          <Link href="/searching">
            <Button size="lg" className="gap-2">
              {t('home.getStarted')}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-none bg-card/50">
            <CardHeader>
              <Eye className="w-8 h-8 text-primary mb-4" />
              <CardTitle>Visual Learning</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Watch algorithms and data structures come to life with smooth animations and visual representations.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-none bg-card/50">
            <CardHeader>
              <BookOpen className="w-8 h-8 text-primary mb-4" />
              <CardTitle>Learn Step by Step</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Control the pace of execution with step-by-step playback, pause, and reset controls.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-none bg-card/50">
            <CardHeader>
              <Zap className="w-8 h-8 text-primary mb-4" />
              <CardTitle>Interactive Input</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Test algorithms with custom input data and see how they handle different scenarios.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">Explore Topics</h2>
            <p className="text-muted-foreground">
              Choose a category to start learning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link key={category.id} href={`/${category.id}`}>
                <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="text-3xl mb-2">{category.icon}</div>
                    <CardTitle>{t(category.titleKey)}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" size="sm" className="gap-2">
                      Explore
                      <ArrowRight className="w-3 h-3" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
