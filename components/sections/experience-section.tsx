'use client';

/**
 * Experience Section Component
 * Displays work experience timeline
 */

interface Experience {
  company?: string;
  position?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string[];
  technologies?: string[];
}

interface ExperienceSectionProps {
  experiences?: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  // Default data from CV
  const data: Experience[] = experiences || [
    {
      company: 'SCG .co.ltd',
      position: 'Full stack Developer',
      startDate: '2025-10',
      endDate: '2025-12-31',
      current: false,
      description: [
        'Developed AllPay-Employee Project using NextJs 15 and C# Dotnet',
        'Implemented Frontend Advance Request Form for Business and Accounting And Master Data',
        'Manage Code version with Gitlabs and Collaborated with team by using Jira',
      ],
      technologies: ['Next.js 15', 'C# .NET', 'GitLab', 'Jira'],
    },
    {
      company: 'APAR Technologies (TTB BANK)',
      position: 'Java Developer',
      startDate: '2025-05',
      endDate: '2025-09-30',
      current: false,
      description: [
        'Developed Cheque Book Sale System using Java Spring Boot and Angular 20',
        'Implemented Kong API Gateway for microservices authentication and rate limiting',
        'Managed code versioning with Git rebase strategies and Bitbucket pull request workflows',
        'Collaborated with cross-functional teams using Agile methodology, Jira for sprint planning, and Jenkins for automated deployments',
        'Reduced system response time through optimized API design',
      ],
      technologies: ['Java Spring Boot', 'Angular 20', 'Kong API Gateway', 'Jenkins', 'Jira'],
    },
    {
      company: 'Gosoft (Thailand) Co., Ltd.',
      position: 'Software Developer',
      startDate: '2022-12',
      endDate: '2025-04',
      current: false,
      description: [
        'Led POS system development for 7-Eleven stores using React.js & TypeScript (2025)',
        'Built document management CMS with workflow automation, file versioning, and user permission controls using Node.js, React.js, TailwindCSS (2024)',
        'Enhanced Warehouse Management System (WMS) with real-time inventory tracking, automated stock alerts, and reporting dashboard using Angular, Java Spring Boot (2023-2024)',
        'Developed ONE-ID unified membership system for major retail chains (Makro, Lotus, 7-Eleven) enabling single phone number authentication across multiple business units using Node.js, external APIs, and MySQL (2022-2023)',
        'Implemented AWS services (S3, CloudWatch, EC2) for cloud deployment and monitoring',
        'Managed project development using Agile/Scrum methodology with Jira for task tracking and Git for version control',
        'Automated CI/CD pipeline, reducing deployment time from 2 hours to 15 minutes',
      ],
      technologies: ['React.js', 'TypeScript', 'Angular', 'Java Spring Boot', 'Node.js', 'AWS', 'Docker', 'CI/CD'],
    },
  ];

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <section className="py-12 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
          Professional Experience
        </h2>

        <div className="space-y-8">
          {data.map((exp, index) => (
            <div key={index} className="relative pl-8 border-l-2 border-blue-500 dark:border-blue-400">
              {/* Dot */}
              <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-blue-500 dark:bg-blue-400" />

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {exp.position}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </div>
                </div>

                {/* Description */}
                {exp.description && (
                  <ul className="list-disc list-inside space-y-1 mb-4 text-gray-700 dark:text-gray-300">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Technologies */}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
