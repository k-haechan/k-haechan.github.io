import type { CSSProperties } from 'react';
import './snowfall.css';

const flakes = Array.from({ length: 46 }, (_, index) => {
  const position = (index * 19 % 47) / 47;
  const depth = (index * 13 % 47) / 47;
  const phase = (index * 29 % 47) / 47;
  const duration = 24 - depth * 12;

  return {
    '--flake-x': `${position * 100}%`,
    '--flake-size': `${2 + depth * 4}px`,
    '--flake-opacity': 0.24 + depth * 0.3,
    '--flake-sway': `${(index % 2 ? -1 : 1) * (8 + depth * 20)}px`,
    '--flake-duration': `${duration}s`,
    '--flake-delay': `${-phase * duration}s`,
  } as CSSProperties;
});

export function Snowfall() {
  return (
    <div className="home-snowfall" aria-hidden="true">
      {flakes.map((style, index) => <span key={index} style={style} />)}
    </div>
  );
}
