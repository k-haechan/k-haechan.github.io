import { useState } from 'react';
import { AX_PATTERNS, SKILLS } from '../../data/profile';

export function AxPatternTabs() {
  const [active, setActive] = useState(0);
  const selected = AX_PATTERNS[active];
  const tabId = (key: string) => `axStep-${key.toLowerCase()}`;

  return (
    <>
      <div className="ax-steps" id="axSteps" role="tablist" aria-label="AI 제어 패턴 7단계">
        {AX_PATTERNS.map((pattern, index) => (
          <button type="button" key={pattern.key} className={`ax-step-btn${index === active ? ' active' : ''}`}
            id={tabId(pattern.key)} role="tab" aria-selected={index === active} aria-controls="axDetail"
            onClick={() => setActive(index)}>
            <span className="ax-step-num">{pattern.step}</span>
            <span className="ax-step-key">{pattern.key}</span>
            <span className="ax-step-ko">{pattern.ko}</span>
          </button>
        ))}
      </div>
      <div className="ax-detail" id="axDetail" role="tabpanel" aria-labelledby={tabId(selected.key)} aria-live="polite">
        <div className="ax-detail-tag">STEP {selected.step} · {selected.key.toUpperCase()}</div>
        <div className="ax-detail-body"><strong>{selected.key} ({selected.ko})</strong> — {selected.desc}</div>
      </div>
    </>
  );
}

export function Skills() {
  return (
    <div className="skills-list" id="skillsList">
      {SKILLS.map(([category, items, featured], index) => (
        <div key={category} className={`skill-row${index === 0 ? ' skill-row--featured' : ''} reveal`}>
          <div className="skill-cat">
            {index === 0 && <span className="skill-featured-tag">PRIMARY · AX</span>}
            <span>{category}</span>
          </div>
          <div className="skill-items">
            {items.map((item) => <span key={item} className={`skill-chip${featured.includes(item) ? ' key' : ''}`}>{item}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}
