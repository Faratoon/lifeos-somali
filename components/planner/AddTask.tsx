'use client';

import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useI18n } from '@/lib/i18n/provider';
import {
  CATEGORIES,
  PRIORITIES,
  type Category,
  type NewTaskInput,
  type Priority,
} from '@/lib/types';

interface AddTaskProps {
  onAdd: (input: NewTaskInput) => void;
}

/**
 * Foomka lagu daro hawl cusub.
 * - Enter = ku dar (degdeg)
 * - Priority/category/time = ikhtiyaar
 */
export function AddTask({ onAdd }: AddTaskProps) {
  const { t } = useI18n();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('other');
  const [timeBlock, setTimeBlock] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError(t.planner.errorTitleRequired);
      inputRef.current?.focus();
      return;
    }
    if (trimmed.length > 140) {
      setError(t.planner.errorTitleTooLong);
      return;
    }

    onAdd({
      title: trimmed,
      priority,
      category,
      timeBlock: timeBlock || undefined,
    });

    setTitle('');
    setTimeBlock('');
    setError('');
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
      <div className="flex items-center gap-2">
        <Input
          id="new-task-input"
          ref={inputRef}
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (error) setError('');
          }}
          placeholder={t.planner.addPlaceholder}
          aria-label={t.planner.addPlaceholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'add-task-error' : undefined}
          maxLength={160}
          autoComplete="off"
          enterKeyHint="done"
          className="h-12 rounded-xl text-base"
        />
        <Button
          type="submit"
          size="icon"
          className="h-12 w-12 shrink-0 rounded-xl"
          aria-label={t.planner.addButton}
        >
          <Plus className="size-5" aria-hidden="true" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Select
          value={priority}
          onChange={(event) => setPriority(event.target.value as Priority)}
          aria-label={t.planner.priorityLabel}
          title={t.planner.priorityLabel}
        >
          {PRIORITIES.map((value) => (
            <option key={value} value={value}>
              {t.planner.priority[value]}
            </option>
          ))}
        </Select>

        <Select
          value={category}
          onChange={(event) => setCategory(event.target.value as Category)}
          aria-label={t.planner.categoryLabel}
          title={t.planner.categoryLabel}
        >
          {CATEGORIES.map((value) => (
            <option key={value} value={value}>
              {t.planner.category[value]}
            </option>
          ))}
        </Select>

        <div className="col-span-2 sm:col-span-1">
          <Input
            type="time"
            value={timeBlock}
            onChange={(event) => setTimeBlock(event.target.value)}
            aria-label={t.planner.timeLabel}
            title={t.planner.timeLabel}
            className="h-11 rounded-lg text-sm"
          />
        </div>
      </div>

      {error ? (
        <p id="add-task-error" role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">{t.planner.addHelper}</p>
      )}
    </form>
  );
}
