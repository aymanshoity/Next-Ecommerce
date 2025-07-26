
// components/TiptapDisplay.tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface TiptapDisplayProps {
  content: string;
  className?: string;
}

const TiptapDisplay: React.FC<TiptapDisplayProps> = ({ 
  content, 
  className = "" 
}) => {
  return (
    <div 
      className={cn(
        'min-h-[100px] w-full rounded-md border-input bg-transparent text-sm',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'prose prose-sm max-w-none [&_ol]:list-decimal [&_ul]:list-disc [&_li]:ml-4',
          // Override prose styles that add paragraphs to list items
          '[&_li_p]:inline [&_li_p]:m-0',
          // Heading styles with proper font sizes
          '[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:leading-tight [&_h1]:mb-4 [&_h1]:mt-6',
          '[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:mb-3 [&_h2]:mt-5',
          '[&_h3]:text-xl [&_h3]:font-bold [&_h3]:leading-tight [&_h3]:mb-2 [&_h3]:mt-4',
          // Table styles
          '[&_table]:border-collapse [&_table]:w-full [&_table]:my-4',
          '[&_td]:border [&_td]:border-muted [&_td]:px-4 [&_td]:py-2',
          '[&_th]:border [&_th]:border-muted [&_th]:bg-muted/50 [&_th]:px-4 [&_th]:py-2 [&_th]:font-medium',
          // Image alignment styles
          '[&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-md',
          // Highlight styles
          '[&_mark]:bg-yellow-200 [&_mark]:px-1 [&_mark]:rounded',
          // Additional spacing for better typography
          '[&_p]:mb-2 [&_p]:leading-relaxed',
          '[&_blockquote]:border-l-4 [&_blockquote]:border-muted [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-4',
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

export default TiptapDisplay;