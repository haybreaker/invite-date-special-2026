import { useState, useRef } from 'react';

// Using local cat gifs
const DEFAULT_CAT = '/cat_paws.gif';
const ANGRY_CAT = '/cat_angry.gif';

interface InvitePageProps {
  onYes: () => void;
}

export default function InvitePage({ onYes }: InvitePageProps) {
  const [isAngry, setIsAngry] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState<{ top: string; left: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveButton = () => {
    setIsAngry(true);

    // Calculate random position on screen ensuring it stays well within bounds
    const padding = 20;
    const btnWidth = 120;
    const btnHeight = 60;

    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;

    // Safeguard against very small screens where max might be less than padding
    const safeMaxX = Math.max(padding, maxX);
    const safeMaxY = Math.max(padding, maxY);

    const x = Math.max(padding, Math.random() * safeMaxX);
    const y = Math.max(padding, Math.random() * safeMaxY);

    setNoButtonPos({ top: `${y}px`, left: `${x}px` });
  };

  return (
    <div className="card fade-in" ref={containerRef}>
      <img
        src={isAngry ? ANGRY_CAT : DEFAULT_CAT}
        alt="Cute cat"
        className="cat-image"
      />

      <h1>Sara, Do you want to go on a date with me?</h1>

      <div className="button-group">
        <button className="btn-yes" onClick={onYes}>
          Yes
        </button>
        <button
          className="btn-no"
          onMouseEnter={moveButton}
          onTouchStart={(e) => {
            e.preventDefault(); // Prevent touch from firing click
            moveButton();
          }}
          onClick={moveButton}
          style={noButtonPos ? { position: 'fixed', top: noButtonPos.top, left: noButtonPos.left } : {}}
        >
          No
        </button>
      </div>
    </div>
  );
}
