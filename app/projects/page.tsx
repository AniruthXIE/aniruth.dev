import { Navigation } from '@/components/navigation';
import { ProjectCard } from '@/components/project-card';

// Mock data - will be replaced with Sanity CMS
const mockProjects = [
  {
    title: 'AllPay-Employee System',
    slug: { current: 'allpay-employee' },
    description: 'Employee management system with advanced request forms for business and accounting departments.',
    company: 'SCG',
    technologies: ['Next.js 15', 'C# .NET', 'GitLab', 'Jira'],
    featured: true,
  },
  {
    title: 'Cheque Book Sale System',
    slug: { current: 'cheque-book-sale' },
    description: 'Complete cheque book management system with API Gateway integration for authentication and rate limiting.',
    company: 'TTB Bank (APAR Technologies)',
    technologies: ['Java Spring Boot', 'Angular 20', 'Kong API Gateway', 'Jenkins'],
    featured: true,
  },
  {
    title: 'POS System for 7-Eleven',
    slug: { current: 'pos-7eleven' },
    description: 'Point of Sale system serving 7-Eleven stores with real-time transaction processing.',
    company: 'Gosoft',
    technologies: ['React.js', 'TypeScript', 'Node.js'],
    featured: true,
  },
  {
    title: 'Document Management CMS',
    slug: { current: 'document-cms' },
    description: 'Enterprise CMS with workflow automation, file versioning, and user permission controls.',
    company: 'Gosoft',
    technologies: ['React.js', 'Node.js', 'TailwindCSS', 'MongoDB'],
  },
  {
    title: 'Warehouse Management System',
    slug: { current: 'wms' },
    description: 'WMS with real-time inventory tracking, automated stock alerts, and reporting dashboard.',
    company: 'Gosoft',
    technologies: ['Angular', 'Java Spring Boot', 'PostgreSQL', 'AWS'],
  },
  {
    title: 'ONE-ID Unified Membership',
    slug: { current: 'one-id' },
    description: 'Unified membership system enabling single phone number authentication across multiple business units.',
    company: 'Gosoft',
    technologies: ['Node.js', 'MySQL', 'Redis', 'AWS'],
    featured: true,
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Projects
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A showcase of my work and contributions to various projects
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            ⭐ Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProjects.filter((p) => p.featured).map((project) => (
              <ProjectCard key={project.slug.current} project={project} />
            ))}
          </div>
        </div>

        {/* All Projects */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            All Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProjects.map((project) => (
              <ProjectCard key={project.slug.current} project={project} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
