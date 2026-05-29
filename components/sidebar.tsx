import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LucideIcon, Activity, Box, Image, Layout, List, Settings, SquarePen, Zap } from 'lucide-react';
import { CategoryItem } from './category-item';

const categories = [
  {
    id: 'layout',
    label: 'Layout',
    icon: Layout,
    items: [
      { id: 'section', label: 'Section', icon: Activity },
      { id: 'container', label: 'Container', icon: Box },
      { id: 'row', label: 'Row', icon: Layout },
      { id: 'column', label: 'Column', icon: Layout },
      { id: 'grid', label: 'Grid', icon: Layout },
    ],
  },
  {
    id: 'typography',
    label: 'Typography',
    icon: SquarePen,
    items: [
      { id: 'heading', label: 'Heading', icon: Activity },
      { id: 'paragraph', label: 'Paragraph', icon: Layout },
      { id: 'label', label: 'Label', icon: Layout },
      { id: 'link', label: 'Link', icon: Layout },
    ],
  },
  {
    id: 'media',
    label: 'Media',
    icon: Image,
    items: [
      { id: 'image', label: 'Image', icon: Image },
      { id: 'video', label: 'Video', icon: Activity },
      { id: 'audio', label: 'Audio', icon: Activity },
    ],
  },
  {
    id: 'forms',
    label: 'Forms',
    icon: List,
    items: [
      { id: 'form', label: 'Form', icon: Layout },
      { id: 'input', label: 'Input', icon: Layout },
      { id: 'textarea', label: 'Textarea', icon: Layout },
      { id: 'select', label: 'Select', icon: Layout },
      { id: 'checkbox', label: 'Checkbox', icon: Layout },
      { id: 'radio', label: 'Radio', icon: Layout },
    ],
  },
  {
    id: 'buttons',
    label: 'Buttons',
    icon: Zap,
    items: [
      { id: 'button', label: 'Button', icon: Zap },
      { id: 'link-button', label: 'Link Button', icon: Zap },
    ],
  },
  {
    id: 'ecommerce',
    label: 'Ecommerce',
    icon: Layout,
    items: [
      { id: 'product-card', label: 'Product Card', icon: Layout },
      { id: 'cart-button', label: 'Cart Button', icon: Zap },
      { id: 'price-tag', label: 'Price Tag', icon: Layout },
    ],
  },
  {
    id: 'advanced',
    label: 'Advanced',
    icon: Settings,
    items: [
      { id: 'embed', label: 'Embed', icon: Layout },
      { id: 'custom-code', label: 'Custom Code', icon: Layout },
      { id: 'animation', label: 'Animation', icon: Activity },
    ],
  },
  {
    id: 'templates',
    label: 'Templates',
    icon: Layout,
    items: [
      { id: 'landing-page', label: 'Landing Page', icon: Layout },
      { id: 'portfolio', label: 'Portfolio', icon: Layout },
      { id: 'blog', label: 'Blog', icon: Layout },
      { id: 'ecommerce-store', label: 'Ecommerce Store', icon: Layout },
    ],
  },
];

export function Sidebar() {
  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex h-12 items-center justify-between px-4 border-b border-border">
        <h2 className="text-lg font-semibold">Dodo Code</h2>
        <div className="flex items-center space-x-2">
          <button className="rounded-md btn btn-sm" aria-label="Settings">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <Tabs className="w-full">
          <TabsList className="grid w-full grid-cols-[repeat(2,minmax(0,1fr))]">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-sm border px-2 py-1 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-muted-foreground data-[state=active]:bg-muted data-[state=active]:text-foreground"
              >
                <category.icon className="h-4 w-4" />
                <span>{category.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent>
            <div className="space-y-4 p-4">
              {categories.map((category) => (
                <div key={category.id} className="space-y-2">
                  <h3 className="text-sm font-medium text-muted-foreground">{category.label}</h3>
                  <div className="space-y-1">
                    {category.items.map((item) => (
                      <CategoryItem key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </ScrollArea>
    </div>
  );
}