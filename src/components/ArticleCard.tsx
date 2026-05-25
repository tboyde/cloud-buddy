import type { Article } from "../App";

type ArticleCardProps = {
  article: Article;
};

const PROVIDER_LABEL: Record<string, string> = {
  aws: "AWS",
  gcp: "GCP",
  azure: "Azure",
  other: "Cloud",
};

export default function ArticleCard({ article }: ArticleCardProps) {
  const cover = article.cover_image || article.social_image;
  const date = article.published_at
    ? new Date(article.published_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <a
      className="card"
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={article.title}
    >
      {cover && (
        <div className="card-cover">
          <img src={cover} alt="" loading="lazy" aria-hidden="true" />
        </div>
      )}
      <div className="card-body">
        <div className="card-top">
          <span className={`provider-badge provider-${article.provider}`}>
            {PROVIDER_LABEL[article.provider]}
          </span>
          <span className="card-metric">{article.reading_time_minutes}m read</span>
          <span className="card-metric">♥ {article.public_reactions_count}</span>
          <span className="card-metric card-date">{date}</span>
        </div>
        <h2 className="card-title">{article.title}</h2>
        {article.description && (
          <p className="card-desc">{article.description}</p>
        )}
        <div className="card-footer">
          <div className="card-meta">
            {article.user?.profile_image_90 && (
              <img
                className="card-avatar"
                src={article.user.profile_image_90}
                alt={article.user.name}
                loading="lazy"
              />
            )}
            <span className="card-author">{article.user?.name}</span>
          </div>
          <div className="card-tags">
            {article.tag_list.slice(0, 3).map((tag) => (
              <span key={tag} className="card-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}
