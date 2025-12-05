'use client';

import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { SectionType, SectionLayout } from '@/types/visual-editor';
import { DraggableSection } from './DraggableSection';
import { useVisualEditor } from '@/contexts/VisualEditorContext';

interface SortableSectionListProps {
  onSectionClick?: (sectionType: SectionType) => void;
}

const SECTION_LABELS: Record<SectionType, string> = {
  contact: 'Iletisim',
  summary: 'Ozet',
  experience: 'Deneyim',
  education: 'Egitim',
  skills: 'Beceriler',
  certifications: 'Sertifikalar',
  languages: 'Diller',
  projects: 'Projeler',
};

export function SortableSectionList({ onSectionClick }: SortableSectionListProps) {
  const { state, setSectionOrder, setSectionVisibility } = useVisualEditor();
  const { sectionLayouts } = state;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const sortedSections = Object.values(sectionLayouts).sort((a, b) => a.order - b.order);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = sortedSections.findIndex((s) => s.sectionType === active.id);
      const newIndex = sortedSections.findIndex((s) => s.sectionType === over.id);

      // Update orders
      sortedSections.forEach((section, index) => {
        if (index === oldIndex) {
          setSectionOrder(section.sectionType, newIndex);
        } else if (oldIndex < newIndex && index > oldIndex && index <= newIndex) {
          setSectionOrder(section.sectionType, index - 1);
        } else if (oldIndex > newIndex && index >= newIndex && index < oldIndex) {
          setSectionOrder(section.sectionType, index + 1);
        }
      });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={sortedSections.map((s) => s.sectionType)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2">
          {sortedSections.map((section) => (
            <DraggableSection
              key={section.sectionType}
              id={section.sectionType}
              label={SECTION_LABELS[section.sectionType]}
              isVisible={section.isVisible}
              onToggleVisibility={() =>
                setSectionVisibility(section.sectionType, !section.isVisible)
              }
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

export default SortableSectionList;
