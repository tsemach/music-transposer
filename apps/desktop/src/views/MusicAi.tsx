interface Props {
  sidebarOpen: boolean;
}

export function MusicAi({ sidebarOpen }: Props) {
  return (
    <div className="body">
      {sidebarOpen && (
        <aside className="sidebar" aria-label="Music AI">
          <section className="step">
            <h2>Music AI</h2>
            <p className="hint">Generation controls will appear here.</p>
          </section>
        </aside>
      )}
      <main className="stage">
        <div className="empty-state">
          <p>Music AI is coming soon.</p>
        </div>
      </main>
    </div>
  );
}
