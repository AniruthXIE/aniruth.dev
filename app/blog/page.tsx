import Link from 'next/link';
import { Navigation } from '@/components/navigation';

// Mock data - will be replaced with Sanity CMS
const mockPosts = [
  {
    title: 'Building Scalable React Applications with Next.js 15',
    slug: { current: 'scalable-react-nextjs-15' },
    description: 'Learn how to architect and build production-ready React applications using the latest Next.js 15 features, including Server Components and partial prerendering.',
    publishedAt: '2025-01-15T10:00:00Z',
    author: 'Aniruth Ketsakul',
    tags: ['React', 'Next.js', 'Web Development'],
  },
  {
    title: 'Implementing CI/CD Pipeline: From 2 Hours to 15 Minutes',
    slug: { current: 'ci-cd-pipeline-optimization' },
    description: 'How I automated deployment pipeline and reduced build time from 2 hours to just 15 minutes using Docker, Jenkins, and AWS.',
    publishedAt: '2025-01-10T08:30:00Z',
    author: 'Aniruth Ketsakul',
    tags: ['DevOps', 'CI/CD', 'AWS', 'Docker'],
  },
  {
    title: 'Microservices Authentication with Kong API Gateway',
    slug: { current: 'kong-api-gateway-authentication' },
    description: 'A comprehensive guide to implementing secure authentication and rate limiting for microservices using Kong API Gateway.',
    publishedAt: '2025-01-05T14:20:00Z',
    author: 'Aniruth Ketsakul',
    tags: ['Kong', 'Microservices', 'Security', 'API'],
  },
];

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Blog
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Thoughts, tutorials, and insights about software development
          </p>
        </div>

        {/* Blog Posts */}
        <div className="space-y-8">
          {mockPosts.map((post) => (
            <article
              key={post.slug.current}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <Link href={`/blog/${post.slug.current}`}>
                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {post.title}
                  </h2>

                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <span>📅 {formatDate(post.publishedAt)}</span>
                    <span>✍️ {post.author}</span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {post.description}
                  </p>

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
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
