'use client';

/**
 * Education Section Component
 */

interface Education {
  degree?: string;
  institution?: string;
  faculty?: string;
  gpax?: string;
  startDate?: string;
  endDate?: string;
}

interface EducationSectionProps {
  education?: Education[];
}

export function EducationSection({ education }: EducationSectionProps) {
  const data: Education[] = education || [
    {
      degree: 'Bachelor of Science in Digital Information and Technology (Second Class Honors)',
      institution: 'Panyapiwat Institute of Management',
      faculty: 'Faculty of Engineering and Technology',
      gpax: '3.33',
      startDate: '2021',
      endDate: '2024',
    },
  ];

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.getFullYear().toString();
  };

  return (
    <section className="py-12 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
          Education
        </h2>

        <div className="space-y-6">
          {data.map((edu, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {edu.degree}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                {edu.institution}
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                {edu.faculty && <div>🏛️ {edu.faculty}</div>}
                {edu.gpax && <div>📊 GPAX: {edu.gpax}</div>}
                <div>
                  📅 {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
