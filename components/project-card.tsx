'use client';

/**
 * Project Card Component
 */

import Image from 'next/image';

interface Project {
  title?: string;
  slug?: { current: string };
  description?: string;
  company?: string;
  technologies?: string[];
  projectUrl?: string;
  githubUrl?: string;
  images?: { url: string; alt?: string }[];
  featured?: boolean;
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image */}
      {project.images && project.images.length > 0 ? (
        <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 relative">
          <Image
            src={project.images[0].url}
            alt={project.images[0].alt || project.title || 'Project'}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <span className="text-white text-4xl font-bold">
            {project.title?.[0]}
          </span>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Featured Badge */}
        {project.featured && (
          <span className="inline-block px-2 py-1 text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded mb-3">
            ⭐ Featured
          </span>
        )}

        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {project.title}
        </h3>

        {project.company && (
          <p className="text-sm text-blue-600 dark:text-blue-400 mb-2">
            {project.company}
          </p>
        )}

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technologies */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 rounded">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Links */}
        <div className="flex gap-3">
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              🔗 Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 dark:text-gray-400 hover:underline"
            >
              💻 GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
