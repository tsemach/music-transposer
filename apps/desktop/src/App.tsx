import { useEffect, useState } from "react";

import type { Transport } from "./backend/Backend";
import { createTauriTransport } from "./backend/tauriTransport";
import { TopBar, type AppView } from "./components/TopBar";
import { logToShell } from "./lib/diagnostics";
import type { PdfLoader } from "./lib/pdf/types";
import { useBackend } from "./state/useBackend";
import { MusicAi } from "./views/MusicAi";
import { MusicTranspose } from "./views/MusicTranspose";

export interface AppProps {
  createTransport?: () => Promise<Transport>;
  pickPdf?: () => Promise<string | null>;
  pickExecutable?: (label: string) => Promise<string | null>;
  pickFolder?: () => Promise<string | null>;
  openPath?: (path: string) => Promise<void>;
  revealPath?: (path: string) => Promise<void>;
  loadPdf?: PdfLoader;
}

export function App({ createTransport = createTauriTransport, ...viewProps }: AppProps = {}) {
  const { status, backend, restart } = useBackend(createTransport);
  const [view, setView] = useState<AppView>("transpose");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => logToShell(`engine ${status}`), [status]);

  return (
    <div className="shell">
      <TopBar
        view={view}
        onView={setView}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        status={status}
      />
      <div className="view" hidden={view !== "transpose"}>
        <MusicTranspose status={status} backend={backend} restart={restart} sidebarOpen={sidebarOpen} {...viewProps} />
      </div>
      {view === "ai" && <MusicAi sidebarOpen={sidebarOpen} />}
    </div>
  );
}
