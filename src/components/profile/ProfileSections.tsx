import { CURRENT_FOCUS, SKILLS } from '../../data/profile';

export function CurrentFocus() {
  return (
    <div className="focus-text reveal">
      {CURRENT_FOCUS.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </div>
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
