import { useState } from 'react';

export function InteractiveText({ text, className = '', offset = 0 }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const words = text.split(' ');
  let runningIdx = offset;

  return (
    <span className={`hover-text ${className}`} aria-hidden="true">
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        const startIdx = runningIdx;
        runningIdx += chars.length + 1;

        return (
          <span key={`${word}-${wIdx}`}>
            <span className="hover-word">
              {chars.map((char, cIdx) => {
                const idx = startIdx + cIdx;
                const distance = hoveredIdx === null ? null : Math.abs(hoveredIdx - idx);
                let charClass = 'hover-char';
                if (distance === 0) charClass += ' is-hovered';
                else if (distance === 1) charClass += ' is-neighbor';

                return (
                  <span
                    key={`${char}-${idx}`}
                    className={charClass}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
            {wIdx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </span>
  );
}
