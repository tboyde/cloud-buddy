import { useEffect, useState } from "react";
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
  const [currentPage, setCurrentPage] = useState(1);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeProvider, activeTopic, searchQuery, articles.length]);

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

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageIndex = Math.min(currentPage, totalPages);
  const pageStart = (pageIndex - 1) * pageSize + 1;
  const paginated = filtered.slice((pageIndex - 1) * pageSize, pageIndex * pageSize);
  const pageEnd = pageStart + paginated.length - 1;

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
          {!loading && !error && filtered.length > 0 && (
            <div className="article-summary">
              Showing {pageStart}-{pageEnd} of {filtered.length} articles
            </div>
          )}
          <div className="feed">
            {paginated.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          {!loading && !error && filtered.length > pageSize && (
            <div className="pagination-footer">
              <div className="pager pager-center">
                <button
                  className="page-btn"
                  aria-label="Previous page"
                  disabled={pageIndex === 1}
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                >
                  ‹
                </button>
                <button className="page-current" disabled>
                  {pageIndex}
                </button>
                <button
                  className="page-btn"
                  aria-label="Next page"
                  disabled={pageIndex === totalPages}
                  onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
