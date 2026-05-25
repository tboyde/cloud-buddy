import { useState, useEffect, useCallback } from "react";
import type { Article, Provider } from "../App";

const FETCH_TAGS = [
  "aws",
  "azure",
  "googlecloud",
  "gcp",
  "kubernetes",
  "terraform",
  "devops",
  "cloud",
];

const PROVIDER_TAGS: Record<Exclude<Provider, "other">, string[]> = {
  aws: ["aws", "amazonwebservices", "awscloud"],
  gcp: ["gcp", "googlecloud", "google-cloud", "gcloud", "googlecloudplatform"],
  azure: ["azure", "microsoftazure", "azuredev", "azurecloud"],
};

function deriveProvider(tagList: string[]): Provider {
  const tags = tagList.map((t) => t.toLowerCase());
  for (const [provider, providerTags] of Object.entries(PROVIDER_TAGS)) {
    if (providerTags.some((pt) => tags.includes(pt))) return provider as Provider;
  }
  return "other";
}

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const results = await Promise.all(
        FETCH_TAGS.map((tag) =>
          fetch(`https://dev.to/api/articles?tag=${tag}&per_page=15&top=1`)
            .then((r) => r.json())
            .catch(() => [])
        )
      );
      const seen = new Set<number>();
      const merged: Article[] = results
        .flat()
        .filter((a: Article) => {
          if (!a || typeof a.id !== "number") return false;
          if (seen.has(a.id)) return false;
          seen.add(a.id);
          return true;
        })
        .map((a: Article) => ({ ...a, provider: deriveProvider(a.tag_list || []) }))
        .sort(
          (a: Article, b: Article) =>
            b.public_reactions_count - a.public_reactions_count
        );
      setArticles(merged);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  return { articles, loading, error, refresh: fetchArticles };
}
