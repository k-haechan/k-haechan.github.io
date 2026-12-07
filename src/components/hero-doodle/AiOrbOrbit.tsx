import type { CSSProperties } from 'react';
import { AI_ORBS } from '../../data/heroDoodle';
import type { DoodleButtonEvents } from './StageCharacter';

interface AiOrbOrbitProps {
  activeId?: string;
  getEvents: (orbId: string, caption: string) => DoodleButtonEvents;
}

export function AiOrbOrbit({ activeId, getEvents }: AiOrbOrbitProps) {
  return (
    <div className="doodle-orbit" data-paused={Boolean(activeId)} role="group" aria-label="AI 도구">
      {AI_ORBS.map((orb) => {
        const caption = `${orb.name} · ${orb.role}`;
        return (
          <div className="doodle-orbit-position" style={{ '--orb-phase': `${orb.angleDeg / 360 * 100}%` } as CSSProperties} key={orb.id}>
            <button type="button" className="doodle-orb" data-orb={orb.id} data-group={orb.group}
              data-active={activeId === orb.id} aria-label={caption} {...getEvents(orb.id, caption)}>
              {orb.shortLabel}
            </button>
          </div>
        );
      })}
    </div>
  );
}
