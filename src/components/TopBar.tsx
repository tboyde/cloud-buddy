import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import type { Provider } from "../App";

type TopBarProps = {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onRefresh: () => void;
  loading: boolean;
  isDark: boolean;
  onToggleDark: () => void;
  activeProvider: Provider | "all";
  activeTopic: string | null;
  resultCount: number;
};

const PROVIDER_LABELS: Record<string, string> = {
  all: "All clouds",
  aws: "AWS",
  gcp: "GCP",
  azure: "Azure",
  other: "Other",
};

export default function TopBar({
  searchQuery,
  onSearchChange,
  onRefresh,
  loading,
  isDark,
  onToggleDark,
  activeProvider,
  activeTopic,
  resultCount,
}: TopBarProps) {
  const crumbs: string[] = [PROVIDER_LABELS[activeProvider]];
  if (activeTopic) crumbs.push(`#${activeTopic}`);

  return (
    <div className="topbar">
      <div className="topbar-meta">
        <div className="topbar-crumb">
          {crumbs.map((c, i) => (
            <span key={i} className="topbar-crumb-item">
              {i > 0 && <span className="topbar-crumb-sep">/</span>}
              {c}
            </span>
          ))}
        </div>
        <div className="topbar-count">
          {loading ? "Loading…" : `${resultCount} ${resultCount === 1 ? "article" : "articles"}`}
        </div>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <SearchBar value={searchQuery} onChange={onSearchChange} />
        </div>
        <ThemeToggle isDark={isDark} onToggle={onToggleDark} />
        <button
          className="refresh-btn"
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh articles"
        >
          <span className={`refresh-icon ${loading ? "spinning" : ""}`}>↻</span>
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>
    </div>
  );
}
