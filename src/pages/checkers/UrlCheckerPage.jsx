import React from 'react';
import { CheckerCard } from '../../components/CheckerCard';
import { CheckerToolsDetail } from '../../components/CheckerToolsDetail';

export const UrlCheckerPage = () => {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-12">
      <CheckerCard
        mode="url"
        title="URL & News Article Fact Checker. Safe Sandboxed Web Extraction"
        description="Audit web links, blog posts, and viral social threads. Safely extracts claims and matches against verified fact checks."
        placeholder="Paste news article, blog, or social URL to verify (e.g. https://example.com/news/article)..."
        sampleText="https://example-news-portal.com/breaking-free-welfare-scheme-announced"
      />

      <CheckerToolsDetail mode="url" />
    </div>
  );
};
