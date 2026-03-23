export type TabId = { id: string; label: string };

export function Tabs({
  tabs,
  activeId,
  onChange
}: {
  tabs: TabId[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="tabs" role="tablist" aria-label="Sections">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          className="tab"
          role="tab"
          aria-selected={t.id === activeId}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

