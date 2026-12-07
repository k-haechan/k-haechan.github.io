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
  return (
    <div className="doodle-entry">
      <button type="button" className="doodle-character" data-active={active} data-stage={stage.id}
        aria-label={stage.caption} {...events}>
        <img src={`${stage.imageSrc}?v=2`} width="160" height="412" alt={stage.alt} draggable={false} />
      </button>
    </div>
  );
}
