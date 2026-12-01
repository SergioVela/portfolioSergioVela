import type {MouseEvent, ReactNode} from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function SpotlightCard({children, className = '', onClick}: SpotlightCardProps) {
  function handlePointerMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onClick={onClick}
      className={`spotlight-card rounded-2xl p-6 ${className}`}
    >
      {children}
    </div>
  );
}
