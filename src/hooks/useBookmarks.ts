import { useState, useEffect } from 'react';
import type { Bookmark, Resource } from '../types';

const BOOKMARKS_KEY = 'openclaw-bookmarks';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(BOOKMARKS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setBookmarks(parsed.map((b: any) => ({
          ...b,
          bookmarkedAt: new Date(b.bookmarkedAt),
          createdAt: new Date(b.createdAt),
          updatedAt: new Date(b.updatedAt),
        })));
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const addBookmark = (resource: Resource) => {
    const bookmark: Bookmark = {
      ...resource,
      bookmarkedAt: new Date(),
    };
    setBookmarks((prev) => {
      const updated = [bookmark, ...prev];
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const removeBookmark = (resourceId: string) => {
    setBookmarks((prev) => {
      const updated = prev.filter((b) => b.id !== resourceId);
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const toggleBookmark = (resource: Resource) => {
    const exists = bookmarks.some((b) => b.id === resource.id);
    if (exists) {
      removeBookmark(resource.id);
    } else {
      addBookmark(resource);
    }
  };

  const isBookmarked = (resourceId: string) => {
    return bookmarks.some((b) => b.id === resourceId);
  };

  return {
    bookmarks,
    addBookmark,
    removeBookmark,
    toggleBookmark,
    isBookmarked,
    isLoaded,
  };
}
