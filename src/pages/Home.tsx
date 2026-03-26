import { useResources } from '../hooks/useResources';
import { useBookmarks } from '../hooks/useBookmarks';
import { useI18n } from '../hooks/useI18n';
import { ResourceCard } from '../components/ResourceCard';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';
import { TagFilter } from '../components/TagFilter';
import { SubmitForm } from '../components/SubmitForm';
import { mockCategories, mockTags } from '../data/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';

export function Home() {
  const { resources, filters, updateFilters, clearFilters } = useResources();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { t } = useI18n();

  const handleTagToggle = (tagName: string) => {
    const currentTags = filters.tags || [];
    const newTags = currentTags.includes(tagName)
      ? currentTags.filter(t => t !== tagName)
      : [...currentTags, tagName];
    updateFilters({ tags: newTags });
  };

  const handleSortChange = (value: string) => {
    updateFilters({ sortBy: value as any });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
          🦞 OpenClaw 资源导航
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">
          发现优质资源，提升开发效率
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar
            value={filters.search || ''}
            onChange={(value) => updateFilters({ search: value })}
            placeholder={t.common.search}
          />
        </div>
      </div>

      {/* Filters Section */}
      <div className="mb-8 space-y-6">
        {/* Category Filter */}
        <div>
          <h3 className="text-sm font-medium mb-3 text-muted-foreground">分类</h3>
          <CategoryFilter
            categories={mockCategories}
            selectedCategory={filters.category || 'all'}
            onSelectCategory={(cat) => updateFilters({ category: cat })}
          />
        </div>

        {/* Tag Filter */}
        <div>
          <h3 className="text-sm font-medium mb-3 text-muted-foreground">标签</h3>
          <TagFilter
            tags={mockTags}
            selectedTags={filters.tags || []}
            onToggleTag={handleTagToggle}
          />
        </div>

        {/* Sort and Reset */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">排序</span>
            <Select
              value={filters.sortBy || 'popular'}
              onValueChange={handleSortChange}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">热门</SelectItem>
                <SelectItem value="recent">最新</SelectItem>
                <SelectItem value="name">名称</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              共 {resources.length} 个资源
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              重置筛选
            </Button>
            <SubmitForm
              categories={mockCategories}
              onSubmit={(data) => {
                console.log('Submitted:', data);
              }}
            />
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            isBookmarked={isBookmarked(resource.id)}
            onToggleBookmark={toggleBookmark}
          />
        ))}
      </div>

      {/* No Results */}
      {resources.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">{t.common.noResults}</h3>
          <p className="text-muted-foreground mb-4">
            试试调整搜索词或筛选条件
          </p>
          <Button onClick={clearFilters}>清除筛选</Button>
        </div>
      )}
    </div>
  );
}
