import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import { SortableContext, arrayMove, rectSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ActivityShell from '../components/ActivityShell';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import { JOURNEY_CARDS, JOURNEY_MARKERS } from '../utils/constants';
import './Journey.css';

const TIMELINE_ID = '__timeline__';
const CARD_MAP = Object.fromEntries(JOURNEY_CARDS.map((c) => [c.id, c]));

function CardFace({ card }) {
  return (
    <>
      <span className="jcard-icon">{card.icon}</span>
      <span className="jcard-label">{card.label}</span>
    </>
  );
}

function PoolCard({ card, onAdd }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: card.id });
  const style = { transform: CSS.Translate.toString(transform) };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`jcard jcard-pool ${isDragging ? 'is-dragging' : ''}`}
      {...attributes}
      {...listeners}
    >
      <CardFace card={card} />
      <button
        type="button"
        className="jcard-add"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onAdd(card.id);
        }}
        aria-label={`Add ${card.label} to timeline`}
      >
        +
      </button>
    </div>
  );
}

function TimelineCard({ id, index, onRemove, markerState, onToggleMarker }) {
  const card = CARD_MAP[id];
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className={`jcard jcard-timeline ${isDragging ? 'is-dragging' : ''}`}>
      <div className="jcard-timeline-top">
        <span className="jcard-step">{index + 1}</span>
        <span className="jcard-grip" {...attributes} {...listeners} aria-label="Drag to reorder">⠿</span>
        <button type="button" className="jcard-remove" onClick={() => onRemove(id)} aria-label={`Remove ${card.label}`}>
          ×
        </button>
      </div>
      <CardFace card={card} />
      <div className="jcard-markers">
        {JOURNEY_MARKERS.map((m) => (
          <button
            type="button"
            key={m.id}
            className={`jcard-marker jcard-marker-${m.color} ${markerState[m.id] === id ? 'is-active' : ''}`}
            onClick={() => onToggleMarker(m.id, id)}
            title={m.label}
          >
            {m.icon}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Journey() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { patchActivity, setPath } = useProbeActions();
  const { stages, helpfulStageId, frustratingStageId, uncertainStageId, comment } = state.activity1;
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));
  const { setNodeRef: setTimelineRef } = useDroppable({ id: TIMELINE_ID });

  const poolCards = JOURNEY_CARDS.filter((c) => !stages.includes(c.id));
  const markerState = { helpful: helpfulStageId, frustrating: frustratingStageId, uncertain: uncertainStageId };

  function addCard(id) {
    if (stages.includes(id)) return;
    patchActivity('activity1', { stages: [...stages, id] });
  }

  function removeCard(id) {
    patchActivity('activity1', {
      stages: stages.filter((s) => s !== id),
      helpfulStageId: helpfulStageId === id ? null : helpfulStageId,
      frustratingStageId: frustratingStageId === id ? null : frustratingStageId,
      uncertainStageId: uncertainStageId === id ? null : uncertainStageId,
    });
  }

  function toggleMarker(markerId, cardId) {
    const key = `${markerId}StageId`;
    patchActivity('activity1', { [key]: state.activity1[key] === cardId ? null : cardId });
  }

  function handleDragEnd({ active, over }) {
    setActiveId(null);
    if (!over) return;
    const activeIsPlaced = stages.includes(active.id);

    if (activeIsPlaced) {
      const oldIndex = stages.indexOf(active.id);
      const newIndex = over.id === TIMELINE_ID ? stages.length - 1 : stages.indexOf(over.id);
      if (newIndex < 0 || oldIndex === newIndex) return;
      patchActivity('activity1', { stages: arrayMove(stages, oldIndex, newIndex) });
    } else {
      let insertIndex = stages.length;
      if (over.id !== TIMELINE_ID) {
        const overIndex = stages.indexOf(over.id);
        if (overIndex >= 0) insertIndex = overIndex;
      }
      patchActivity('activity1', { stages: [...stages.slice(0, insertIndex), active.id, ...stages.slice(insertIndex)] });
    }
  }

  const canContinue = stages.length >= 3 && helpfulStageId && frustratingStageId && uncertainStageId;

  function goBack() {
    setPath('/');
    navigate('/');
  }
  function goNext() {
    setPath('/detective');
    navigate('/detective');
  }

  const activeCard = activeId ? CARD_MAP[activeId] : null;

  return (
    <ActivityShell
      stepKey="journey"
      icon="🗺️"
      title="How did you get here?"
      instruction="Think back to when you first started searching for accommodation. Drag or tap cards to build the journey that led you to your current place, then mark the moments that stood out."
      onBack={goBack}
      onContinue={goNext}
      canContinue={canContinue}
      hint="Place at least 3 steps, then mark a helpful, frustrating, and uncertain moment."
    >
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={({ active }) => setActiveId(active.id)}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <section className="journey-section">
          <h2 className="journey-heading">Your timeline {stages.length > 0 && <span className="journey-count">{stages.length} steps</span>}</h2>
          <div ref={setTimelineRef} className="journey-timeline">
            {stages.length === 0 && (
              <p className="journey-empty">Drag cards here, or tap the + on a card below to add it.</p>
            )}
            <SortableContext items={stages} strategy={rectSortingStrategy}>
              {stages.map((id, i) => (
                <TimelineCard
                  key={id}
                  id={id}
                  index={i}
                  onRemove={removeCard}
                  markerState={markerState}
                  onToggleMarker={toggleMarker}
                />
              ))}
            </SortableContext>
          </div>
        </section>

        <section className="journey-section">
          <h2 className="journey-heading">Available cards</h2>
          <div className="journey-pool">
            {poolCards.map((card) => (
              <PoolCard key={card.id} card={card} onAdd={addCard} />
            ))}
            {poolCards.length === 0 && <p className="journey-empty">All cards placed — nice and thorough!</p>}
          </div>
        </section>

        <DragOverlay>
          {activeCard ? (
            <div className="jcard jcard-overlay">
              <CardFace card={activeCard} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {stages.length > 0 && (
        <section className="journey-legend">
          {JOURNEY_MARKERS.map((m) => (
            <span key={m.id} className={`journey-legend-item journey-legend-${m.color}`}>
              {m.icon} {m.label}
            </span>
          ))}
        </section>
      )}

      <section className="journey-section">
        <label className="journey-optional-label" htmlFor="journey-comment">Anything else happen? <span className="optional-tag">optional</span></label>
        <textarea
          id="journey-comment"
          className="journey-textarea"
          rows={3}
          placeholder="Anything that doesn't fit the cards above..."
          value={comment}
          onChange={(e) => patchActivity('activity1', { comment: e.target.value })}
        />
      </section>
    </ActivityShell>
  );
}
