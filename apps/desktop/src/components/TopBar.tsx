import type { BackendStatus } from "../state/useBackend";

export type AppView = "transpose" | "ai";

const VIEWS: Array<{ value: AppView; label: string }> = [
  { value: "transpose", label: "Music Transpose" },
  { value: "ai", label: "Music AI" },
];

const STATUS_TEXT: Record<BackendStatus, string> = {
  starting: "Starting engine…",
  ready: "Engine ready",
  stopped: "Engine stopped",
};

interface Props {
  view: AppView;
  onView: (view: AppView) => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  status: BackendStatus;
}

export function TopBar({ view, onView, sidebarOpen, onToggleSidebar, status }: Props) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-button"
        aria-label={sidebarOpen ? "Hide side panel" : "Show side panel"}
        aria-pressed={sidebarOpen}
        onClick={onToggleSidebar}
      >
        ☰
      </button>
      <nav className="topnav" aria-label="Sections">
        {VIEWS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className="topnav-link"
            aria-current={view === value ? "page" : undefined}
            onClick={() => onView(value)}
          >
            {label}
          </button>
        ))}
      </nav>
      <span role="status" className={`engine engine-${status}`}>
        {STATUS_TEXT[status]}
      </span>
    </header>
  );
}
