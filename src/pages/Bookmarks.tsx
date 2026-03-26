import { useBookmarks } from '../hooks/useBookmarks';
import { useI18n } from '../hooks/useI18n';
import { ResourceCard } from '../components/ResourceCard';
import { BookmarkIcon } from 'lucide-react';

export function Bookmarks() {
  const { bookmarks, toggleBookmark, isLoaded } = useBookmarks();
  const { t } = useI18n();

  if (!isLoaded) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">⏳</div>
          <h3 className="text-xl font-semibold">{t.common.loading}</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
          <BookmarkIcon className="w-10 h-10" />
          {t.nav.bookmarks}
        </h1>
        <p className="text-lg text-muted-foreground">
          {bookmarks.length} 个收藏的资源
        </p>
      </div>

      {/* Bookmarks Grid */}
      {bookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              isBookmarked={true}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📌</div>
          <h3 className="text-xl font-semibold mb-2">还没有收藏任何资源</h3>
          <p className="text-muted-foreground">
            浏览资源，点击收藏按钮将它们添加到这里
          </p>
        </div>
      )}
    </div>
  );
}
