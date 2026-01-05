import Link from 'next/link';
import { Navigation } from '@/components/navigation';
import { notFound } from 'next/navigation';

// Mock data - will be replaced with Sanity CMS
const mockPosts: Record<string, {
  title: string;
  description: string;
  content: string;
  publishedAt: string;
  author: string;
  tags: string[];
}> = {
  'scalable-react-nextjs-15': {
    title: 'Building Scalable React Applications with Next.js 15',
    description: 'Learn how to architect and build production-ready React applications using the latest Next.js 15 features.',
    content: `
# Introduction

Next.js 15 brings revolutionary features that change how we build React applications. In this guide, we'll explore how to leverage these features for building scalable, production-ready applications.

## Server Components by Default

Server Components are now the default, providing better performance and smaller bundle sizes...

## Partial Prerendering

Learn how to use partial prerendering to combine static and dynamic content...

## Conclusion

Next.js 15 provides the tools needed for building modern, scalable web applications.
    `,
    publishedAt: '2025-01-15T10:00:00Z',
    author: 'Aniruth Ketsakul',
    tags: ['React', 'Next.js', 'Web Development'],
  },
};

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = mockPosts[slug];

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />

      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* Back Button */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-8"
        >
          ← Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
            <span>📅 {formatDate(post.publishedAt)}</span>
            <span>✍️ {post.author}</span>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            {post.description}
          </p>

          <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
            {post.content}
          </div>
        </div>
      </article>
    </main>
  );
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  return Object.keys(mockPosts).map((slug) => ({ slug }));
}
