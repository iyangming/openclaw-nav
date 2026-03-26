import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Category } from '../types';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

interface SubmitFormProps {
  categories: Category[];
  onSubmit: (data: any) => void;
}

export function SubmitForm({ categories, onSubmit }: SubmitFormProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    description: '',
    category: '',
    tags: [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.url || !formData.description || !formData.category) {
      toast.error('请填写所有必填项');
      return;
    }

    onSubmit(formData);
    setOpen(false);
    setFormData({
      title: '',
      url: '',
      description: '',
      category: '',
      tags: [],
    });
    toast.success('提交成功！资源将在审核后添加。');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2">
          <Plus className="w-5 h-5" />
          提交资源
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>提交新资源</DialogTitle>
          <DialogDescription>
            填写资源信息，我们将审核后添加到资源库中
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title">资源名称 *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="例如：ChatGPT"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">资源链接 *</Label>
            <Input
              id="url"
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="https://..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">资源描述 *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="简要描述这个资源的用途和特点"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">选择分类 *</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="选择分类" />
              </SelectTrigger>
              <SelectContent>
                {categories
                  .filter((cat) => cat.id !== 'all')
                  .map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.icon} {category.name}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">标签（可选，用逗号分隔）</Label>
            <Input
              id="tags"
              value={formData.tags.join(', ')}
              onChange={(e) => 
                setFormData({ 
                  ...formData, 
                  tags: e.target.value.split(',').map(t => t.trim()).filter(t => t)
                })
              }
              placeholder="例如：AI, 工具, 生产力"
            />
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button type="submit">提交</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
