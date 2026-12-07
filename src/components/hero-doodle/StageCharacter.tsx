import type { ComponentProps } from 'react';
import type { DoodleStage } from '../../data/heroDoodle';

export type DoodleButtonEvents = Pick<ComponentProps<'button'>,
  'onPointerEnter' | 'onPointerLeave' | 'onFocus' | 'onBlur' | 'onClick'>;

interface StageCharacterProps {
  stage: DoodleStage;
  active: boolean;
  events: DoodleButtonEvents;
}

export function StageCharacter({ stage, active, events }: StageCharacterProps) {
  const accessibleLabel = [stage.label, ...stage.interests.map(({ label }) => label)].join(' · ');

  return (
    <div className="doodle-entry">
      <button type="button" className="doodle-character" data-active={active} data-stage={stage.id}
        aria-label={accessibleLabel} {...events}>
        <img src={`${stage.imageSrc}?v=2`} width="160" height="412" alt={stage.alt} draggable={false} />
      </button>
      {stage.interests.map(({ icon }, index) => (
        <img className="doodle-interest" data-side={index === 0 ? 'left' : 'right'}
          src={`/assets/hero-doodle/interests/${icon}.png`} width="56" height="56" alt="" draggable={false} key={icon} />
      ))}
    </div>
  );
}
