/**
 * Admin Dashboard Page
 * Static version for GitHub Pages deployment
 * Note: OAuth features require server-side hosting (Vercel, Netlify, etc.)
 */

import Link from 'next/link';
import { Navigation } from '@/components/navigation';

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Portfolio management and configuration
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link
            href="https://www.sanity.io/manage"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              📝 Sanity CMS
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Manage your portfolio content, projects, and blog posts
            </p>
          </Link>

          <Link
            href="https://github.com/aniruth/aniruth.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              🔧 GitHub Repository
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              View source code and manage your portfolio
            </p>
          </Link>

          <Link
            href="/"
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              👁️ View Portfolio
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              See your portfolio as visitors see it
            </p>
          </Link>
        </div>

        {/* Setup Instructions */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-4">
            🚀 Setup Instructions
          </h2>

          <div className="space-y-4 text-sm text-blue-800 dark:text-blue-300">
            <div>
              <h3 className="font-semibold mb-2">1. Configure Environment Variables</h3>
              <p className="mb-2">
                Add these to your <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">.env.local</code> file:
              </p>
              <pre className="bg-blue-100 dark:bg-blue-900 p-3 rounded text-xs overflow-x-auto">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_FORMSPREE_FORM_ID=your_formspree_form_id`}
              </pre>
            </div>

            <div>
              <h3 className="font-semibold mb-2">2. Setup Sanity CMS</h3>
              <ol className="list-decimal list-inside space-y-1 ml-4">
                <li>Run: <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">npx sanity@latest init</code></li>
                <li>Import the schemas from <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">sanity/schemas</code></li>
                <li>Add your content to Sanity</li>
              </ol>
            </div>

            <div className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded p-4">
              <p className="font-semibold text-yellow-900 dark:text-yellow-300">
                ⚠️ Note: OAuth & Admin Login
              </p>
              <p className="text-yellow-800 dark:text-yellow-400 mt-2">
                GitHub OAuth authentication requires server-side hosting (Vercel, Netlify, etc.).
                On GitHub Pages static hosting, these features are disabled. Use Sanity CMS directly for content management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
