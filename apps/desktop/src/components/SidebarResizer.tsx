import type { KeyboardEvent, PointerEvent } from "react";

export const SIDEBAR_MIN = 240;
export const SIDEBAR_MAX = 640;
const KEY_STEP = 20;

interface Props {
  width: number;
  onWidth: (width: number) => void;
}

const clamp = (value: number) => Math.min(SIDEBAR_MAX, Math.max(SIDEBAR_MIN, value));

export function SidebarResizer({ width, onWidth }: Props) {
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.parentElement?.getBoundingClientRect();
    if (!box || event.buttons === 0) return;
    onWidth(clamp(event.clientX - box.left));
  };

  const nudge = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") onWidth(clamp(width + KEY_STEP));
    if (event.key === "ArrowLeft") onWidth(clamp(width - KEY_STEP));
  };

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-label="Resize side panel"
      aria-orientation="vertical"
      aria-valuemin={SIDEBAR_MIN}
      aria-valuemax={SIDEBAR_MAX}
      aria-valuenow={width}
      className="split-handle split-handle-columns sidebar-handle"
      onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
      onPointerMove={drag}
      onKeyDown={nudge}
    />
  );
}
