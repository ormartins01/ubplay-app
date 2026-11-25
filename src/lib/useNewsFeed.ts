import { useEffect, useState } from 'react';
import { newsUrl, parseNewsFeed, type NewsArticle } from './newsFeed';

export function useNewsFeed() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [requestFailed, setRequestFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 15000);

    async function loadNews() {
      try {
        const response = await fetch(newsUrl, { signal: controller.signal });
        if (!response.ok) throw new Error('Falha ao consultar as notícias');
        const items = parseNewsFeed(await response.text());
        if (!items.length) throw new Error('Nenhuma matéria encontrada na página');
        if (active) setArticles(items);
      } catch {
        if (active) setRequestFailed(true);
      } finally {
        clearTimeout(timeout);
        if (active) setLoading(false);
      }
    }

    void loadNews();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  function retry() {
    setRequestFailed(false);
    setLoading(true);
    setAttempt((value) => value + 1);
  }

  return { articles, loading, requestFailed, retry };
}
