import Link from 'next/link';
import { Navigation } from '@/components/navigation';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />

      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center">
        <div className="text-center px-4">
          {/* 404 Number */}
          <h1 className="text-9xl font-bold text-blue-600 dark:text-blue-400 mb-4 animate-pulse">
            404
          </h1>

          {/* Message */}
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Oops! Page Not Found
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Go Home
            </Link>

            <Link
              href="/projects"
              className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              View Projects
            </Link>
          </div>

          {/* Fun illustration */}
          <div className="mt-12 text-6xl animate-bounce">
            🚀
          </div>
        </div>
      </div>
    </main>
  );
}
