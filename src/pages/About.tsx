import { useI18n } from '../hooks/useI18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Github, Heart, Users, Zap } from 'lucide-react';

export function About() {
  const { t } = useI18n();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🦞</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.about.title}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {t.about.description}
        </p>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card>
          <CardHeader>
            <Zap className="w-8 h-8 text-primary mb-2" />
            <CardTitle>快速查找</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              通过搜索和筛选快速找到你需要的资源
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Users className="w-8 h-8 text-primary mb-2" />
            <CardTitle>社区驱动</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              用户可以提交和推荐优质资源
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Heart className="w-8 h-8 text-primary mb-2" />
            <CardTitle>个人收藏</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              收藏常用资源，随时快速访问
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Github className="w-8 h-8 text-primary mb-2" />
            <CardTitle>开源项目</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              完全开源，欢迎贡献代码和建议
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tech Stack */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle>技术栈</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">前端</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• React 18</li>
                <li>• TypeScript</li>
                <li>• Vite</li>
                <li>• Tailwind CSS</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">组件库</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• shadcn/ui</li>
                <li>• Radix UI</li>
                <li>• Lucide Icons</li>
                <li>• Sonner (Toast)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* License */}
      <Card>
        <CardHeader>
          <CardTitle>开源许可</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            本项目采用 MIT 许可证开源。你可以自由使用、修改和分发本项目代码。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
