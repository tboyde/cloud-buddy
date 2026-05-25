import type { Article } from "../App";

type StatCardsProps = {
  articles: Article[];
};

export default function StatCards({ articles }: StatCardsProps) {
  const avgRead = articles.length
    ? Math.round(
        articles.reduce((s, a) => s + (a.reading_time_minutes || 0), 0) /
          articles.length
      )
    : 0;
  const totalReact = articles.reduce(
    (s, a) => s + (a.public_reactions_count || 0),
    0
  );

  return (
    <div className="stat-grid">
      <div className="stat-card">
        <span className="stat-label">Articles</span>
        <span className="stat-value">{articles.length || "—"}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Avg read</span>
        <span className="stat-value">
          {articles.length ? `${avgRead}m` : "—"}
        </span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Reactions</span>
        <span className="stat-value">
          {articles.length ? totalReact.toLocaleString() : "—"}
        </span>
      </div>
    </div>
  );
}
