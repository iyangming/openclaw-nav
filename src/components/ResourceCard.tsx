import type { Resource } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Bookmark, BookmarkCheck, Share2, Copy } from 'lucide-react';
import { toast } from 'sonner';

interface ResourceCardProps {
  resource: Resource;
  isBookmarked: boolean;
  onToggleBookmark: (resource: Resource) => void;
}

export function ResourceCard({ resource, isBookmarked, onToggleBookmark }: ResourceCardProps) {
  const handleVisit = () => {
    window.open(resource.url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(resource.url);
    toast.success('链接已复制到剪贴板');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: resource.title,
          url: resource.url,
        });
      } catch (error) {
        // 用户取消分享
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {resource.icon && (
              <span className="text-3xl flex-shrink-0">{resource.icon}</span>
            )}
            <div className="min-w-0 flex-1">
              <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors line-clamp-1">
                {resource.title}
              </CardTitle>
              <CardDescription className="line-clamp-2 mt-1">
                {resource.description}
              </CardDescription>
            </div>
          </div>
          {resource.isOfficial && (
            <Badge variant="secondary" className="flex-shrink-0">
              官方
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          {resource.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {resource.tags.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{resource.tags.length - 4}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button 
            onClick={handleVisit} 
            className="flex-1"
            size="sm"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            访问
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggleBookmark(resource)}
          >
            {isBookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-primary" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
          >
            <Share2 className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
