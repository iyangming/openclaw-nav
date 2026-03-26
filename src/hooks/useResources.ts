import { useMemo, useState } from 'react';
import type { Resource, ResourceFilters } from '../types';
import { mockResources } from '../data/mockData';

export function useResources() {
  const [resources] = useState<Resource[]>(mockResources);
  const [filters, setFilters] = useState<ResourceFilters>({});

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      // 搜索过滤
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          resource.title.toLowerCase().includes(searchLower) ||
          resource.description.toLowerCase().includes(searchLower) ||
          resource.tags.some((tag) => tag.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }

      // 分类过滤
      if (filters.category && filters.category !== 'all') {
        if (resource.category !== filters.category) return false;
      }

      // 标签过滤
      if (filters.tags && filters.tags.length > 0) {
        const matchesTags = filters.tags.some((tag) =>
          resource.tags.includes(tag)
        );
        if (!matchesTags) return false;
      }

      // 语言过滤
      if (filters.language && filters.language !== 'both') {
        if (resource.language && resource.language !== 'both' && resource.language !== filters.language) {
          return false;
        }
      }

      return true;
    });
  }, [resources, filters]);

  const sortedResources = useMemo(() => {
    const sorted = [...filteredResources];
    switch (filters.sortBy) {
      case 'recent':
        return sorted.sort((a, b) => 
          b.updatedAt.getTime() - a.updatedAt.getTime()
        );
      case 'name':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'popular':
      default:
        return sorted;
    }
  }, [filteredResources, filters.sortBy]);

  const updateFilters = (newFilters: Partial<ResourceFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  return {
    resources: sortedResources,
    allResources: resources,
    filters,
    updateFilters,
    clearFilters,
  };
}
