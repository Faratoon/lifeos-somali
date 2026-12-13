'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Briefcase,
  Check,
  Clock,
  GripVertical,
  HeartPulse,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/lib/i18n/provider';
import { formatTime } from '@/lib/date';
import type { Category, Task } from '@/lib/types';
import { cn } from '@/lib/utils';

const CATEGORY_ICONS: Record<Category, typeof Briefcase> = {
  work: Briefcase,
  health: HeartPulse,
  family: Users,
  study: BookOpen,
  other: Sparkles,
};

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Hawl keliya — drag handle, checkbox, title (strike-through animated),
 * badges iyo delete.
 */
export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const { t, lang } = useI18n();
  const reduceMotion = useReducedMotion();

  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const CategoryIcon = CATEGORY_ICONS[task.category];

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={cn(
        'group flex items-start gap-1 rounded-xl border border-transparent px-1.5 py-2 transition-colors',
        'hover:border-border hover:bg-muted/50',
        task.done && 'bg-muted/30',
        isDragging && 'relative z-10 border-border bg-card shadow-lift',
      )}
    >
      {/* Drag handle */}
      <button
        type="button"
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={t.planner.dragAria(task.title)}
        className="mt-1 flex h-8 w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-muted-foreground/50 transition-colors hover:bg-muted hover:text-foreground focus-visible:text-foreground active:cursor-grabbing"
      >
        <GripVertical className="size-4" aria-hidden="true" />
      </button>

      {/* Checkbox */}
      <button
        type="button"
        role="checkbox"
        aria-checked={task.done}
        aria-label={t.planner.toggleAria(task.title)}
        onClick={() => onToggle(task.id)}
        className={cn(
          'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200',
          task.done
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-border bg-card hover:border-primary/60',
        )}
      >
        <motion.span
          initial={false}
          animate={
            task.done
              ? { scale: 1, opacity: 1 }
              : { scale: reduceMotion ? 1 : 0.4, opacity: 0 }
          }
          transition={{ type: 'spring', stiffness: 520, damping: 28 }}
          aria-hidden="true"
        >
          <Check className="size-3.5" strokeWidth={3} />
        </motion.span>
      </button>

      {/* Content */}
      <div className="min-w-0 flex-1 pt-0.5">
        <p
          className={cn(
            'relative inline-block max-w-full break-words text-[15px] font-medium leading-snug transition-colors',
            task.done ? 'text-muted-foreground' : 'text-foreground',
          )}
        >
          <span>{task.title}</span>
          {/* Strike-through animated */}
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ scaleX: task.done ? 1 : 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' }}
            className="absolute left-0 top-1/2 h-[1.5px] w-full origin-left rounded-full bg-primary/50"
          />
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <Badge variant={task.priority}>{t.planner.priority[task.priority]}</Badge>
          <Badge variant="outline" className="gap-1">
            <CategoryIcon className="size-3" aria-hidden="true" />
            {t.planner.category[task.category]}
          </Badge>
          {task.timeBlock ? (
            <Badge variant="sand" className="gap-1 tabular-nums">
              <Clock className="size-3" aria-hidden="true" />
              {formatTime(task.timeBlock, lang)}
            </Badge>
          ) : null}
          <span className="sr-only">
            {task.done ? t.planner.doneTask : t.planner.pendingTask}
          </span>
        </div>
      </div>

      {/* Delete */}
      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={t.planner.deleteAria(task.title)}
        className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground/70 opacity-60 transition-all hover:bg-destructive/10 hover:text-destructive focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </button>
    </li>
  );
}
