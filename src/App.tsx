import { useState } from "react";
import { useArticles } from "./hooks/useArticles";
import ArticleCard from "./components/ArticleCard";
import StatCards from "./components/StatCards";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import CloudBackground from "./components/CloudBackground";
import StarBackground from "./components/StarBackground";

export type Provider = "aws" | "gcp" | "azure" | "other";

export type Article = {
  id: number;
  title: string;
  description: string;
  url: string;
  cover_image: string | null;
  social_image: string | null;
  tag_list: string[];
  reading_time_minutes: number;
  public_reactions_count: number;
  published_at: string;
  provider: Provider;
  user: {
    name: string;
    profile_image_90: string;
  };
};

export default function App() {
  const { articles, loading, error, refresh } = useArticles();
  const [activeProvider, setActiveProvider] = useState<Provider | "all">("all");
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDark, setIsDark] = useState(false);

  const filtered = articles.filter((a) => {
    const matchesProvider = activeProvider === "all" || a.provider === activeProvider;
    const matchesTopic =
      !activeTopic ||
      (a.tag_list || []).map((t) => t.toLowerCase()).includes(activeTopic);
    const matchesSearch =
      !searchQuery ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.description || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProvider && matchesTopic && matchesSearch;
  });

  return (
    <div className={`app${isDark ? " dark" : ""}`}>
      {isDark ? <StarBackground /> : <CloudBackground />}
      <div className="shell">
        <Sidebar
          articles={articles}
          activeProvider={activeProvider}
          onProviderChange={setActiveProvider}
          activeTopic={activeTopic}
          onTopicChange={setActiveTopic}
        />
        <main className="main">
          <TopBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onRefresh={refresh}
            loading={loading}
            isDark={isDark}
            onToggleDark={() => setIsDark((d) => !d)}
            activeProvider={activeProvider}
            activeTopic={activeTopic}
            resultCount={filtered.length}
          />
          <StatCards articles={filtered} />
          {loading && (
            <div className="state-msg">Loading the freshest articles...</div>
          )}
          {error && (
            <div className="state-msg error">
              Couldn't load articles. Check your connection and refresh.
            </div>
          )}
          {!loading && !error && filtered.length === 0 && (
            <div className="state-msg">
              No articles match. Try a different provider, topic, or search.
            </div>
          )}
          <div className="feed">
            {filtered.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
