'use client';

import { Moon, Sun, Monitor, Check } from 'lucide-react';
import { useTheme } from '@/lib/hooks/useTheme';
import { useI18n } from '@/lib/i18n/I18nContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();

  const themeOptions = [
    {
      value: 'light' as const,
      label: t('theme.light'),
      icon: Sun,
      description: t('theme.lightDescription'),
    },
    {
      value: 'dark' as const,
      label: t('theme.dark'),
      icon: Moon,
      description: t('theme.darkDescription'),
    },
    {
      value: 'system' as const,
      label: t('theme.system'),
      icon: Monitor,
      description: t('theme.systemDescription'),
    },
  ];

  const currentTheme = themeOptions.find((option) => option.value === theme) ?? themeOptions[2];
  const CurrentIcon = currentTheme.icon;

  const shortcutTemplate = t('theme.shortcutHint', { shortcut: '__SHORTCUT__' });
  const [hintPrefix, hintSuffix] = shortcutTemplate.split('__SHORTCUT__');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 cursor-pointer"
          aria-label={t('theme.toggleLabel')}
          title={`${t('theme.currentTheme', { theme: currentTheme.label })} (⌘⇧T)`}
        >
          <CurrentIcon className="h-4 w-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-56 rounded-lg p-1 bg-popover text-popover-foreground border-border shadow-md"
      >
        {themeOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = theme === option.value;
          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => setTheme(option.value)}
              className={cn(
                'cursor-pointer rounded-md px-2.5 py-2 gap-2.5 transition-colors duration-150',
                isSelected && 'bg-muted text-foreground'
              )}
            >
              <span
                className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-md border',
                  isSelected
                    ? 'border-primary/30 bg-primary/10 text-primary'
                    : 'border-border bg-muted/50 text-muted-foreground'
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-medium block text-sm leading-tight">{option.label}</span>
                <p className="text-xs text-muted-foreground mt-0.5 leading-tight truncate">
                  {option.description}
                </p>
              </div>
              {isSelected && (
                <Check className="ml-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator className="my-1" />
        <div className="px-2.5 py-1 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            {hintPrefix}
            <kbd className="mx-0.5 inline-flex items-center rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground border border-border">
              ⌘⇧T
            </kbd>
            {hintSuffix}
          </span>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
