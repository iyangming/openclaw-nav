import type { Tag } from '../types';
import { Badge } from '@/components/ui/badge';

interface TagFilterProps {
  tags: Tag[];
  selectedTags: string[];
  onToggleTag: (tagName: string) => void;
}

export function TagFilter({ tags, selectedTags, onToggleTag }: TagFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge
          key={tag.id}
          variant={selectedTags.includes(tag.name) ? 'default' : 'outline'}
          className="cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => onToggleTag(tag.name)}
        >
          {tag.name}
          {tag.count > 0 && (
            <span className="ml-1 text-xs opacity-70">({tag.count})</span>
          )}
        </Badge>
      ))}
    </div>
  );
}
