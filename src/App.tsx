import { useEffect, useMemo, useState } from "react";
import { Tabs, type TabId } from "./components/Tabs";
import { ThemeToggle } from "./components/ThemeToggle";
import { Overview } from "./pages/Overview";
import { TeamTrends } from "./pages/TeamTrends";
import { PlayerLab } from "./pages/PlayerLab";
import { MatchSimulator } from "./pages/MatchSimulator";
import { Methodology } from "./pages/Methodology";
import { useHashRoute } from "./hooks/useHashRoute";
import { type AppRoute, ROUTES } from "./routes";

const TAB_ORDER: Array<{ id: AppRoute; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "trends", label: "Team Trends" },
  { id: "players", label: "Player Lab" },
  { id: "simulator", label: "Match Simulator" },
  { id: "methodology", label: "Methodology" }
];

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const route = useHashRoute();

  const active = useMemo<AppRoute>(() => {
    if (ROUTES.includes(route as AppRoute)) return route as AppRoute;
    return "overview";
  }, [route]);

  useEffect(() => {
    const stored = window.localStorage.getItem("sad-theme");
    const initial = stored === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const tabs: TabId[] = TAB_ORDER.map((t) => ({ id: t.id, label: t.label }));

  function onThemeToggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("sad-theme", next);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand" aria-label="Sports Analytics Deep Dive">
          <div className="logo" aria-hidden="true" />
          <div className="title">
            <h1>Sports Analytics Deep Dive</h1>
            <p>Trends, player value, and an explainable simulator</p>
          </div>
        </div>
        <div className="row">
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
        </div>
      </header>

      <main className="panel">
        <div className="content">
          <div className="toolbar">
            <Tabs
              tabs={tabs}
              activeId={active}
              onChange={(id) => {
                window.location.hash = String(id);
              }}
            />
            <span className="hint">
              Tip: bookmark a view — navigation is stored in the URL hash.
            </span>
          </div>

          {active === "overview" && <Overview />}
          {active === "trends" && <TeamTrends />}
          {active === "players" && <PlayerLab />}
          {active === "simulator" && <MatchSimulator />}
          {active === "methodology" && <Methodology />}
        </div>
      </main>
    </div>
  );
}

