'use client';

import { useTranslation } from '@/hooks/use-translation';
import { useLanguage } from '@/app/language-context';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';

export function Navbar() {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Title */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">∑</span>
            </div>
            <span className="hidden md:inline font-bold text-lg">
              {t('navbar.title')}
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/">
              <Button variant="ghost" size="sm">
                {t('navbar.home')}
              </Button>
            </Link>
            <Link href="/searching">
              <Button variant="ghost" size="sm">
                {t('navbar.searching')}
              </Button>
            </Link>
            <Link href="/sorting">
              <Button variant="ghost" size="sm">
                {t('navbar.sorting')}
              </Button>
            </Link>
            <Link href="/data-structures">
              <Button variant="ghost" size="sm">
                {t('navbar.dataStructures')}
              </Button>
            </Link>
            <Link href="/graphs">
              <Button variant="ghost" size="sm">
                {t('navbar.graphs')}
              </Button>
            </Link>
            <Link href="/concepts">
              <Button variant="ghost" size="sm">
                {t('navbar.concepts')}
              </Button>
            </Link>
          </div>

          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Globe className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">
                  {language}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => setLanguage('en')}
                className={language === 'en' ? 'bg-accent' : ''}
              >
                English
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setLanguage('uz')}
                className={language === 'uz' ? 'bg-accent' : ''}
              >
                Uzbek (Ўзбек)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
