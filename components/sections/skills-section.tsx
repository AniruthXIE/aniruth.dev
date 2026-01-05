'use client';

/**
 * Skills Section Component
 */

interface SkillItem {
  name?: string;
  level?: string;
}

interface SkillCategory {
  category?: string;
  items?: SkillItem[];
}

interface SkillsSectionProps {
  skills?: SkillCategory[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const data: SkillCategory[] = skills || [
    {
      category: 'Programming Languages',
      items: [
        { name: 'JavaScript (ES6+)', level: 'expert' },
        { name: 'TypeScript', level: 'advanced' },
        { name: 'Java', level: 'advanced' },
        { name: 'C#', level: 'intermediate' },
        { name: 'C++', level: 'intermediate' },
      ],
    },
    {
      category: 'Frontend Technologies',
      items: [
        { name: 'React.js', level: 'expert' },
        { name: 'Vue.js', level: 'advanced' },
        { name: 'Angular', level: 'advanced' },
        { name: 'Vite', level: 'advanced' },
        { name: 'TailwindCSS', level: 'advanced' },
        { name: 'Next.js', level: 'expert' },
      ],
    },
    {
      category: 'Backend Technologies',
      items: [
        { name: 'Node.js (Express.js)', level: 'expert' },
        { name: 'Java Spring Boot', level: 'advanced' },
      ],
    },
    {
      category: 'Databases',
      items: [
        { name: 'MySQL', level: 'advanced' },
        { name: 'MongoDB', level: 'advanced' },
        { name: 'PostgreSQL', level: 'intermediate' },
      ],
    },
    {
      category: 'Cloud & DevOps',
      items: [
        { name: 'AWS (S3, EC2, CloudWatch)', level: 'advanced' },
        { name: 'Docker', level: 'intermediate' },
        { name: 'Jenkins', level: 'intermediate' },
        { name: 'CI/CD', level: 'advanced' },
      ],
    },
    {
      category: 'Development Tools',
      items: [
        { name: 'Git', level: 'expert' },
        { name: 'Sourcetree', level: 'advanced' },
        { name: 'Postman', level: 'advanced' },
        { name: 'Swagger', level: 'advanced' },
        { name: 'Jira', level: 'advanced' },
      ],
    },
  ];

  const getLevelColor = (level?: string) => {
    switch (level) {
      case 'expert':
        return 'bg-green-500';
      case 'advanced':
        return 'bg-blue-500';
      case 'intermediate':
        return 'bg-yellow-500';
      case 'beginner':
        return 'bg-gray-500';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <section className="py-12 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
          Technical Skills
        </h2>

        <div className="space-y-8">
          {data.map((skillGroup, groupIndex) => (
            <div key={groupIndex}>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {skillGroup.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {skillGroup.items?.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-200 dark:border-gray-700"
                  >
                    <div className={`w-2 h-2 rounded-full ${getLevelColor(skill.level)}`} />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
