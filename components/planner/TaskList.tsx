'use client';

import { useState } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { EmptyTasks } from '@/components/planner/EmptyTasks';
import { TaskItem } from '@/components/planner/TaskItem';
import { useI18n } from '@/lib/i18n/provider';
import type { Task } from '@/lib/types';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onReorder: (activeId: string, overId: string) => void;
}

/**
 * Liiska hawsha + drag & drop (dnd-kit).
 * Keyboard: Tab → space/enter → arrow keys → space (accessible).
 */
export function TaskList({ tasks, onToggle, onDelete, onReorder }: TaskListProps) {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    // distance 6 = click/tap aan drag la dhigin (fudud)
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onReorder(String(active.id), String(over.id));
    }
  };

  if (tasks.length === 0) {
    return (
      <EmptyTasks
        onAddClick={() => {
          const input = document.getElementById('new-task-input');
          if (input instanceof HTMLInputElement) {
            input.focus();
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }}
      />
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
      accessibility={{
        screenReaderInstructions: {
          draggable: t.planner.dragAria(t.planner.title),
        },
      }}
    >
      <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
        <ul className="flex flex-col gap-0.5" role="list" aria-label={t.planner.title}>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      </SortableContext>

      {/* Hal keer ah oo muujinaya in drag la qabanayo (SR kaliya) */}
      <p className="sr-only" aria-live="polite">
        {activeId ? t.planner.sortHint : ''}
      </p>
    </DndContext>
  );
}
