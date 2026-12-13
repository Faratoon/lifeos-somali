'use client';

import { useCallback, useMemo } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import { useLocalStorageState } from '@/lib/hooks/useLocalStorageState';
import { createId, KEYS, sanitizeTaskMap } from '@/lib/storage';
import { normalizeTime } from '@/lib/date';
import type { NewTaskInput, Task, TaskMap } from '@/lib/types';

/**
 * Planner state (maalin keliya).
 *
 * MUSTAQBALKA (Supabase): beddel `taskMap` state-ka → query:
 *   supabase.from('tasks').select('*').eq('day_key', dayKey)
 * mutations → optimistic update + `insert/update/delete`.
 * `order` column waa inuu database-ka ku jiraa si drag & drop u shaqeeyo.
 */
export function usePlanner(dayKey: string) {
  const { value: taskMap, setValue: setTaskMap, ready } = useLocalStorageState<TaskMap>(
    KEYS.tasks,
    {},
    sanitizeTaskMap,
  );

  const tasks = useMemo(
    () => [...(taskMap[dayKey] ?? [])].sort((a, b) => a.order - b.order),
    [taskMap, dayKey],
  );

  /** Cusboonaysii maalinta, kadibna dib u dhis `order` (0..n). */
  const updateDay = useCallback(
    (updater: (current: Task[]) => Task[]) => {
      setTaskMap((prev) => {
        const current = prev[dayKey] ?? [];
        const next = updater(current).map((task, index) => ({ ...task, order: index }));
        return { ...prev, [dayKey]: next };
      });
    },
    [dayKey, setTaskMap],
  );

  const addTask = useCallback(
    (input: NewTaskInput) => {
      const title = input.title.trim().slice(0, 140);
      if (!title) return;
      const task: Task = {
        id: createId(),
        title,
        priority: input.priority,
        category: input.category,
        timeBlock: input.timeBlock ? normalizeTime(input.timeBlock) || undefined : undefined,
        done: false,
        createdAt: Date.now(),
        order: 0,
      };
      updateDay((current) => [...current, task]);
    },
    [updateDay],
  );

  const toggleTask = useCallback(
    (id: string) => {
      updateDay((current) =>
        current.map((task) =>
          task.id === id
            ? {
                ...task,
                done: !task.done,
                completedAt: !task.done ? Date.now() : undefined,
              }
            : task,
        ),
      );
    },
    [updateDay],
  );

  const deleteTask = useCallback(
    (id: string) => {
      updateDay((current) => current.filter((task) => task.id !== id));
    },
    [updateDay],
  );

  const clearCompleted = useCallback(() => {
    updateDay((current) => current.filter((task) => !task.done));
  }, [updateDay]);

  /** Drag & drop: kala hormari laba task. */
  const reorderTasks = useCallback(
    (activeId: string, overId: string) => {
      if (!activeId || !overId || activeId === overId) return;
      updateDay((current) => {
        const oldIndex = current.findIndex((task) => task.id === activeId);
        const newIndex = current.findIndex((task) => task.id === overId);
        if (oldIndex < 0 || newIndex < 0) return current;
        return arrayMove(current, oldIndex, newIndex);
      });
    },
    [updateDay],
  );

  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return {
    tasks,
    total,
    done,
    percent,
    ready,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    reorderTasks,
  };
}

export type PlannerApi = ReturnType<typeof usePlanner>;
