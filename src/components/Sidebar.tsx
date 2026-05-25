import type { Article, Provider } from "../App";

type ProviderKey = Provider | "all";

type SidebarProps = {
  articles: Article[];
  activeProvider: ProviderKey;
  onProviderChange: (p: ProviderKey) => void;
  activeTopic: string | null;
  onTopicChange: (t: string | null) => void;
};

const PROVIDERS: { key: ProviderKey; label: string; dot: string }[] = [
  { key: "all",   label: "All clouds", dot: "#94DBEB" },
  { key: "aws",   label: "AWS",        dot: "#FF9900" },
  { key: "gcp",   label: "GCP",        dot: "#4285F4" },
  { key: "azure", label: "Azure",      dot: "#0078D4" },
  { key: "other", label: "Other",      dot: "#94A3B8" },
];

const RELEVANT_TOPICS = [
  "kubernetes", "terraform", "docker", "devops", "serverless",
  "security", "microservices", "cicd", "bigquery", "lambda",
  "ai", "machinelearning", "linux", "python", "javascript",
  "networking", "database", "monitoring",
];

export default function Sidebar({
  articles,
  activeProvider,
  onProviderChange,
  activeTopic,
  onTopicChange,
}: SidebarProps) {
  const providerCounts: Record<string, number> = { all: articles.length };
  for (const a of articles) {
    providerCounts[a.provider] = (providerCounts[a.provider] || 0) + 1;
  }

  const topicCounts: Record<string, number> = {};
  for (const a of articles) {
    for (const t of a.tag_list || []) {
      const lt = t.toLowerCase();
      if (RELEVANT_TOPICS.includes(lt)) {
        topicCounts[lt] = (topicCounts[lt] || 0) + 1;
      }
    }
  }
  const topics = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src="/buddy-logo.png" alt="Cloud Buddy" className="sidebar-logo" />
      </div>

      <nav className="sidebar-section">
        <h3 className="sidebar-heading">Providers</h3>
        <ul className="sidebar-list">
          {PROVIDERS.map((p) => (
            <li key={p.key}>
              <button
                className={`sidebar-item ${p.key === activeProvider ? "active" : ""}`}
                onClick={() => onProviderChange(p.key)}
              >
                <span className="sidebar-dot" style={{ background: p.dot }} />
                <span className="sidebar-label">{p.label}</span>
                <span className="sidebar-count">{providerCounts[p.key] || 0}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <nav className="sidebar-section">
        <h3 className="sidebar-heading">Topics</h3>
        <ul className="sidebar-list">
          <li>
            <button
              className={`sidebar-item ${!activeTopic ? "active" : ""}`}
              onClick={() => onTopicChange(null)}
            >
              <span className="sidebar-label">All topics</span>
            </button>
          </li>
          {topics.map(([topic, count]) => (
            <li key={topic}>
              <button
                className={`sidebar-item ${topic === activeTopic ? "active" : ""}`}
                onClick={() => onTopicChange(topic === activeTopic ? null : topic)}
              >
                <span className="sidebar-label">#{topic}</span>
                <span className="sidebar-count">{count}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <span className="sidebar-tagline">Your AI bestie for your next cloud cert</span>
      </div>
    </aside>
  );
}
